Project Name

Ndovera Media Suite (NMS)

Download. Read. Organize. Manage.

A professional media management platform for Windows (Phase 1), Web (Phase 2), Android/iOS (Phase 3), and eventually macOS/Linux.

Product Modules
1. Dashboard

The first screen after login.

Shows:

Active downloads
Active scrapers
Queue
Reading progress
Recent downloads
Storage usage
Notifications
Available updates
2. Download Manager

Supports multiple download jobs in separate tabs.

Each job has:

URL
Output folder
Download engine
Status
Speed
ETA
Logs

Buttons

▶ Start
⏸ Pause
🔄 Resume
⏹ Stop & Save
❌ Cancel
♻ Retry
📂 Open Folder
3. Scraper Manager

Dedicated for novels/documents.

Features

Unlimited tabs
Independent controls
Retry failed chapters
Skip duplicates
Merge chapters
Continue from checkpoint
Automatic formatting
Export
4. Queue Manager

Professional queue like Internet Download Manager.

Priority

Highest

High

Normal

Low


Actions

Move Up
Move Down
Pause Queue
Resume Queue
Schedule Queue
5. Library

Separate categories

Books

Videos

Audio

Documents

Images

Archives

Favorites

Recent


Supports

Search
Tags
Collections
Ratings
Notes
6. Reader

Supports

DOCX
PDF
EPUB
TXT
HTML
Markdown

Features

Auto Scroll
Dark Mode
Bookmarks
Chapter Search
Reading Statistics
Notes
Highlighting
Dictionary
Translation
Text-to-Speech
7. Media Player

Supports

MP4
MKV
AVI
MP3
FLAC
WAV

Features

Resume playback
Subtitle support
Speed control
Playlist
Picture-in-picture
8. Converter

Convert between supported formats.

Examples:

DOCX → PDF

EPUB → PDF

Video → Audio

Markdown → HTML

9. Plugin Store

Instead of updating the app for every new feature.

Installed Plugins

Novel Parser

Media Downloader

Cloud Sync

OCR

Translator

10. Settings

General

Downloads

Reader

Appearance

Voice

Network

Privacy

Plugins

Updates

Keyboard Shortcuts

Super Admin Panel

This will power both the desktop and future web/mobile ecosystem.

Manage:

Users
Roles
Licenses
Download passes
Pricing
Payment gateways
Announcements
Feature flags
Plugin approvals
App updates
Analytics
User Roles

Guest

Registered User

Premium User

Moderator

Support

Admin

Super Admin

Licensing System

Free

Premium

Enterprise

Educational

Lifetime

Trial

Monetization

Free Version

Ads
Basic features
Queue limits
Limited cloud storage

Premium

No ads
Unlimited queue
Unlimited exports
Advanced reader
Cloud sync
Priority support
Security

Encryption

Checkpoint encryption

Secure login

API tokens

License verification

Checksum verification

Automatic backup

Documentation

The project should include professional documentation from the start:

User Manual
Installation
Getting Started
Managing downloads
Using the scraper
Library management
Reader and media player
Exporting files
Troubleshooting
Frequently Asked Questions
Administrator Guide
User management
Licensing
Payment configuration
Plugin management
Backups and recovery
Analytics
Developer Documentation
Project architecture
Module responsibilities
Plugin API
Coding standards
Build and release process
Testing strategy
Database schema
Versioning policy
API Documentation

If you expose services for the web or mobile apps:

Authentication
Download jobs
Library
Reader sync
Notifications
Licensing
Legal Documents

Rather than trying to make a disclaimer "legally binding" by itself, the application should include a complete set of legal documents. The enforceability of these documents depends on applicable law and proper user acceptance, so they should be reviewed by a lawyer before release.

The documentation set should include:

End User License Agreement (EULA)
Terms of Use
Privacy Policy
Copyright Policy
Acceptable Use Policy
DMCA/Copyright Complaint Policy (or the equivalent process applicable in your jurisdiction)
Cookie Policy (for the web application)
Data Retention Policy
Security Policy
Refund Policy (for paid features)
Subscription/Download Pass Terms
Third-Party Software Notices
Open-Source Licenses
Community Guidelines
Disclaimer and User Responsibility Notice

Each user should actively accept the Terms and EULA during account creation or first launch, rather than simply being shown a disclaimer.

Database

SQLite

↓

PostgreSQL

↓

Cloud Database

Tables

Users
Downloads
Scrapers
Library
Reading History
Favorites
Licenses
Payments
Plugins
Logs
Notifications
Long-Term Vision

This should be built as a modular platform, where every major feature (downloads, scraping, reading, media playback, plugins, cloud sync, licensing) is its own independent module. That architecture will make it easier to maintain, extend, and deploy across Windows, web, Android, and iOS while keeping the user experience consistent.

With that foundation, Ndovera Media Suite would become much more than a scraper—it would be a comprehensive digital media management ecosystem.

