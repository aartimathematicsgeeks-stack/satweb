import 'server-only';
import { loadEnv } from '@/server/config/env';
import videos from './lesson-videos.json';

/**
 * The "Chapter in Minutes" video for a chapter, if one is published for the website. The map
 * (lesson-videos.json; empty until SAT lesson videos are published) keys
 * "<SUBJECT CODE>:<grade>:<chapter slug>" to the video's file name; chapters that share a lesson
 * point to the same video.
 */
export function lessonVideo(
  subjectCode: string,
  grade: number,
  chapterSlug: string,
): { src: string; poster: string } | null {
  const file = (videos as Record<string, string>)[`${subjectCode}:${grade}:${chapterSlug}`];
  if (!file) return null;
  const env = loadEnv();
  const base =
    env.LESSON_VIDEO_BASE_URL?.replace(/\/$/, '') ??
    (env.NODE_ENV === 'production' ? null : '/lesson-videos');
  if (!base) return null;
  return { src: `${base}/${file}.mp4`, poster: `${base}/${file}.jpg` };
}
