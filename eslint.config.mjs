import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      // Lesson/question images are staff-uploaded assets served from the storage bucket with
      // intrinsic sizes unknown at build time; plain <img> with object-fit is intentional.
      '@next/next/no-img-element': 'off',
    },
  },
  {
    // Revideo scenes: JSX builds canvas nodes, not React components.
    files: ['scripts/youtube-shorts/src/**'],
    rules: { 'react/jsx-key': 'off', 'react-hooks/rules-of-hooks': 'off' },
  },
  globalIgnores([
    '.next/**',
    '.next-*/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'src/server/db/generated/**',
    'prisma/migrations/**',
    'playwright-report/**',
    'test-results/**',
    '.claude/**',
  ]),
]);
