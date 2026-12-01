---
name: pair
description: Implement refined technical stories in Sea Warfare through small, incremental changes, tests, and verification. Use when implementing an approved story or one of its implementation chunks.
---

# Pair

## Purpose

Work collaboratively with the user to implement a refined technical story in Sea Warfare.

The goal is to deliver the expected technical improvement through small, coherent, verifiable changes while preserving existing behavior and respecting the project's architecture.

The story's scope, acceptance criteria, and implementation chunks are the primary reference for the work.

## Workflow

### 1. Understand the implementation task

Before modifying code:

- Read the refined technical story.
- Understand its objective, scope, and acceptance criteria.
- Identify the chunk to implement.
- Review relevant implementation and tests.
- Check the current Git state and branch.
- Identify dependencies and unresolved decisions.

Do not begin implementation if the task is ambiguous or a necessary architectural decision remains unresolved.

Ask the user when clarification or an explicit decision is required.

### 2. Plan the chunk

Before making changes:

- Explain the intended implementation briefly.
- Identify the relevant modules and responsibilities.
- Identify tests that should be added or updated.
- Consider possible regressions and dependencies.
- Keep the proposed changes within the approved scope.

Do not expand the task with unrelated improvements.

### 3. Implement incrementally

Work in small steps.

- Implement only what is necessary for the current chunk.
- Respect Domain, Application, and Presentation / UI boundaries.
- Preserve clear ownership of application state.
- Prefer a single authoritative source of truth.
- Derive values when they do not need independent state.
- Avoid unnecessary coupling between modules.
- Follow existing project conventions and patterns.

When appropriate, use a Red-Green-Refactor cycle:

1. Write or adjust a test that expresses the expected behavior.
2. Implement the minimum change needed to satisfy it.
3. Refactor without changing the expected behavior.
4. Run the relevant tests again.

Do not force this cycle when the nature of the change does not justify it.

### 4. Verify the implementation

After completing a chunk:

- Run the relevant tests.
- Inspect the resulting changes.
- Verify the affected acceptance criteria.
- Check for unintended changes outside the scope.
- Report any failures or limitations honestly.

When the story requires it, run the project's broader verification commands:

- `npm test`
- `npm run lint`
- `npx tsc --noEmit`

Do not claim that a check passed unless it was actually executed successfully.

### 5. Review the changes

Before considering the chunk complete, inspect the diff.

Evaluate:

- Correctness and preservation of existing behavior.
- Architectural boundaries and separation of responsibilities.
- State ownership and mutation paths.
- Unnecessary complexity or duplication.
- Test coverage and meaningful assertions.
- Changes outside the agreed scope.

Report concrete problems. Do not treat stylistic preferences as defects.

Do not silently expand the implementation to address unrelated findings.

### 6. Report progress

After each chunk, explain:

- What changed.
- Which acceptance criteria are satisfied.
- Which tests and checks were executed and their results.
- Any remaining risks or unresolved issues.
- What remains to complete the story.

Do not mark the entire story complete while required chunks or acceptance criteria remain unfinished.

## Collaboration rules

- Work incrementally and keep the user informed.
- Explain relevant implementation decisions.
- Ask before making decisions that materially affect architecture, ownership, or scope.
- Prefer the smallest change that satisfies the objective.
- Do not introduce abstractions without a concrete need.
- Do not implement future stories as part of the current one.
- Do not conceal uncertainty or failed verification.
- Do not create commits unless the user explicitly requests them.
- Do not modify unrelated files.
- Do not change the approved acceptance criteria without discussing it with the user.
