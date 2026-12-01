# Sea Warfare

## Project overview

Sea Warfare is a Battleship game project built with Next.js.

The project is used to practice and demonstrate Front-End development, application architecture, state management, and automated testing.

Prioritize correctness, maintainability, predictable application state, and clear separation of responsibilities.

## Architecture

The application is organized into three main areas:

- Domain
- Application
- Presentation / UI

### Domain

Contains the business rules and domain logic.

Responsibilities include:

- Domain entities and types.
- Business rules and validations.
- Domain derivations.
- Domain state transitions and mutations.

Domain logic should not depend on React, UI components, or application-specific orchestration.

### Application

Coordinates application behavior and connects domain capabilities with their consumers.

Responsibilities include:

- Application controllers and hooks.
- Coordination of domain operations.
- Application-level state interactions.
- Exposing capabilities to presentation components.

Application modules should respect domain boundaries and avoid duplicating domain rules.

### Presentation / UI

Contains the components and presentation logic responsible for the user interface.

Responsibilities include:

- Rendering application state.
- Handling user interactions.
- Presenting derived capabilities and feedback.
- Invoking application-level operations.

UI components should not independently implement domain rules or bypass the intended application interfaces.

## State management principles

Prioritize minimal and predictable application state.

- Maintain clear ownership of authoritative state.
- Avoid unnecessary sources of truth.
- Derive values when they can be calculated from existing state.
- Keep state mutations explicit and centralized.
- Avoid duplicating business rules across modules.
- Distinguish authoritative state from derived state.
- Preserve atomicity when a domain transition depends on multiple pieces of state.

Do not introduce additional state or abstractions without a concrete justification.

## Architectural principles

- Respect the boundaries between Domain, Application, and Presentation / UI.
- Keep responsibilities cohesive and module boundaries explicit.
- Minimize coupling between modules.
- Avoid duplicating responsibilities or business rules.
- Prefer simple, predictable solutions over unnecessary abstractions.
- Do not propose architectural changes merely because another design is possible.
- Base refactoring decisions on concrete problems and project requirements.

## Development and verification

Use the existing project conventions and patterns.

Relevant verification commands:

- `npm test`
- `npm run lint`
- `npx tsc --noEmit`

Run the checks relevant to the changes being made and report their actual results.

Do not claim that tests, lint, or type checking passed unless they were executed successfully.

## Working agreements

- Understand existing behavior before modifying it.
- Preserve observable behavior unless a change is explicitly required.
- Keep changes focused on the approved task.
- Do not implement unrelated improvements.
- Identify assumptions and unresolved architectural decisions.
- Ask the user when a decision materially affects ownership, architecture, or scope.
- Prefer incremental changes that can be tested and reviewed.
