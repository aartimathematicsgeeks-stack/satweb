/**
 * Minimal structured logger (replaces Nest's Logger + pino). One JSON line per entry in production
 * (Vercel log drains parse it); a compact human-readable line in development.
 * Never pass auth headers, cookies or children's answers/free text in `fields`.
 */
const LEVELS = { trace: 10, debug: 20, info: 30, warn: 40, error: 50, fatal: 60, silent: 100 };
type Level = Exclude<keyof typeof LEVELS, 'silent'>;
export type LogFields = Record<string, unknown>;

function threshold(): number {
  const configured = process.env.LOG_LEVEL as keyof typeof LEVELS | undefined;
  return LEVELS[configured ?? 'info'] ?? LEVELS.info;
}

function serialiseError(err: unknown): unknown {
  if (err instanceof Error) return { name: err.name, message: err.message, stack: err.stack };
  return err;
}

function write(level: Level, context: string, msg: string, fields?: LogFields) {
  if (LEVELS[level] < threshold()) return;
  const extra: LogFields = {};
  for (const [k, v] of Object.entries(fields ?? {})) extra[k] = k === 'err' ? serialiseError(v) : v;
  const sink =
    LEVELS[level] >= LEVELS.error
      ? console.error
      : LEVELS[level] >= LEVELS.warn
        ? console.warn
        : console.log;
  if (process.env.NODE_ENV === 'production') {
    sink(JSON.stringify({ level, time: new Date().toISOString(), context, msg, ...extra }));
  } else {
    const tail = Object.keys(extra).length ? ` ${JSON.stringify(extra)}` : '';
    sink(`[${level}] ${context}: ${msg}${tail}`);
  }
}

export interface Logger {
  debug(msg: string, fields?: LogFields): void;
  log(msg: string, fields?: LogFields): void;
  warn(msg: string, fields?: LogFields): void;
  error(msg: string, fields?: LogFields): void;
}

/** `private readonly logger = createLogger(MyService.name);` — same call sites as Nest's Logger. */
export function createLogger(context: string): Logger {
  return {
    debug: (msg, fields) => write('debug', context, msg, fields),
    log: (msg, fields) => write('info', context, msg, fields),
    warn: (msg, fields) => write('warn', context, msg, fields),
    error: (msg, fields) => write('error', context, msg, fields),
  };
}
