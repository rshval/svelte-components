# Changelog

## 1.4.17

### Patch Changes

- Declare the Svelte condition and validate artifacts for the theme subpath export.

## 1.4.16

### Patch Changes

- Expose theme utilities through a dedicated package subpath for consumers.

## 1.4.15

### Patch Changes

- Defer the theme store's Preferences dependency to its async operations.

## 1.4.14

### Patch Changes

- Remove the theme store's internal storage module edge from consumer chunks.

## 1.4.13

### Patch Changes

- Avoid a theme and storage entry chunk cycle in Vite consumers.

## 1.4.12

### Patch Changes

- Fix an internal barrel import cycle in storage consumers.

## 1.4.11

### Patch Changes

- Avoid a circular barrel import in the phone input component.

## 1.4.10

### Patch Changes

- c08a236: Fix Mapbox CSP worker loading in Vite consumers.
- 366791e: fix: align editor bubble menu options and socket spec typing

  - replaced deprecated `tippyOptions` with `options` in `Editor` bubble menu config for current TipTap API
  - fixed `create-socket-client.spec.ts` narrowing so websocket mock assertions are properly typed

- 17c0231: fix(modal): migrate internals to snippet/render API for Svelte 5 build compatibility

  - removed mixed `<slot>` + `{@render}` usage in `Modal.svelte` to prevent `slot_snippet_conflict`
  - kept `children` / `buttons` snippet API and default actions fallback unchanged
  - documented migration example from legacy slot syntax to snippet syntax in README

- d73fb48: Add shared table empty-state and compact filter options, and switch Mapbox to the CSP worker bundle.
- 293231a: Declare SvelteKit 3.5.2+ support while retaining SvelteKit 2.70.2 compatibility.
- 17c0231: fix(table-filters): migrate to snippet/render API only

  - removed remaining `<slot>` markup from `TableFilters.svelte`
  - kept `actions` and `children` snippet composition API intact
  - documented migration from legacy `slot="actions"` syntax in README

All notable changes to this project are documented in this file.

## 1.3.4 - 2026-03-28

### Fixed

- Updated `Editor` bubble menu config to use `options` (current TipTap API) instead of deprecated `tippyOptions`.
- Fixed TypeScript narrowing in `create-socket-client.spec.ts` for websocket mock assertions.

## 1.3.3 - 2026-03-28

### Fixed

- Migrated `TableFilters` internals to snippet/render API only by removing remaining `<slot>` usage.
- Kept the same public composition contract (`actions` and `children` snippets) to avoid breaking existing usage.

### Docs

- Updated `README` `TableFilters` section and added migration example from legacy `slot="actions"` syntax to snippets.

## 1.3.2 - 2026-03-28

### Fixed

- Migrated `Modal` internals to Svelte 5 snippet/render API only, removing mixed `<slot>` + `{@render}` markup that caused `slot_snippet_conflict` during build.
- Preserved public `Modal` API (`children`, `buttons`, bindable props/events) and default action-button fallback behavior.

### Docs

- Updated `README` `Modal` section with snippet-first guidance and a migration example from legacy slot syntax to snippet syntax.
