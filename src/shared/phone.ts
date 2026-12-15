/**
 * Phone numbers: country dial codes, flags and validation, shared by the forms and the API.
 *
 * Numbers are stored in E.164 form ("+919876543210"). The forms collect a country (ISO 3166-1
 * alpha-2) and the national number separately; `toE164` joins and checks them. Validation is by
 * length: exact national lengths for the main markets, 4 to 14 digits elsewhere (E.164 allows 15
 * digits in all, dial code included).
 */

/** [ISO country, dial code without "+"]. Countries that share +1 or +7 use their own entry. */
const DIAL_CODES: readonly (readonly [string, string])[] = [
  ['AF', '93'],
  ['AX', '358'],
  ['AL', '355'],
  ['DZ', '213'],
  ['AS', '1684'],
  ['AD', '376'],
  ['AO', '244'],
  ['AI', '1264'],
  ['AG', '1268'],
  ['AR', '54'],
  ['AM', '374'],
  ['AW', '297'],
  ['AU', '61'],
  ['AT', '43'],
  ['AZ', '994'],
  ['BS', '1242'],
  ['BH', '973'],
  ['BD', '880'],
  ['BB', '1246'],
  ['BY', '375'],
  ['BE', '32'],
  ['BZ', '501'],
  ['BJ', '229'],
  ['BM', '1441'],
  ['BT', '975'],
  ['BO', '591'],
  ['BA', '387'],
  ['BW', '267'],
  ['BR', '55'],
  ['IO', '246'],
  ['VG', '1284'],
  ['BN', '673'],
  ['BG', '359'],
  ['BF', '226'],
  ['BI', '257'],
  ['KH', '855'],
  ['CM', '237'],
  ['CA', '1'],
  ['CV', '238'],
  ['BQ', '599'],
  ['KY', '1345'],
  ['CF', '236'],
  ['TD', '235'],
  ['CL', '56'],
  ['CN', '86'],
  ['CX', '61'],
  ['CC', '61'],
  ['CO', '57'],
  ['KM', '269'],
  ['CG', '242'],
  ['CD', '243'],
  ['CK', '682'],
  ['CR', '506'],
  ['CI', '225'],
  ['HR', '385'],
  ['CU', '53'],
  ['CW', '599'],
  ['CY', '357'],
  ['CZ', '420'],
  ['DK', '45'],
  ['DJ', '253'],
  ['DM', '1767'],
  ['DO', '1809'],
  ['EC', '593'],
  ['EG', '20'],
  ['SV', '503'],
  ['GQ', '240'],
  ['ER', '291'],
  ['EE', '372'],
  ['SZ', '268'],
  ['ET', '251'],
  ['FK', '500'],
  ['FO', '298'],
  ['FJ', '679'],
  ['FI', '358'],
  ['FR', '33'],
  ['GF', '594'],
  ['PF', '689'],
  ['GA', '241'],
  ['GM', '220'],
  ['GE', '995'],
  ['DE', '49'],
  ['GH', '233'],
  ['GI', '350'],
  ['GR', '30'],
  ['GL', '299'],
  ['GD', '1473'],
  ['GP', '590'],
  ['GU', '1671'],
  ['GT', '502'],
  ['GG', '44'],
  ['GN', '224'],
  ['GW', '245'],
  ['GY', '592'],
  ['HT', '509'],
  ['HN', '504'],
  ['HK', '852'],
  ['HU', '36'],
  ['IS', '354'],
  ['IN', '91'],
  ['ID', '62'],
  ['IR', '98'],
  ['IQ', '964'],
  ['IE', '353'],
  ['IM', '44'],
  ['IL', '972'],
  ['IT', '39'],
  ['JM', '1876'],
  ['JP', '81'],
  ['JE', '44'],
  ['JO', '962'],
  ['KZ', '7'],
  ['KE', '254'],
  ['KI', '686'],
  ['XK', '383'],
  ['KW', '965'],
  ['KG', '996'],
  ['LA', '856'],
  ['LV', '371'],
  ['LB', '961'],
  ['LS', '266'],
  ['LR', '231'],
  ['LY', '218'],
  ['LI', '423'],
  ['LT', '370'],
  ['LU', '352'],
  ['MO', '853'],
  ['MG', '261'],
  ['MW', '265'],
  ['MY', '60'],
  ['MV', '960'],
  ['ML', '223'],
  ['MT', '356'],
  ['MH', '692'],
  ['MQ', '596'],
  ['MR', '222'],
  ['MU', '230'],
  ['YT', '262'],
  ['MX', '52'],
  ['FM', '691'],
  ['MD', '373'],
  ['MC', '377'],
  ['MN', '976'],
  ['ME', '382'],
  ['MS', '1664'],
  ['MA', '212'],
  ['MZ', '258'],
  ['MM', '95'],
  ['NA', '264'],
  ['NR', '674'],
  ['NP', '977'],
  ['NL', '31'],
  ['NC', '687'],
  ['NZ', '64'],
  ['NI', '505'],
  ['NE', '227'],
  ['NG', '234'],
  ['NU', '683'],
  ['NF', '672'],
  ['KP', '850'],
  ['MK', '389'],
  ['MP', '1670'],
  ['NO', '47'],
  ['OM', '968'],
  ['PK', '92'],
  ['PW', '680'],
  ['PS', '970'],
  ['PA', '507'],
  ['PG', '675'],
  ['PY', '595'],
  ['PE', '51'],
  ['PH', '63'],
  ['PL', '48'],
  ['PT', '351'],
  ['PR', '1787'],
  ['QA', '974'],
  ['RE', '262'],
  ['RO', '40'],
  ['RU', '7'],
  ['RW', '250'],
  ['BL', '590'],
  ['SH', '290'],
  ['KN', '1869'],
  ['LC', '1758'],
  ['MF', '590'],
  ['PM', '508'],
  ['VC', '1784'],
  ['WS', '685'],
  ['SM', '378'],
  ['ST', '239'],
  ['SA', '966'],
  ['SN', '221'],
  ['RS', '381'],
  ['SC', '248'],
  ['SL', '232'],
  ['SG', '65'],
  ['SX', '1721'],
  ['SK', '421'],
  ['SI', '386'],
  ['SB', '677'],
  ['SO', '252'],
  ['ZA', '27'],
  ['KR', '82'],
  ['SS', '211'],
  ['ES', '34'],
  ['LK', '94'],
  ['SD', '249'],
  ['SR', '597'],
  ['SJ', '47'],
  ['SE', '46'],
  ['CH', '41'],
  ['SY', '963'],
  ['TW', '886'],
  ['TJ', '992'],
  ['TZ', '255'],
  ['TH', '66'],
  ['TL', '670'],
  ['TG', '228'],
  ['TK', '690'],
  ['TO', '676'],
  ['TT', '1868'],
  ['TN', '216'],
  ['TR', '90'],
  ['TM', '993'],
  ['TC', '1649'],
  ['TV', '688'],
  ['VI', '1340'],
  ['UG', '256'],
  ['UA', '380'],
  ['AE', '971'],
  ['GB', '44'],
  ['US', '1'],
  ['UY', '598'],
  ['UZ', '998'],
  ['VU', '678'],
  ['VA', '39'],
  ['VE', '58'],
  ['VN', '84'],
  ['WF', '681'],
  ['EH', '212'],
  ['YE', '967'],
  ['ZM', '260'],
  ['ZW', '263'],
];

