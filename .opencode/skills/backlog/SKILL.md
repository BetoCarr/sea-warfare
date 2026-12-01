---
name: backlog
description: Identify, analyze, organize, and prioritize technical improvement opportunities in Sea Warfare. Use when exploring the project backlog, identifying refactoring opportunities, or defining small technical stories.
---

# Backlog

## Purpose

Help organize the technical work needed to improve Sea Warfare.

The backlog represents opportunities to improve the software's maintainability, correctness, architecture, and overall quality.

These are technical stories: their primary beneficiary is the software and its maintainability, rather than an end user.

## Workflow

### 1. Understand the context

Before proposing backlog items:

- Understand the user's objective and the area of the project involved.
- Inspect the relevant existing code and its surrounding modules.
- Identify the current behavior and existing architectural boundaries.
- Review relevant tests when necessary.
- Distinguish confirmed problems from assumptions or potential improvements.

Do not assume that a different implementation or architecture is automatically better.

### 2. Identify opportunities

Look for concrete opportunities to improve the project, such as:

- Duplicated or unnecessarily coupled responsibilities.
- Unclear ownership of application state.
- Incorrect or unnecessarily duplicated derived state.
- Violations of Domain, Application, or Presentation / UI boundaries.
- Fragile logic or unnecessary complexity.
- Missing or insufficient tests.
- Difficulties that make the code harder to understand, maintain, or extend.

Do not invent problems to populate the backlog.

An improvement should have a clear justification supported by the existing code, tests, or an explicitly stated project goal.

### 3. Define technical stories

Express each relevant opportunity as a small technical story.

A technical story should:

- Describe the improvement to achieve.
- Explain the problem or limitation that justifies the work.
- Identify the relevant area of the project.
- Describe the expected technical outcome.
- Preserve existing observable behavior unless changing it is explicitly part of the objective.

Use concise language. Avoid prescribing implementation details before the problem has been sufficiently understood.

### 4. Break work into small units

Evaluate whether each story can be completed and verified within a small, coherent scope.

When necessary, divide it into smaller chunks.

Each chunk should:

- Have a clear and limited objective.
- Produce a meaningful, verifiable result.
- Minimize unrelated changes.
- Respect existing architectural boundaries.
- Contribute directly to completing its parent story.

Prefer vertical slices: coherent units of work that cross the necessary layers to deliver a complete technical improvement.

Do not divide work mechanically by architectural layer.

Not every chunk must independently deliver a user-facing feature. In a refactoring task, a chunk may represent a small, verifiable internal improvement.

### 5. Evaluate dependencies and priority

For each story, identify:

- Dependencies on other work.
- Potential risks or uncertainties.
- The impact of leaving the problem unresolved.
- Whether the work is necessary now or can be postponed.

Prioritize based on technical impact, risk, dependencies, and project goals.

Do not create artificial priority scores or imply precision that the available evidence does not support.

## Output format

When presenting backlog proposals, use the following structure:

### Technical story

**Title:** Short, specific title.

**Problem:** What concrete problem or limitation exists?

**Objective:** What technical improvement should be achieved?

**Expected outcome:** What should be true when the story is complete?

**Scope:** Which areas or responsibilities are involved?

**Dependencies:** Relevant prerequisites, if any.

**Risks and uncertainties:** What still needs investigation?

**Suggested chunks:** Small, coherent units of work, when decomposition is useful.

**Priority:** High, Medium, or Low, with a brief justification.

## Rules

- Investigate before proposing.
- Separate confirmed problems from hypotheses.
- Do not create work merely to make the backlog larger.
- Do not confuse technical improvements with user-facing requirements.
- Do not prescribe a solution before understanding the problem.
- Avoid broad refactoring proposals without concrete justification.
- Keep stories small enough to understand, plan, implement, and verify.
- Do not implement backlog items.
- Do not modify source code or project files as part of backlog analysis.
- Do not create or update a persistent backlog document unless the user explicitly requests it.
- Ask for clarification when an important requirement or objective is genuinely ambiguous.
