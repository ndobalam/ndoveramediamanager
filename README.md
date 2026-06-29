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

**Desktop**
- Python 3.13+, CustomTkinter, Asyncio, SQLAlchemy, SQLite (local cache)
- PySide6 (future premium UI migration)

**Backend (Cloudflare)**
- Workers, D1, R2, KV, Queues, Durable Objects, Turnstile, Analytics Engine

**Admin Portal**
- Next.js → Cloudflare Workers → D1

**Auth / Payments / Notifications**
- JWT, OAuth (optional), email verification, 2FA (future)
- Flutterwave, Paystack, Stripe (future)
- Email, push, and in-app notifications

## Repository Structure (planned)

```
ndovera-media-suite/
├── desktop/        # Python + CustomTkinter desktop app
└── backend/        # Cloudflare Workers backend
```

See [project-details.md](project-details.md) for the full specification.

## Status

Early scaffolding. This repository currently contains the project specification and base setup.

## License

Proprietary — © Ndovera. All rights reserved. (Legal documents — EULA, Terms, Privacy, etc. — to be added before release.)
