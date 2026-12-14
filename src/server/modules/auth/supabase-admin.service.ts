import { createLogger } from '@/server/lib/logger';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { AppConfig } from '@/server/config/app-config';

/**
 * Supabase Auth admin operations (service-role key). Disabled — every method reports
 * `enabled === false` — when SUPABASE_SERVICE_ROLE_KEY is not configured (local tests).
 */
export class SupabaseAdminService {
  private readonly logger = createLogger(SupabaseAdminService.name);
  private readonly client: SupabaseClient | null;
  private readonly publicWebUrl: string;

  constructor(config: AppConfig) {
    const key = config.env.SUPABASE_SERVICE_ROLE_KEY;
    this.client = key
      ? createClient(config.env.SUPABASE_URL, key, {
          auth: { persistSession: false, autoRefreshToken: false },
        })
      : null;
    this.publicWebUrl = config.env.PUBLIC_WEB_URL;
  }

  get enabled(): boolean {
    return this.client !== null;
  }

  /** Sends a Supabase invitation email; returns the new auth user id. */
  async inviteUser(email: string, name: string): Promise<string> {
    if (!this.client) throw new Error('Supabase admin API is not configured');
    const { data, error } = await this.client.auth.admin.inviteUserByEmail(email, {
      data: { name },
      redirectTo: this.publicWebUrl,
    });
    if (error || !data.user) throw new Error(error?.message ?? 'Invite failed');
    return data.user.id;
  }

  /** Permanently deletes the Supabase auth user. Returns false (and logs) on failure. */
  async deleteUser(userId: string): Promise<boolean> {
    if (!this.client) return true;
    const { error } = await this.client.auth.admin.deleteUser(userId);
    if (error && !/not.?found/i.test(error.message)) {
      this.logger.error(`Failed to delete Supabase user ${userId}: ${error.message}`);
      return false;
    }
    return true;
  }
}
