# SEO Document Archive Specification v1.0

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-ARCH-SPEC-v1.0 |
| Version | v1.0 |
| Status | Official Version |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Archive |
| Authority Level | Archive Policy |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | Official Archive Version |

**Purpose**: Defines the archive structure, priorities, and version freezing rules for SEO infrastructure documentation.

## 1. Archive Objectives

- Ensure that standards, rules, examples, and checklists for the same version are traceable and consistent.
- Ensure that any reader can reproduce the same rule standard without relying on additional context.
- Ensure that historical versions can coexist without contaminating the current default version.

## 2. Archive Hierarchy (Order of Authority)

1. **L1: Execution Standard** (Standard Constraints and Success Criteria)
2. **L2: Rule Handbook** (Detailed Rule Definitions)
3. **L3: Release Checklist** (Pre-release Quick Check)
4. **L4: Failure Example Library** (Failure and Correct Examples)
5. **L5: Machine Rule Mapping** (YAML/JSON)

In case of rule conflicts, handle according to hierarchy priority: `L1 > L2 > L3 > L4 > L5`.

## 3. v1.0 Minimum Archive Set (Must Be Complete)

- `standards/SEO-Engineering-Standard-v1.0.md`
- `standards/SEO-Rule-Handbook-v1.0.md`
- `standards/SEO-Release-Checklist-v1.0.md`
- `standards/SEO-Failure-Examples-by-PageType-v1.0.md`
- `standards/SEO-Glossary-v1.0.md`
- `rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml`
- `rulemaps/v1.0/SEO-Rule-Map-v1.0.json`

## 4. Naming & Versioning Rules

- Filenames must include the version number suffix (e.g., `-v1.0`).
- Version numbers for standard documents and rule mappings must be identical.
- Only one default version can serve as the current execution version; older versions are read-only archives.

## 5. Version Freezing Rules

- Once announced externally as an "Official Version," that version is considered frozen.
- After freezing, only two types of modifications are allowed:
  - Explicit errata (typos, broken links, formatting errors).
  - Expression optimizations that do not change semantics.
- Any change in rule semantics must result in a new version (e.g., `v1.1`).

## 6. Archive Consistency Checklist

- Rule IDs are fully consistent across L1/L2/L5.
- Severity levels and blocking status are consistent across L1/L2/L5.
- Release thresholds (`P0`, `passRate`) are consistent across L1/L3.
- `pageType -> schema` mappings are consistent across L1/L2/L4.

## 7. Archive Entry Points

- Archive Catalog: `standards/SEO-Archive-Catalog-v1.0.md`
- Standard Body: `standards/SEO-Engineering-Standard-v1.0.md`
