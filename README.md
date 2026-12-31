# Yalla Book

Social app with posts, stories, follows and real-time chat, in Arabic and English.

This is the web app. The API is in [back-app](https://github.com/ebraheemhany/back-app).

[![Yalla Book sign-in page](https://raw.githubusercontent.com/ebraheemhany/ebraheemhany/main/assets/yalla.webp)](https://social-app-8jsk.vercel.app)

**[Open the live site](https://social-app-8jsk.vercel.app)**

## What it does

- Posts with photos and videos, likes, comments and saved posts
- Stories that disappear after 24 hours
- Follows, friends, people search and an explore page
- One-to-one chat with typing indicators, and live notifications
- Sign-in with email or Google, and password reset by emailed code

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, TanStack Query, Socket.io client, Axios, React Hook Form, Zod.

## Run it locally

You need the [API](https://github.com/ebraheemhany/back-app) running first.

```bash
npm install
echo "NEXT_PUBLIC_BASE_API_URL=http://localhost:8080" > .env.local
npm run dev      # http://localhost:3000
```

## Where things live

| Path | Contents |
| --- | --- |
| `app/(main)` | Feed, explore, profiles, notifications, saved posts |
| `app/Messages` | Chat |
| `app/(auth)` | Sign-in, sign-up, password reset |
| `Query` | TanStack Query hooks, one per feature |
| `lib` | API client, socket, translations |
