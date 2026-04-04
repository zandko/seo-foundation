# SEO Standard Changelog

## v1.0.0 - 2026-04-03

### Change Summary
- Consolidated into a single latest version: `SEO-Engineering-Standard-v1.0.md`.
- Fixed rule mappings: `rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml` + `rulemaps/seo-rule-map.latest.json`.
- Unified execution entry point: `seo-audit/` (`discover/generate/audit`).
- Unified archive output: `.outputs/<project>/routes.json | urls.txt | audit-report.json | action-plan.md`.
- Enhanced rule dimensions: `index/canonical/schema/social/content/media/i18n`.
- Added scoring fields: `summary.scores`.
- Added structured data and parameter page strategy rules: `SEO-SCHEMA-008/009`, `SEO-INDEX-005`, `SEO-CANONICAL-006`.
- Added information output: Microdata statistical fields.
- Added redirection/normalization/site basic check rules: `SEO-REDIRECT-*`, `SEO-NORMALIZE-*`, `SEO-HOST-*`.
- Added CWV proxy rules: `SEO-CWV-*` (response time, blocking scripts, image dimension risks).

**Note**:
- Legacy versions and process templates have been removed from the repository.
