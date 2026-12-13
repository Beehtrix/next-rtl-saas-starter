# Contributing

Thanks for helping make bilingual and right-to-left products easier to build. Contributions of all sizes are welcome: bug reports, translations, docs, tests and features.

## Getting started

```bash
git clone https://github.com/<your-username>/next-rtl-saas-starter.git
cd next-rtl-saas-starter
pnpm install
cp .env.example .env.local   # SESSION_SECRET is optional in development
pnpm dev
```

Sign in with `admin@demo.dev` / `demo1234`. You don't need an OpenAI key: without one, the AI assistant runs in demo mode.

## Finding something to work on

- Issues labelled [`good first issue`](https://github.com/R-Kiran-Raj/next-rtl-saas-starter/labels/good%20first%20issue) are small and well scoped.
- Issues labelled [`help wanted`](https://github.com/R-Kiran-Raj/next-rtl-saas-starter/labels/help%20wanted) are larger features.
- Comment on an issue before starting so nobody duplicates work.

## Guidelines

**Test both directions.** Check every UI change in `/en` and `/ar`, in light and dark mode, and on a narrow screen.

**Use logical properties.** Prefer `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `border-s`, `border-e` and `text-start` over their left/right versions. Flip directional icons with `rtl:rotate-180`. Wrap left-to-right content such as emails and code in `<bdi dir="ltr">`.

**Never hard-code UI text.** Add strings to both `src/i18n/dictionaries/en.json` and `ar.json`. TypeScript will tell you if a key is missing.

**Keep auth on the server.** Verify the session in every page, server action and route handler that touches user data; the proxy check is only optimistic.

**Add tests** for logic in `src/lib` and `src/i18n` (Vitest, files named `*.test.ts`).

## Before opening a pull request

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

CI runs the same checks. Keep pull requests focused on one change, and include before/after screenshots in both languages for UI changes.

## Commit messages

Use short, imperative messages, for example `Add Urdu translation` or `Fix sidebar overlap in RTL`.

## Code of conduct

Be kind and constructive. Harassment or discrimination of any kind isn't tolerated.
