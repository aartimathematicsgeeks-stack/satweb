import 'server-only';
import { DEFAULT_BRAND } from '@/shared/constants';
import { type Env, loadEnv } from './env';

/** Typed, derived view of the environment. One instance per process (see container.ts). */
export class AppConfig {
  readonly env: Env;

  constructor(env: Env = loadEnv()) {
    this.env = env;
  }

  get isProduction() {
    return this.env.APP_ENV === 'production';
  }
  get isTest() {
    return this.env.NODE_ENV === 'test';
  }
  get brand() {
    return {
      productName: this.env.BRAND_PRODUCT_NAME || DEFAULT_BRAND.productName,
      companyName: this.env.BRAND_COMPANY_NAME || DEFAULT_BRAND.companyName,
      tagline: DEFAULT_BRAND.tagline,
      supportEmail: this.env.BRAND_SUPPORT_EMAIL || DEFAULT_BRAND.supportEmail,
    };
  }
  get stripeEnabled() {
    return Boolean(this.env.STRIPE_SECRET_KEY);
  }
  get supabaseIssuer() {
    return `${this.env.SUPABASE_URL.replace(/\/$/, '')}/auth/v1`;
  }
}
