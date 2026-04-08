# Contributing

## Scope

This repository focuses on one core value:

- high-quality SEO rule definitions (`standards/`, `rulemaps/`)
- deterministic rule execution (`core/`)

Contributions should improve rule quality, execution correctness, or maintainability.

## Development Setup

```bash
pnpm install
pnpm -C core typecheck
pnpm -C core test
```

## Required Quality Gates

Before submitting changes, ensure all of the following:

1. `pnpm -C core typecheck` passes.
2. `pnpm -C core test` passes.
3. Runtime modules stay rulemap-driven (no hardcoded SEO rule IDs in runtime execution paths).
4. Rulemap/manifest consistency remains valid.
5. New rules include remediation coverage in `core/src/remediation-playbook/`.

## Rule Change Checklist

When adding or changing a rule:

1. Update `rulemaps/v1.0/SEO-Rule-Map-v1.0.json`.
2. If introducing a new evaluator, implement it in `core/src/rule-runtime/`.
3. Add or update tests in `core/tests/`.
4. Regenerate `rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml` from JSON.

## Pull Request Guidelines

1. Keep PRs focused and reversible.
2. Explain architectural impact in the PR description.
3. Include test evidence (command + result).
4. Avoid unrelated formatting churn.
