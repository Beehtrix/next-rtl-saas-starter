<div align="center">

# RTL SaaS Starter

**A production-ready Next.js 16 SaaS starter with first-class Arabic (RTL) and English support.**

True right-to-left layouts · bilingual AI assistant · zero-dependency i18n · secure sessions · role-based dashboard · dark mode

[![CI](https://github.com/R-Kiran-Raj/next-rtl-saas-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/R-Kiran-Raj/next-rtl-saas-starter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-teal.svg)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FR-Kiran-Raj%2Fnext-rtl-saas-starter&env=SESSION_SECRET,OPENAI_API_KEY&envDescription=SESSION_SECRET%3A%2032%2B%20random%20characters.%20OPENAI_API_KEY%3A%20optional%2C%20leave%20empty%20for%20demo%20mode.)

<img src="docs/dashboard-ar.png" alt="Arabic dashboard with right-to-left layout" width="100%" />

</div>

## Why

Most SaaS templates treat right-to-left languages as an afterthought: a `dir="rtl"` on the `<html>` tag and a pile of broken margins. This starter is built RTL-first, so every layout, icon, number and date is correct in **Arabic and English** from day one.

| English (light)                                    | Arabic (light)                                 |
| -------------------------------------------------- | ---------------------------------------------- |
| ![English landing page](docs/landing-en-light.png) | ![Arabic users table](docs/users-ar-light.png) |

## Bilingual AI assistant

Most AI chat interfaces break in Arabic: bubbles sit on the wrong side, mixed Arabic/English sentences get scrambled, and code blocks flip. The built-in assistant gets this right:

- **Replies in the user's language**, whatever language the interface is in.
- **Per-paragraph direction** with `unicode-bidi: plaintext`, so an Arabic answer inside the English UI (or the reverse) lays out correctly, line by line.
- **Code always left-to-right**, even inside Arabic answers.
- **Streaming Markdown** with [Streamdown](https://github.com/vercel/streamdown) and the [Vercel AI SDK](https://ai-sdk.dev), with stop, retry and new-chat controls.
- **Safe by default**: authenticated route, per-user rate limiting, message validation and history/size limits.
- **Works without an API key**: a demo mode streams scripted replies through the same AI SDK pipeline, so the live demo and every contributor's local setup just work.

![English interface answering an Arabic question](docs/assistant-mixed.png)

Set `OPENAI_API_KEY` (and optionally `OPENAI_MODEL`) to use a real model. To switch provider, change `getChatModel()` in `src/lib/ai.ts` to any [AI SDK provider](https://ai-sdk.dev/providers) such as Anthropic, Google or Mistral.

## Features

- **Bilingual AI assistant** — see above.
- **True RTL** — Tailwind logical utilities (`ms-*`, `ps-*`, `start-*`, `border-e`, `text-start`) everywhere, directional icons flip with `rtl:rotate-180`, and the mobile drawer slides in from the correct side.
- **Zero-dependency i18n** — locale-prefixed routes (`/en`, `/ar`) powered by Next.js `next/root-params`, `Accept-Language` negotiation, and a remembered language cookie. Typed JSON dictionaries, rendered on the server.
- **Locale-aware formatting** — numbers, currency, percentages, relative times and dates via `Intl`, including Arabic-Indic digits (configurable per locale).
- **Secure sessions** — signed HS256 JWTs in HTTP-only cookies using [`jose`](https://github.com/panva/jose), optimistic route protection in `proxy.ts`, and server-side verification in every page and action.
- **Role-based dashboard** — admin and member roles, KPI cards, a revenue chart, an activity feed, a users table and a settings page.
- **Cache Components ready** — built for Next.js 16 with `cacheComponents` and Partial Prerendering: static shells render instantly and session data streams in behind `<Suspense>`.
- **Dark mode** — system-aware theming with `next-themes` and no flash on load.
- **Great typography** — Inter for Latin and IBM Plex Sans Arabic, optimised by `next/font`.
- **Quality gates** — strict TypeScript, ESLint, Vitest unit tests and GitHub Actions CI.

## Quick start

```bash
git clone https://github.com/R-Kiran-Raj/next-rtl-saas-starter.git
cd next-rtl-saas-starter
pnpm install
cp .env.example .env.local   # set SESSION_SECRET (openssl rand -base64 32)
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). You'll be redirected to `/en` or `/ar` based on your browser language.

**Demo accounts** (password `demo1234`):

| Role   | Email             |
| ------ | ----------------- |
| Admin  | `admin@demo.dev`  |
| Member | `member@demo.dev` |

Members can use the dashboard but see an "Admins only" screen on the Users page.

## Project structure

```
src/
├── proxy.ts                    # locale redirects + optimistic auth checks
├── actions/auth.ts             # login / logout / language server actions
├── app/
│   ├── api/chat/route.ts       # streaming AI endpoint (auth, rate limit, validation)
│   └── [lang]/
│       ├── layout.tsx          # <html lang dir>, fonts, theme provider
│       ├── page.tsx            # marketing landing page
│       ├── login/              # sign-in page and form
│       └── dashboard/          # overview, AI assistant, users (admin only), settings
├── components/                 # dashboard shell, chat, locale switcher, theme controls
├── i18n/
│   ├── config.ts               # locales, direction, Accept-Language negotiation
│   ├── get-dictionary.ts       # server-side dictionary loader (next/root-params)
│   └── dictionaries/{en,ar}.json
└── lib/
    ├── ai.ts                   # model selection and assistant instructions
    ├── ai-demo.ts              # scripted demo model (no API key needed)
    ├── rate-limit.ts           # in-memory per-user rate limiter
    ├── auth.ts                 # getCurrentUser / requireUser (data access layer)
    ├── session.ts              # JWT sign + verify
    ├── format.ts               # Intl helpers
    └── users.ts                # demo user store, replace with your database
```

## Common tasks

**Add a language.** Add the code to `locales` and `localeMeta` in `src/i18n/config.ts` (with `dir: "rtl"` for Hebrew, Persian or Urdu), create `src/i18n/dictionaries/<code>.json`, and register it in `get-dictionary.ts`. TypeScript will flag any missing keys.

**Use Western digits in Arabic.** Change `numberingSystem` for `ar` from `"arab"` to `"latn"` in `src/i18n/config.ts`.

**Connect a real database.** Replace the functions in `src/lib/users.ts` (`findUserById`, `verifyCredentials`, `listUsers`) with Prisma, Drizzle, Supabase or your API, and hash passwords with `bcrypt` or `argon2`. Nothing else needs to change.

**Writing RTL-safe styles.** Prefer `ms-4` over `ml-4`, `ps-4` over `pl-4`, `start-0` over `left-0`, `border-e` over `border-r` and `text-start` over `text-left`. Wrap LTR content such as emails, code and URLs in `<bdi dir="ltr">`.

## Scripts

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | Start the dev server               |
| `pnpm build`     | Production build                   |
| `pnpm start`     | Serve the production build         |
| `pnpm lint`      | ESLint                             |
| `pnpm typecheck` | Generate route types and run `tsc` |
| `pnpm test`      | Run unit tests with Vitest         |

## Roadmap

- [x] Bilingual AI assistant with streaming and demo mode
- [ ] AI tool calling over dashboard data ("show me last month's churn")
- [ ] Persist chat history per user
- [ ] AI script that translates missing dictionary keys
- [ ] OAuth providers (Google, GitHub) via Auth.js
- [ ] Stripe billing for the pricing plans
- [ ] Prisma + PostgreSQL adapter
- [ ] Email templates with RTL support
- [ ] Playwright end-to-end tests in both directions

Contributions are welcome! Read the [contributing guide](CONTRIBUTING.md) and pick a [good first issue](https://github.com/R-Kiran-Raj/next-rtl-saas-starter/labels/good%20first%20issue).

## License

[MIT](LICENSE) © [Kiran Raj R](https://github.com/R-Kiran-Raj)
