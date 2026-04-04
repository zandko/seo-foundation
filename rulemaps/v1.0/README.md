# Rulemaps v1.0 (SEO)

This directory serves as the archive for SEO rule machine mappings and evaluation criteria. The goal is to make rules "readable, verifiable, and reusable."

## File Descriptions

- `SEO-Rule-Map-v1.0.yaml`: Main rule mapping (includes thresholds, Rule IDs, severity, blocking status, and evaluation criteria fields).
- `SEO-Rule-Map-v1.0.json`: Machine-consumable JSON (Single Source of Truth).
- `SEO-Page-Input-Schema-v1.0.json`: Unified Input Contract (JSON Schema).
- `SEO-Standard-Manifest-v1.0.json`: Standard versions, thresholds, and field declarations.
- `SEO-Rule-Interpretation-v1.0.md`: Full evaluation criteria (trigger conditions, success criteria, and boundary definitions).

## Usage (Documentation)

1. Read `SEO-Rule-Map-v1.0.yaml` for the general rule table and thresholds.
2. Read `SEO-Rule-Interpretation-v1.0.md` for detailed evaluation criteria per rule.
3. When integrating into a project, follow the corresponding example directory in `frameworks/`.

## Single Source of Truth (SSOT)

- Machine-consumable source: `rulemaps/v1.0/SEO-Rule-Map-v1.0.json`.
- Latest entry point: `rulemaps/seo-rule-map.latest.json`.

## Version Constraints

- Focuses only on SEO page output quality; does not include role, process, or schedule management.
- Unified Field Definitions: `url pageType indexable title description canonical robots schema`.
- Release Thresholds: `P0 = 0` and `passRate >= 99.5%`.