const DIAL = new Map<string, string>(DIAL_CODES);

/** Exact national-number lengths (digits after the dial code) where they are well known. */
const NATIONAL_LENGTHS: Record<string, readonly number[]> = {
  US: [10],
  CA: [10],
  IN: [10],
  GB: [10],
  AU: [9],
  NZ: [8, 9, 10],
  AE: [9],
  SA: [9],
  QA: [8],
  KW: [8],
  OM: [8],
  BH: [8],
  SG: [8],
  HK: [8],
  MY: [9, 10],
  NP: [10],
  BD: [10],
  PK: [10],
  LK: [9],
  CN: [11],
  NG: [10],
  KE: [9],
  ZA: [9],
  DE: [10, 11],
  FR: [9],
  ES: [9],
  IE: [9],
  JP: [10],
  KR: [9, 10],
  ID: [9, 10, 11, 12],
  PH: [10],
  TH: [9],
  VN: [9],
  EG: [10],
  BR: [10, 11],
  MX: [10],
};

/** Countries whose national numbers keep a leading 0 (it is not a trunk prefix to drop). */
const KEEPS_LEADING_ZERO = new Set(['IT', 'VA', 'SM', 'CI']);

export interface DialCountry {
  /** ISO 3166-1 alpha-2, e.g. "IN". */
  code: string;
  /** Without "+", e.g. "91". */
  dial: string;
}

