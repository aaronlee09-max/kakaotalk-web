# KakaoTalk Remote Desktop Portal

A private browser portal for accessing the **official KakaoTalk Windows desktop app** running on a dedicated cloud Windows PC/VM.

## Target

- Browser: iPad Safari
- Portal hostname: `kakao.webtronics.run.place`
- Remote desktop gateway: Apache Guacamole (HTML5 / RDP)
- Windows host: Windows Pro, Enterprise, or Windows Server
- DNS provider: DNS Exit
- Edge security: Cloudflare Tunnel + Cloudflare Access
- Source: this GitHub repository

## Remote desktop deployment files

See [remote-desktop/README.md](remote-desktop/README.md) for the Docker Compose stack, database initialization, Windows RDP hardening, Cloudflare Access, and deployment steps.

## Security requirements

- Keep the Windows RDP service private; never expose TCP 3389 publicly.
- Do not expose guacd (TCP 4822) publicly.
- Put the browser gateway behind Cloudflare Access with MFA.
- Keep database passwords, tunnel tokens, Windows credentials, and private keys out of Git.
- The portal must never collect KakaoTalk passwords or verification codes.

## Actual deployment status

The deployment scaffold has been committed, but no Windows VM, Linux gateway VM, Cloudflare Tunnel, Access policy, DNS record, or KakaoTalk installation has been provisioned yet. These require a selected cloud host and authorized account access.
