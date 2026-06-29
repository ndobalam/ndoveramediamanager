# Ndovera Media Suite (NMS)

> Download. Read. Organize. Manage.

A professional, modular media management platform.

- **Phase 1:** Windows desktop app
- **Phase 2:** Web
- **Phase 3:** Android / iOS
- **Later:** macOS / Linux

## Overview

Ndovera Media Suite is a comprehensive digital media management ecosystem — far more than a scraper. Every major feature (downloads, scraping, reading, media playback, plugins, cloud sync, licensing) is built as an independent module so the platform is easy to maintain, extend, and deploy across Windows, web, and mobile while keeping a consistent user experience.

## Modules

- **Dashboard** — active downloads, scrapers, queue, reading progress, storage, notifications, updates
- **Download Manager** — multi-job tabs, start/pause/resume/stop/retry, checkpoints
- **Scraper Manager** — novels/documents, unlimited tabs, retry, merge, export
- **Queue Manager** — IDM-style priorities and scheduling
- **Library** — books, videos, audio, documents, images, archives; search, tags, collections, ratings, notes
- **Reader** — DOCX, PDF, EPUB, TXT, HTML, Markdown; bookmarks, TTS, translation, highlighting
- **Media Player** — MP4/MKV/AVI/MP3/FLAC/WAV; resume, subtitles, speed, playlist, PiP
- **Converter** — DOCX→PDF, EPUB→PDF, Video→Audio, Markdown→HTML
- **Plugin Store** — extend the app without full updates
- **Settings** and **Super Admin Panel**

## Technology Stack

**Frontend — Flutter** (single codebase for mobile, web & desktop)
- Riverpod (state), go_router (routing), dio (HTTP), Drift + SQLite (local cache, added per-module), freezed/json_serializable (models)

**Backend — Cloudflare Workers**
- TypeScript + [Hono](https://hono.dev), D1 (SQL), KV (flags/settings), Queues (payments/crash), Durable Objects (per-user sync)
- Also: R2 (object storage), Turnstile, Analytics Engine as modules land

**Admin** — separate Flutter web app (`admin/`), sharing Dart models with the main app

**Auth / Payments / Notifications**
- JWT access tokens + rotating refresh tokens, email verification, 2FA (future)
- Flutterwave, Paystack, Stripe (future)
- Email, push, and in-app notifications

> Note: this supersedes the original Python/CustomTkinter desktop + Next.js admin
> described in [project-details.md](project-details.md). The feature set is unchanged;
> only the implementation tech is Flutter + Workers.

## Repository Structure

```
ndovera-media-suite/
├── app/                 # Flutter — user app (mobile, web, desktop)
│   └── lib/src/
│       ├── core/        # config, theme, router, network, storage
│       └── features/    # auth, dashboard, … (one folder per module)
├── admin/               # Flutter web — Super Admin Panel
├── backend/             # Cloudflare Workers (TypeScript + Hono + D1)
│   ├── migrations/      # D1 SQL migrations
│   └── src/             # routes, middleware, lib
├── packages/
│   └── shared/          # shared Dart models / API contracts (nms_shared)
└── project-details.md   # full product specification
```

See [project-details.md](project-details.md) for the full specification and [backend/README.md](backend/README.md) for backend setup.

## Status

Foundation in place and compiling:
- **Backend:** Hono app with health + full auth API (register / login / refresh / logout / me), JWT + D1, `0001_init` migration. Typechecks clean.
- **App & admin:** Flutter projects scaffolded for all platforms. App has the auth vertical slice (login/register screens → API → secure token storage) and a dashboard shell. `flutter analyze` clean.

Next: per-module build-out (downloads, scraper, queue, library, reader, player, converter, plugins, settings) and platform systems (licensing, payments, notifications, sync, admin).

## Development

```bash
# Backend
cd backend && npm install && npm run dev      # http://127.0.0.1:8787

# App (point at the local backend)
cd app && flutter run --dart-define=API_BASE_URL=http://127.0.0.1:8787
# Android emulator: use http://10.0.2.2:8787
```

## License

Proprietary — © Ndovera. All rights reserved. (Legal documents — EULA, Terms, Privacy, etc. — to be added before release.)