Recommended Technology Stack
Desktop
Python 3.13+
CustomTkinter
Asyncio
SQLAlchemy
SQLite (local cache)
PySide6 (future premium UI migration)
Backend
Cloudflare Workers
Cloudflare D1 (database)
Cloudflare R2 (object storage)
Cloudflare KV
Cloudflare Queues
Cloudflare Durable Objects
Cloudflare Images (if needed)
Cloudflare Turnstile
Cloudflare Analytics Engine
Authentication
JWT
OAuth (optional)
Email verification
Two-factor authentication (future)
Payments
Flutterwave
Paystack
Stripe (future)
Notifications
Email
Push notifications
In-app notifications
Overall Architecture
Desktop App
        │
 HTTPS API
        │
Cloudflare Workers
        │
────────────────────────────────────────
│
├── Authentication
├── Licensing
├── Payments
├── User Profile
├── Settings Sync
├── Plugin Store
├── Analytics
├── Updates
├── Notifications
├── Reading Sync
├── Crash Reports
└── Cloud Backup
Desktop Architecture
UI

↓

Application Layer

↓

Service Layer

↓

Core Engine

↓

Plugins

↓

Storage
Folder Structure
ndovera-media-suite/

│
├── desktop/
│
│   ├── app.py
│
│   ├── main.py
│
│   ├── launcher.py
│
│   ├── requirements.txt
│
│   ├── config/
│   │
│   ├── assets/
│   │
│   ├── icons/
│   │
│   ├── themes/
│   │
│   ├── fonts/
│   │
│   ├── ui/
│   │
│   │   dashboard.py
│   │   downloader.py
│   │   scraper.py
│   │   reader.py
│   │   library.py
│   │   player.py
│   │   settings.py
│   │   plugins.py
│   │   updater.py
│   │
│   ├── controllers/
│   │
│   ├── models/
│   │
│   ├── services/
│   │
│   ├── plugins/
│   │
│   ├── database/
│   │
│   ├── exports/
│   │
│   ├── logs/
│   │
│   ├── checkpoints/
│   │
│   ├── downloads/
│   │
│   ├── library/
│   │
│   ├── cache/
│   │
│   ├── temp/
│   │
│   ├── updater/
│   │
│   ├── voices/
│   │
│   └── docs/
│
└── backend/
Cloudflare Backend
backend/

workers/

api/

auth/

billing/

plugins/

analytics/

notifications/

updates/

sync/

library/

reading/

admin/

cron/

middleware/
Cloudflare D1 Tables
Users

Sessions

Licenses

Subscriptions

Download Passes

Payments

Downloads

Reading History

Bookmarks

Favorites

Plugins

Plugin Purchases

Announcements

Notifications

Settings

Crash Reports

Devices

Audit Logs

API Keys
R2 Storage
plugins/

updates/

themes/

icons/

avatars/

backups/

exports/

logs/
Durable Objects

One Durable Object per logged-in user to coordinate:

live synchronization
download queue state
notification state
active device tracking
KV Storage
App Settings

Feature Flags

Maintenance Mode

Advertisement Configuration

Theme Configuration

Regional Configuration

API Rate Limits
Queue System
Cloudflare Queue

↓

Payment Verification

↓

Send Email

↓

Update License

↓

Notify Desktop

Another queue

Crash Reports

↓

Analytics

↓

Developer Dashboard
Desktop Modules
Authentication

Login

Registration

Remember Device

Offline Login

Device Management

Download Manager

Independent download tabs

Queue

Resume

Pause

Retry

Checkpoint

Scraper

Independent jobs

Chapter validation

Checkpoint

Retry

Merge

Export

Reader

DOCX

PDF

TXT

EPUB

Markdown

HTML

Bookmarks

Search

Auto-scroll

Text-to-speech

Library

Collections

Favorites

Tags

Recent

Ratings

Notes

Cloud Sync

Plugin Manager

Install

Update

Disable

Remove

Version History

Dependencies

Updater

Check for updates

Delta updates

Rollback

Release Notes

Licensing

Offline validation

Cloud validation

Premium

Enterprise

Lifetime

Trial

Payment

Flutterwave

Verification

Receipt

Invoice

Renewal

REST API
POST /auth/login

POST /auth/register

POST /payments/flutterwave

POST /license/activate

GET /profile

GET /updates

GET /plugins

POST /plugins/install

GET /notifications

POST /reading/sync

POST /downloads/checkpoint

GET /settings

POST /settings/save

GET /analytics

POST /feedback
Admin Portal

Built separately.

Next.js

↓

Cloudflare Workers

↓

D1

Modules

Dashboard

Users

Payments

Subscriptions

Licenses

Plugins

Updates

Announcements

Advertisements

Reports

Support Tickets

Settings

Feature Flags

Desktop Database

SQLite

Tables

downloads

scrapers

queue

reader

bookmarks

favorites

library

settings

plugins

history

cache

logs

checkpoints
Security
JWT authentication with refresh tokens.
Password hashing using Argon2 or bcrypt.
HTTPS for all API communication.
Encrypted local storage for sensitive tokens.
Device registration and revocation.
Signed plugin packages.
Signed application updates.
Audit logging for administrative actions.
Optional two-factor authentication.