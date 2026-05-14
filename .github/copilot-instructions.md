# Project Copilot Instructions

## Setup Status

- [x] Verified `.github/copilot-instructions.md` exists.
- [x] Clarified project requirements: React + TypeScript + Vite task manager.
- [x] Scaffolded the project in the workspace root.
- [x] Customized the project with task add, complete, and delete flows.
- [x] Install Required Extensions: none were required by project setup info.
- [x] Compiled the project successfully with `npm run build`.
- [x] Created and ran a VS Code task for the development server.
- [x] Launched the project in debug mode after user confirmation.
- [x] Completed documentation updates.

## Project Context

- This is a single-page task manager built with React, TypeScript, and Vite.
- The main UI lives in `src/App.tsx`.
- Styling is split between `src/App.css` and `src/index.css`.
- Workspace-level custom agents live in `.github/agents`.
- VS Code task and launch definitions live in `.vscode`.

## Coding Guidelines

- Keep changes small and local unless a feature clearly needs new files.
- Preserve semantic markup, labels, keyboard access, and visible focus states.
- Validate task input before mutating state.
- Prefer TypeScript types for UI state and event handling.
- Run the narrowest useful validation command after code edits.

## Validation Commands

- `npm run dev`
- `npm run build`
- `npm run lint`