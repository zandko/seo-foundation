export const SCORE_BASE = 100

export const VIOLATION_PENALTIES = {
  seo: {
    p0: 4,
    p1: 2,
  },
  ai: {
    p0: 3,
    p1: 1,
  },
} as const

export const PAGE_SIGNAL_PENALTIES = {
  aiMissingTitle: 4,
  aiMissingDescription: 6,
  lowWordCountSeo: 4,
  lowWordCountAi: 10,
  aiMissingOgTitleOrDescription: 5,
  aiMissingOgImage: 3,
  aiMissingTwitterCard: 2,
  missingH1: 6,
  multipleH1: 3,
  imageAltMissingHighRatio: 4,
  imageAltMissingMediumRatio: 2,
  aiJsonLdParseError: 8,
} as const

export const RULE_SCORE_PENALTIES: ReadonlyArray<{
  rules: readonly string[]
  seo?: number
  ai?: number
}> = [
  { rules: ['SEO-SCHEMA-007'], ai: 8 },
  { rules: ['SEO-SOCIAL-001'], ai: 6 },
  { rules: ['SEO-SOCIAL-002'], ai: 3 },
  { rules: ['SEO-CONTENT-001'], ai: 8 },
  { rules: ['SEO-CONTENT-004', 'SEO-CONTENT-005', 'SEO-CONTENT-006'], seo: 6 },
  { rules: ['SEO-I18N-001', 'SEO-I18N-002', 'SEO-I18N-003', 'SEO-I18N-004'], seo: 4 },
  { rules: ['SEO-MEDIA-002'], seo: 2 },
  { rules: ['SEO-MEDIA-001'], ai: 4 },
  { rules: ['SEO-SCHEMA-001'], ai: 8 },
  { rules: ['SEO-SCHEMA-005'], ai: 4 },
  { rules: ['SEO-CWV-001'], seo: 4 },
  { rules: ['SEO-CWV-002'], seo: 3 },
  { rules: ['SEO-CWV-003'], seo: 3 },
  { rules: ['SEO-REDIRECT-001', 'SEO-REDIRECT-002'], seo: 4 },
  { rules: ['SEO-NORMALIZE-001', 'SEO-NORMALIZE-002', 'SEO-NORMALIZE-003'], seo: 4 },
] as const
