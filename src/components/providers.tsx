'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { useAuthBootstrap } from '@/features/auth/auth';
import { makeQueryClient } from '@/lib/api';

function AuthBootstrap() {
  useAuthBootstrap();
  return null;
}

/** Client-side providers: TanStack Query + auth session bootstrap. */
export function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(makeQueryClient);
  return (
    <QueryClientProvider client={client}>
      <AuthBootstrap />
      {children}
    </QueryClientProvider>
  );
}
