'use client';

import { MonitorPlay, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import { Button, ButtonLink, Dialog } from '@/components/ui';

/**
 * "Watch video" button for a chapter's "Chapter in Minutes" video. The video plays in a dialog
 * (a plain self-hosted <video>, no third-party player or tracking); it only loads once opened and
 * stops when the dialog closes.
 */
export function ChapterVideoButton({
  video,
  title,
  start,
  parentHint = true,
  size,
}: {
  video: { src: string; poster: string };
  title: string;
  /** Where "Start learning" goes after watching, if there is a lesson to start. */
  start?: { href: string; label: string } | null;
  /** The note telling parents how to hide videos (not shown to teachers). */
  parentHint?: boolean;
  size?: 'sm' | 'md';
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" size={size} icon={MonitorPlay} onClick={() => setOpen(true)}>
        Watch video
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={`${title} in a few minutes`}
        size="xl"
        actions={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Close
            </Button>
            {start ? (
              <ButtonLink href={start.href} icon={PlayCircle}>
                {start.label}
              </ButtonLink>
            ) : null}
          </>
        }
      >
        <video
          className="aspect-video w-full rounded-2xl bg-ink"
          src={video.src}
          poster={video.poster}
          controls
          autoPlay
          playsInline
          controlsList="nodownload noremoteplayback"
          disablePictureInPicture
          aria-label={`Video: ${title}`}
        />
        {parentHint ? (
          <p className="text-xs text-muted">
            Parents: to hide these videos, sign in to your parent account, tap the pencil on your
            student’s card and switch off “Show lesson videos”.
          </p>
        ) : null}
      </Dialog>
    </>
  );
}
