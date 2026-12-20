# KakaoTalk Web Portal

A responsive private portal for accessing a real KakaoTalk session running on a dedicated CloudHandset physical Android phone.

## Current status

- Responsive landing page: implemented.
- Worker session-status endpoint: placeholder only.
- CloudHandset embedded session: **not yet integrated**.
- DNS: not configured.
- Deployment: not performed.

## Architecture

- Browser: `public/index.html`
- Cloudflare Worker: `worker/session.js`
- Target hostname: `kakao.webtronics.run.place`
- DNS provider: DNS Exit
- Android provider: CloudHandset
- Source: GitHub

CloudHandset publicly documents a browser console and an enterprise offering for API ordering and embedded device sessions. The enterprise page describes REST API, embedded sessions, and MCP, but the exact API specification, authentication contract, SDK, and customer credentials must be obtained from CloudHandset before implementing a production adapter.

## Required next steps

1. Contact CloudHandset for enterprise API/embedded-session documentation and credentials.
2. Obtain an active phone lease and verify KakaoTalk installation and login directly on the device.
3. Implement a server-side adapter using the official API contract. Keep API secrets in Cloudflare Worker secrets; never put them in browser JavaScript.
4. Add Cloudflare Access or another strong authentication layer before exposing the portal.
5. Deploy the Worker and static assets.
6. Add the DNS Exit record for `kakao.webtronics.run.place` using the exact hostname/target supplied by the deployed hosting setup.

## Security

- Do not collect KakaoTalk passwords or SMS verification codes in this portal.
- Do not expose CloudHandset API tokens to the browser.
- Use short-lived session URLs/tokens if supported by the official API.
- Keep the portal private and enable access logging and revocation.
