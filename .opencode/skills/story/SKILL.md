---
name: story
description: Refine a specific technical story in Sea Warfare by investigating existing behavior, validating the problem, defining scope and acceptance criteria, and preparing small implementation chunks. Use when preparing a backlog item for implementation.
---

# Story

## Purpose

Transform a selected technical story into a well-understood, scoped, and verifiable unit of work.

The objective is to establish what needs to change, why it matters, and how completion can be verified before implementation begins.

Stories in Sea Warfare primarily address technical improvements, such as maintainability, correctness, architecture, state management, and testability.

## Workflow

### 1. Understand the story

Start by understanding the selected story and its original context.

- Identify the problem, objective, and expected outcome.
- Review the original backlog proposal when available.
- Identify assumptions, dependencies, and unresolved questions.
- Clarify ambiguous requirements before proceeding.

Do not assume that the original backlog diagnosis is correct.

### 2. Investigate the existing implementation

Inspect the relevant code before defining the implementation scope.

- Trace the current behavior through the necessary modules.
- Identify the responsibilities of the components and functions involved.
- Understand how state is owned, derived, and mutated.
- Review relevant tests and existing documentation.
- Identify architectural boundaries and dependencies.
- Determine which existing behaviors must remain unchanged.

Use evidence from the actual implementation to support conclusions.

Distinguish confirmed findings from assumptions and unresolved questions.

Do not modify project files during this investigation.

### 3. Validate the problem and objective

Determine whether the original problem is supported by the implementation.

- Confirm that the identified limitation or inconsistency exists.
- Explain why it matters.
- Verify that the proposed objective addresses the actual problem.
- Identify alternative interpretations when the evidence is inconclusive.
- Challenge the original proposal when necessary.

Do not preserve a backlog story merely because it was previously accepted as a candidate.

If the problem cannot be confirmed, explain the uncertainty instead of inventing evidence.

### 4. Define the scope

Establish clear boundaries for the work.

**In scope:**
- The behaviors, responsibilities, and modules that need to change.
- The tests and documentation directly related to the objective.

**Out of scope:**
- Unrelated improvements.
- Optional architectural changes.
- Future capabilities that are not required to complete the story.

Keep the scope as small as possible while still achieving the intended result.

Preserve existing observable behavior unless changing it is explicitly part of the story.

### 5. Define acceptance criteria

Write concrete conditions that determine when the story is complete.

Acceptance criteria must:

- Describe observable or verifiable outcomes.
- Be specific enough to guide implementation and testing.
- Cover relevant normal and exceptional conditions.
- Address regression risks.
- Reflect the intended behavior, not a predetermined implementation.

Prefer clear, independent statements.

Avoid vague criteria such as "improve architecture" or "make the code cleaner."

### 6. Decompose the story into chunks

Divide the work into small, coherent implementation units when necessary.

Each chunk should:

- Have a specific objective.
- Produce a meaningful and verifiable result.
- Have a clearly defined scope.
- Minimize unrelated changes.
- Contribute directly to satisfying the acceptance criteria.

Prefer vertical slices that cross the necessary architectural boundaries.

Do not divide work mechanically by technical layer.

Order chunks according to their dependencies and implementation risks.

Not every chunk needs to deliver user-facing functionality. In technical refactoring, a chunk may represent a verifiable internal improvement.

### 7. Define the verification strategy

Identify how the acceptance criteria will be verified.

Consider:

- Existing tests that should continue passing.
- New unit tests for relevant business rules.
- Integration tests for interactions between modules.
- UI-level tests when the story affects user interaction.
- Static analysis, linting, and type checking when relevant.

Do not prescribe tests that do not contribute to verifying the story.

Identify any behavior that cannot be adequately verified with the existing testing setup.

## Output format

Present the refined story using this structure:

### Technical story

**Title:** Short and specific title.

**Problem:** Confirmed problem supported by implementation evidence.

**Objective:** The improvement to achieve.

**Expected outcome:** What should be true when the story is complete.

**Current behavior:** Relevant explanation of how the system works today.

**Scope:**
- In scope.
- Out of scope.

**Acceptance criteria:**
- Verifiable condition 1.
- Verifiable condition 2.
- Additional conditions when necessary.

**Implementation chunks:**
1. Small, coherent implementation unit.
2. Small, coherent implementation unit.

**Verification strategy:** Relevant tests and checks.

**Dependencies:** Prerequisites or related stories, if any.

**Risks and uncertainties:** Remaining concerns or decisions.

## Rules

- Investigate before planning.
- Validate the original problem instead of accepting it blindly.
- Base conclusions on actual implementation evidence.
- Separate facts, assumptions, and recommendations.
- Keep the story focused on one coherent technical objective.
- Avoid unnecessary scope expansion.
- Do not prescribe implementation details prematurely.
- Do not confuse implementation chunks with architectural layers.
- Do not implement the story.
- Do not modify project files during story refinement.
- Do not create or update persistent planning documents unless explicitly requested.
- Ask for clarification when a necessary requirement cannot be established from the available context.
