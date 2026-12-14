import 'server-only';
import type { CatalogResponse, PlanDto } from '@/shared/types';
import { c } from '@/server/container';
import { publicCountryCode } from '@/server/modules/billing/billing.service';
import { PUBLIC_PLANS_CACHE_GROUP } from '@/server/lib/public-cache';
import { sharedCache } from '@/server/lib/shared-cache';

/** Plans change only when an admin edits them. */
const PLANS_TTL_SEC = 60 * 60;

/**
 * Public data for server components (marketing pages: catalog, plans). Calls the server services
 * in-process — never HTTP to ourselves (there is no server to call during `next build`).
 * Callers (src/features/public/data.ts) treat any error — DB unreachable at build time, missing
 * env — as "no live data" and render static copy instead.
 *
 * The expensive, same-for-everyone results are also kept in the shared (Redis) cache, so cold
 * serverless instances and build workers don't each query the database.
 */
export const serverApi = {
  public: {
    catalog: (): Promise<CatalogResponse> => c().catalog.get(),
    /** Same data as the public GET /plans (country code sanitised the same way). */
    plans: async (countryCode?: string): Promise<PlanDto[]> => {
      const code = publicCountryCode(countryCode)?.toUpperCase();
      return sharedCache().get(
        PUBLIC_PLANS_CACHE_GROUP,
        `PARENT:${code ?? ''}`,
        PLANS_TTL_SEC,
        () => c().billing.listPlans(code),
      );
    },
  },
};