/** Every country with a dial code, in data order (sort by display name in the UI). */
export const DIAL_COUNTRIES: readonly DialCountry[] = DIAL_CODES.map(([code, dial]) => ({
  code,
  dial,
}));

export function dialCode(country: string): string | null {
  return DIAL.get(country.toUpperCase()) ?? null;
}

export function hasDialCode(country: string | null | undefined): country is string {
  return !!country && DIAL.has(country.toUpperCase());
}

/** The flag emoji for an ISO code ("IN" → 🇮🇳), from regional indicator symbols. */
export function flagEmoji(country: string): string {
  const cc = country.toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return '';
  return String.fromCodePoint(...[...cc].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65));
}

/** The country's name in English, from the runtime's region names (falls back to the code). */
export function countryName(country: string, locale = 'en'): string {
  try {
    return new Intl.DisplayNames([locale], { type: 'region' }).of(country.toUpperCase()) ?? country;
  } catch {
    return country;
  }
}

/** The digits of what was typed, without a trunk "0" where the country drops it. */
function nationalDigits(country: string, raw: string): string {
  const digits = raw.replace(/\D/g, '');
  return KEEPS_LEADING_ZERO.has(country) ? digits : digits.replace(/^0+/, '');
}

export type PhoneProblem = 'empty' | 'country' | 'length';

/**
 * Joins a country and a typed national number into E.164, or says what is wrong.
 * Accepts spaces, dashes, dots and brackets, and a leading trunk "0" (e.g. UK "07700 900123").
 */
export function checkPhone(
  country: string | null | undefined,
  raw: string | null | undefined,
): { ok: true; e164: string } | { ok: false; problem: PhoneProblem } {
  if (!raw || !raw.replace(/\D/g, '')) return { ok: false, problem: 'empty' };
  if (!hasDialCode(country)) return { ok: false, problem: 'country' };
  const cc = country.toUpperCase();
  const dial = DIAL.get(cc)!;
  const national = nationalDigits(cc, raw);
  const exact = NATIONAL_LENGTHS[cc];
  const lengthOk = exact
    ? exact.includes(national.length)
    : national.length >= 4 && national.length <= 14 && dial.length + national.length <= 15;
  if (!lengthOk) return { ok: false, problem: 'length' };
  return { ok: true, e164: `+${dial}${national}` };
}

export function toE164(country: string | null | undefined, raw: string | null | undefined) {
  const r = checkPhone(country, raw);
  return r.ok ? r.e164 : null;
}

export const PHONE_MESSAGES: Record<PhoneProblem, string> = {
  empty: 'Enter your mobile number',
  country: 'Choose your country code',
  length: 'Check the number: it looks too short or too long for this country',
};

/** A stored E.164 number: "+" then 8 to 15 digits, no leading zero. */
export const E164 = /^\+[1-9]\d{7,14}$/;

/**
 * If the number was typed with its own international prefix ("+44 7700…" or "0044 7700…"),
 * the country it belongs to and the rest of the number. Prefers `preferred` when several
 * countries share the dial code (+1, +7, +44), else the first listed.
 */
export function splitInternational(
  raw: string,
  preferred?: string | null,
): { country: string; national: string } | null {
  const t = raw.trim();
  if (!/^(\+|00)/.test(t)) return null;
  const digits = t.replace(/^00/, '').replace(/\D/g, '');
  for (let len = 4; len >= 1; len--) {
    const dial = digits.slice(0, len);
    const matches = DIAL_COUNTRIES.filter((c) => c.dial === dial);
    if (!matches.length) continue;
    const pick =
      matches.find((m) => m.code === preferred?.toUpperCase()) ??
      matches.find((m) =>
        ['US', 'RU', 'GB', 'IT', 'FI', 'NO', 'AU', 'FR', 'MA'].includes(m.code),
      ) ??
      matches[0]!;
    return { country: pick.code, national: digits.slice(len) };
  }
  return null;
}

/** "+919876543210" → "+91 98765 43210" style display: dial code, then the rest. */
export function formatE164(e164: string): string {
  const digits = e164.replace(/^\+/, '');
  for (let len = 4; len >= 1; len--) {
    const dial = digits.slice(0, len);
    if (DIAL_COUNTRIES.some((c) => c.dial === dial))
      return `+${dial} ${digits.slice(len).replace(/(\d{3,5})(?=(\d{3,5})$)/, '$1 ')}`;
  }
  return e164;
}
