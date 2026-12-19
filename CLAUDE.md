# quints-ui

React + TypeScript UI component library (portfolio project), published as the unscoped `quints-ui` npm package. Themeable via CSS custom properties — consumers rebrand by overriding tokens, no JS ThemeProvider.

## Tech Stack

- React 18/19 + TypeScript, built with `tsdown` (ESM+CJS+`.d.ts`; CSS bundled via `@tsdown/css`)
- Plain CSS per component, `--q-` prefixed design tokens in `src/styles/tokens.css`
- Vitest (jsdom) + React Testing Library + `user-event` + `jest-dom` + `vitest-axe`
- Storybook (`@storybook/react-vite`) for docs/showcase

## Component Convention

Each component lives in its own folder under `src/components/<kebab-case-name>/`, containing four files: `Component.tsx`, `Component.css`, `Component.test.tsx`, `Component.stories.tsx`. Pure helper functions (no React, no state) used only by that component go in an optional `Component.utils.ts` beside it, unit-tested directly in `Component.utils.test.ts` — see `DateTime.utils.ts`/`Avatar.utils.ts`; keep types, constants and display config in `Component.tsx` unless another file in the folder needs them too (DateTime's `formatDate`/`formatMonth` live in its utils because `Calendar.tsx` shares them). A part with its own API or logic gets its own file in the same folder — e.g. `toast/Toaster.tsx` (public, the imperative counterpart to the compound `Toast`) and `date-time/Calendar.tsx` (internal, not exported); thin compound sub-components that only add a class stay in `Component.tsx`. A self-contained piece of stateful logic goes in a custom hook in its own file named after the hook, beside the component — e.g. `date-time/useCalendarNavigation.ts`, `avatar/useImageStatus.ts`. Hooks that share module-level state stay in one file named after the public hook, keeping that state private: `toast/useToast.ts` holds the toast store, `useToast` and the internal `useToastQueue` that `<Toaster />` uses. A public hook like `useToast` is re-exported from `src/index.ts` straight from its file. `src/components/button/` is the reference implementation — follow its pattern for new components. Public API is re-exported from `src/index.ts`.

Story titles are grouped by category as `Components/<Group>/<Name>`, with groups `Inputs`, `Feedback`, `Overlays`, `Navigation` and `Data Display`. Their sidebar order is set by `storySort` in `.storybook/preview.tsx`, so a new group must be added there too. Changing a title changes the story's URL on the deployed Storybook.

Established API pattern: `variant`/`size` props, `forwardRef` to the underlying DOM element, consumer `className` merged after generated classes (never overridden), native attributes extended via the relevant `*HTMLAttributes<T>` interface.

Compound components (`Card`, `RadioGroup`, `Select`, `Dialog`, `Tabs`) attach their named sub-components onto the root export via `Object.assign(Root, { Sub: SubComponent, ... })` — e.g. `Dialog.Content`, `Tabs.Trigger`. Each sub-component is also exported on its own as `<Root><Sub>` (`DialogContent`, `TabsTrigger`) from its file and from `src/index.ts`, because the bundle is `"use client"`: in a React Server Component every export is an opaque client reference, so `Dialog.Content` can't be read off it, only a separately exported name can be rendered. A Radix piece passed straight through gets a named constant first (`export const DialogTrigger = DialogPrimitive.Trigger;`), which `Object.assign` then uses. `src/index.test.ts` reads each compound export's sub-components and fails if one isn't also exported by name. The root passed to `Object.assign` is always the component's own (`DialogRoot`, a small wrapper around `DialogPrimitive.Root`, with `forwardRef` when the Radix root renders an element, as in `TabsRoot`), never the Radix export itself: `Object.assign` modifies its target, so it would attach the sub-components onto Radix's exported `Root`. For a component wrapping a Radix primitive, sub-components typically wrap the matching Radix piece (`ComponentPropsWithoutRef`/`ComponentRef` off `typeof RadixPrimitive.X`) rather than being fully hand-rolled.

Shared internal SVG icons live in `src/icons/` (e.g. `CloseIcon`, `STATUS_ICONS`), outside `src/components/` and not re-exported from `src/index.ts`. Reuse or add an icon there instead of copying SVG markup into a component, and never import internals from another component's file.

Class names are built with the internal `cx()` helper in `src/utils/cx.ts` (also not re-exported from `src/index.ts`) instead of a hand-written `[...].filter(Boolean).join(" ")` — pass the consumer `className` as the last argument, e.g. ``cx("q-button", `q-button--${variant}`, className)``.

Internal hooks shared by more than one component live in `src/hooks/` (also not re-exported), e.g. `useRegisterId`, which sub-components like `Popover.Title` and `Table.Caption` use to report their id to the parent so it only sets `aria-labelledby`/`-describedby` on ids that exist.

Form controls (`TextField`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`, `Toggle`, `DateTime`) share their id, aria and helper-text handling through `useField` (`src/hooks/useField.ts`) and the internal `<FieldHelper>` (`src/components/field/FieldHelper.tsx`, not re-exported, no stories of its own) — use both for any new form control. Spread `field.controlProps` before the consumer's `{...rest}` so their `aria-*` props still win, and pass the component's BEM block (`<FieldHelper block="q-text-field" {...field.helperProps} />`) so per-component class names like `.q-text-field__helper` stay stable for consumer CSS overrides. Labels stay in each component, since they come in two styles: above the control (small, medium weight) and beside it (`Checkbox`, `Toggle`).

## Design Tokens

Brand colors (primary/secondary/accent) each have base/`-hover`/`-active`/`-contrast` variants. Status colors (success/warning/alert/info) all have base/`-contrast` pairs — `-contrast` (always white) is needed by any solid-fill-plus-text usage (e.g. `Badge`) to pass WCAG contrast, so add it for a color as soon as such a usage exists. Only `alert` additionally has `-hover`, since that's the only status color a component (`Button`) currently uses as an interactive/hoverable surface — add `-hover` to the others only once a component actually needs it.

## Radix UI Scope

This is an ongoing, expandable library, not a fixed six-component set — new components get added over time. For each new component, check whether Radix Primitives has a matching one: if it does and the component has genuine non-trivial interaction logic (focus trap, roving tabindex, positioning, keyboard nav), use it as the behavioral base (real runtime `dependency`, since it executes in the consumer's app) and hand-build styling/markup/tests/stories on top, as done for Dialog/Tabs. If no matching primitive exists (e.g. Button — Radix doesn't ship one since native HTML already covers its behavior), hand-build the component fully. Don't assume a component is Radix-based or hand-built just because an earlier one was — check each time.

Radix overlay content (`Popover`/`Dialog`/`Dropdown` `.Content`) is rendered through a `Portal` that mounts a render after `open` flips, so an effect in the owning component can't focus anything inside it on open — Radix's own auto-focus then lands on the first focusable element. To control initial focus, call `event.preventDefault()` in the content's `onOpenAutoFocus` and focus the target from there or from a component that mounts inside the content — see `DateTime` + `Calendar.tsx`, which focus the selected day rather than "Previous month".

## Testing Gotchas

- `vitest.config.ts` has `test.globals` disabled, so RTL doesn't auto-cleanup between tests — `afterEach(cleanup)` is registered explicitly in `src/test/setup.ts`. Omitting this causes "found multiple elements" failures as DOM output accumulates across tests.
- `vitest-axe` (v0.1.0) has broken TypeScript types for its `toHaveNoViolations()` matcher against the current Vitest version. Assert `(await axe(container)).violations` has length 0 instead of using the matcher.
- `@testing-library/jest-dom` is wired via the `@testing-library/jest-dom/vitest` subpath import in `src/test/setup.ts`.
- A file outside `src/` needing a `*.css` side-effect import (e.g. `.storybook/preview.tsx`) must be added to `tsconfig.json`'s `include` — the ambient `declare module "*.css"` (`src/css.d.ts`) only applies within the same TS program. For a dot-folder like `.storybook`, use an explicit glob (`".storybook/**/*"`): the bare directory entry `".storybook"` silently matches no files, so they're left out of `typecheck` and the IDE reports the CSS import as unresolved.
- jsdom doesn't implement several browser APIs that Radix-based components rely on: `ResizeObserver` (Popover/Select/Tooltip positioning), and `hasPointerCapture`/`setPointerCapture`/`releasePointerCapture`/`scrollIntoView` (Select's trigger and viewport). Stub whichever ones a component's tests actually hit directly in that component's own test file (see `DateTime.test.tsx`/`Select.test.tsx`), not in the shared `src/test/setup.ts`.
- `Tooltip`'s close-on-unhover relies on Radix's "grace area" polygon between trigger and content, computed from real pointer coordinates/layout — jsdom has neither, so `userEvent.unhover()` never actually closes it in tests. Don't chase this; test open-on-hover, open-on-focus, controlled `open`, and `side`/`align` instead (see `Tooltip.test.tsx`), and skip asserting the close-on-unhover path.
- Test keyboard paths from where a real user starts: focus the trigger, open with Enter/Space, and assert where focus lands (`toHaveFocus`). Don't call `.focus()` on an element inside overlay content to set up a test — that skips the open-focus step and hid DateTime's "focus lands on Previous month" bug. Focusing a trigger or a non-overlay element as the starting point is fine.
- Before a refactor that changes _when_ code runs — moving an effect into a child component, into or out of a portal, or tying it to mount/unmount — write tests that pin the affected behavior and run them against the old code first.

## Workflow

One component = one git branch = one PR. Tests must pass before merge — enforced by GitHub Actions CI (`lint`, `typecheck`, `build`, `test`, `format:check`) as a required status check on `main`.

Storybook auto-deploys to GitHub Pages via `.github/workflows/deploy-storybook.yml`, triggered by `workflow_run` on the `CI` workflow's completion (not a separate `push` trigger) so a failing CI run never publishes a broken build.

Published to npm as `quints-ui` (0.1.0+). Version bumps and `npm publish` are manual — there's no Changesets or CI-driven release automation yet, so bump `package.json`'s `version` and publish directly when cutting a new release.
