import { academicListQuerySchema, z } from '@/shared/validation';

/**
 * academicListQuerySchema with a correct boolean parser for `includeInactive`
 * (`z.coerce.boolean()` turns the string "false" into true).
 */
export const academicListQuery = academicListQuerySchema.extend({
  includeInactive: z
    .enum(['true', 'false', '1', '0'])
    .optional()
    .transform((v) => v === 'true' || v === '1'),
});
export type AcademicListQueryParsed = z.infer<typeof academicListQuery>;
