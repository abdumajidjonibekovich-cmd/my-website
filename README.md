# My.Blog — starter project

A multi-language community starter with Supabase authentication, posts, video/image uploads, a shared realtime chat, GIF/sticker image attachments, For Uzbeks, Football, and Other sports & careers sections.

## Important: this is a starter, not a fully moderated public social network

Before inviting the public, add moderation staff, terms/privacy pages, user blocking, rate limits, spam protection, video transcoding/limits, backups, and a process to review reports. Do not collect unnecessary personal information. Never ask users to publish passwords, phone numbers, home addresses, school details, or private information. Do not show email addresses publicly.

## 1. Create Supabase project

1. Visit https://supabase.com/ and create a project.
2. In Project Settings → API, copy the Project URL and anon/public key.
3. Open `config.js` and replace:
   - `PASTE_YOUR_SUPABASE_PROJECT_URL_HERE`
   - `PASTE_YOUR_SUPABASE_ANON_PUBLIC_KEY_HERE`
4. Never put the `service_role` key in `config.js` or any browser code.
5. In Supabase → SQL Editor, paste and run all of `supabase.sql`.
6. In Authentication → URL Configuration, add your local URL while testing and later your GitHub Pages URL, e.g. `https://YOUR-USERNAME.github.io/my-website/`.
7. For email sign-up confirmation, configure the email provider and allowed redirect URLs in Supabase Auth settings.

## 2. Run locally

For a simple first preview, open `index.html` in a browser. For auth redirects and reliable local development, use VS Code with the Live Server extension, or run a local static server. Supabase must be configured first.

## 3. Publish with GitHub Pages

Upload `index.html`, `style.css`, `config.js`, `app.js`, and `supabase.sql` (README optional) to the root of your `my-website` repository. In GitHub:
Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

Your site will be at `https://YOUR-USERNAME.github.io/my-website/`.

Then add that exact URL to Supabase Auth → URL Configuration → Redirect URLs / Site URL.

## 4. Firebase

Supabase already supplies login, database, file storage and realtime chat, so Firebase is not required for those features. Firebase is included as an optional SDK placeholder for future web push notifications:
1. Create a Firebase project at https://console.firebase.google.com/
2. Add a Web App and copy its config object into `FIREBASE_CONFIG` in `config.js`.
3. Push notifications also require a service worker, VAPID key, permission flow, and a trusted server/Edge Function to send notifications. Do not put private server credentials in frontend code.

## Current features

- Sign up / log in using email + password (Supabase Auth manages password security; app does not store passwords).
- Community posts with categories: General, For Uzbeks, Football, Other sports & careers.
- Blog text and video/image/GIF uploads (50 MB starter limit).
- Realtime shared chat; image/GIF/sticker uploads from computer.
- English, Uzbek and Russian interface labels.
- Report-post action.

## Not yet implemented

- Direct/private messaging, user profile editing pages, likes, a real flame/streak leaderboard, translation of user-generated posts, video feed/recommendation algorithm, push notifications, advanced moderation and content scanning. These need additional database tables/backend functions and careful privacy/safety design.
- The flame symbol in the interface is currently explanatory only; it does not falsely award scores.

## Security notes

- Supabase Row Level Security policies are included. Review them before production.
- The public media bucket means uploaded media URLs can be viewed by anyone who has the link. Do not upload private files.
- A public shared chat can attract spam or abuse. Keep it invite-only during testing and add moderation, reporting, blocking, rate limits and clear community rules before opening it widely.
