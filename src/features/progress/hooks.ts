'use client';

import { useQuery } from '@tanstack/react-query';
import { studentApi } from '@/lib/api';
import { studentKeys } from '@/features/student/query-keys';

export function useProgressReport() {
  return useQuery({ queryKey: studentKeys.progress(), queryFn: () => studentApi.learn.progress() });
}

export function usePerformance() {
  return useQuery({
    queryKey: studentKeys.performance(),
    queryFn: () => studentApi.learn.performance(),
  });
}

export function useAchievements() {
  return useQuery({
    queryKey: studentKeys.achievements(),
    queryFn: () => studentApi.learn.achievements(),
  });
}
