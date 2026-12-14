import { Errors } from '@/server/http/errors';
import { MAX_ASSET_BYTES, type UploadedImage } from './assets.service';

/** Upload field name (the former `FileInterceptor('file', …)`). */
const FILE_FIELD = 'file';

export interface ImageUpload {
  file: UploadedImage | undefined;
  /** Text fields of the form (repeated keys become arrays, like multer's body). */
  body: Record<string, unknown>;
}

/**
 * Reads a `multipart/form-data` image upload with the limits the former multer
 * `FileInterceptor('file', { limits: { fileSize: MAX_ASSET_BYTES, files: 1 } })` enforced, and the
 * messages its `UploadErrorsInterceptor` produced (all 400 VALIDATION_FAILED):
 * file too large → "Images must be 5 MB or smaller"; a file in another field → "Unexpected field";
 * more than one file → "Too many files"; no boundary → "Multipart: Boundary not found".
 * Non-multipart requests yield no file (the service then asks for one), as multer skipped them.
 */
export async function readImageUpload(req: Request): Promise<ImageUpload> {
  const type = (req.headers.get('content-type') ?? '').toLowerCase();
  if (!type.startsWith('multipart/form-data')) return { file: undefined, body: {} };
  if (!/;\s*boundary=/.test(type)) throw Errors.validation('Multipart: Boundary not found');

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    throw Errors.validation('Invalid upload');
  }

  const body: Record<string, unknown> = {};
  let file: UploadedImage | undefined;
  let files = 0;
  for (const [name, value] of form.entries()) {
    if (typeof value === 'string') {
      const prev = body[name];
      body[name] =
        prev === undefined ? value : Array.isArray(prev) ? [...prev, value] : [prev, value];
      continue;
    }
    if (name !== FILE_FIELD) throw Errors.validation('Unexpected field');
    if (++files > 1) throw Errors.validation('Too many files');
    if (value.size > MAX_ASSET_BYTES) throw Errors.validation('Images must be 5 MB or smaller');
    const buffer = Buffer.from(await value.arrayBuffer());
    file = { buffer, size: buffer.length, mimetype: value.type, originalname: value.name };
  }
  return { file, body };
}
