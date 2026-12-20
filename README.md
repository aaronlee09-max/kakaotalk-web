# Talk — browser messenger prototype

A responsive, KakaoTalk-inspired independent web messenger prototype for iPad Safari and desktop browsers.

## Try it
- GitHub source: https://github.com/aaronlee09-max/kakaotalk-web
- App entry: [index.html](./index.html)
- Intended hostname: `https://kakao.webtronics.run.place`

## Current features
- Responsive friends list and chat screen
- Search and add local demo contacts
- Send messages in a conversation
- Local browser persistence using localStorage
- Mobile navigation and iPad-friendly layout

## Important limitations
This is an independent prototype, **not the official KakaoTalk service**. It does not connect to Kakao accounts, Kakao servers, or real contacts. Messages currently stay in the current browser's local storage; there is no cross-device or multi-user delivery yet.

## Next production steps
1. Add authentication and user profiles.
2. Add a realtime backend (for example, Supabase Auth + Postgres + Realtime) with row-level security.
3. Add private object storage for image/file attachments.
4. Add push notifications and abuse reporting/blocking.
5. Deploy the static frontend and configure DNS for the chosen host.

Do not put API secrets, service-role keys, passwords, or verification codes in this repository. The repository is currently public, so keep it free of secrets.
