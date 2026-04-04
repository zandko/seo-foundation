import {
  CMD_AUDIT_ROUTES,
  CMD_AUDIT_ROUTES_GATE,
  CMD_AUDIT_URLS_GATE,
} from './commands'
import type { RuleFamily } from './taxonomy'

export const FILE_HINTS_BY_FAMILY: Readonly<Record<RuleFamily, readonly string[]>> = {
  schema: [
    'src/seo/schema-builder.ts',
    'src/seo/jsonld.ts',
    'src/components/seo/Schema*.tsx',
  ],
  canonical: [
    'src/seo/meta-builder.ts',
    'src/seo/canonical.ts',
    'src/app/**/layout.tsx',
  ],
  social: [
    'src/seo/social-meta.ts',
    'src/seo/meta-builder.ts',
    'src/app/**/layout.tsx',
  ],
  content: [
    'src/pages/**/*.tsx',
    'src/app/**/page.tsx',
    'src/seo/meta-builder.ts',
  ],
  media: [
    'src/components/Image*.tsx',
    'src/components/Card*.tsx',
    'src/components/Banner*.tsx',
  ],
  i18n: [
    'src/i18n/routes.ts',
    'src/seo/hreflang.ts',
    'src/seo/meta-builder.ts',
  ],
  index: [
    'src/seo/robots.ts',
    'src/server/middleware/**/*.ts',
    'src/seo/meta-builder.ts',
  ],
  cwv: [
    'src/app/**/layout.tsx',
    'src/components/**/*.tsx',
    'src/server/cache/**/*.ts',
  ],
  default: [
    'src/seo/**/*.ts',
    'src/app/**/layout.tsx',
    'src/pages/**/*.tsx',
  ],
}

export const VERIFY_COMMANDS_BY_FAMILY: Readonly<Record<RuleFamily, readonly string[]>> = {
  schema: [
    CMD_AUDIT_ROUTES_GATE,
    CMD_AUDIT_URLS_GATE,
  ],
  canonical: [
    CMD_AUDIT_ROUTES_GATE,
  ],
  social: [
    CMD_AUDIT_ROUTES,
  ],
  content: [
    CMD_AUDIT_ROUTES,
  ],
  media: [
    CMD_AUDIT_ROUTES,
  ],
  i18n: [
    CMD_AUDIT_ROUTES_GATE,
  ],
  index: [
    CMD_AUDIT_ROUTES_GATE,
    'node ./dist/audit.js --routes <routes.json> --skip-host-audit=false',
  ],
  cwv: [
    CMD_AUDIT_ROUTES,
  ],
  default: [
    CMD_AUDIT_ROUTES,
  ],
}
