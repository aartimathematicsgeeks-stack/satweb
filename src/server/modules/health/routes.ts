import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

export function healthRoutes(route: Router) {
  route.get('/health', { auth: 'public' }, async () => {
    await c().prisma.$queryRaw`SELECT 1`;
    return { status: 'ok', time: new Date().toISOString() };
  });
}
