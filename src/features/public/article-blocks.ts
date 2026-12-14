/** Rich-text blocks used by long-form pages (legal documents). */
export type ArticleBlock =
  | { type: 'h'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'tip'; title: string; text: string }
  /** Related pages on this site (internal links). */
  | { type: 'links'; title: string; links: { href: string; label: string }[] };
