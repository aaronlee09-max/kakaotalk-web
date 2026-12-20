# Browser Remote Desktop Gateway

This stack runs Apache Guacamole as an HTML5 browser gateway. It is intended to connect an iPad/Safari browser to a separate Windows PC/VM running the official KakaoTalk desktop application.

## Components

- Apache Guacamole 1.6.0 web client
- guacd 1.6.0 RDP proxy
- PostgreSQL 16 for Guacamole users and connection definitions
- A separate Windows Pro/Enterprise/Server VM with Remote Desktop enabled
- Cloudflare Tunnel + Cloudflare Access in front of the gateway (configured after the stack is running)

Guacamole is browser-based and supports RDP and touch input. See the [official overview](https://guacamole.apache.org/doc/gug/introduction.html) and [Docker guide](https://guacamole.apache.org/doc/gug/guacamole-docker.html).

## 1. Prepare a Linux gateway host

Use a small Linux VM with Docker Engine and the Docker Compose plugin. Keep the Windows VM on a private network reachable from this Linux host (for example, a private VPC or a WireGuard/Tailscale network).

**Do not expose TCP 3389 or 4822 to the public internet.** The RDP connection should only be reachable over the private network. Guacamole's guacd proxy is not an authentication boundary and must remain isolated.

## 2. Start PostgreSQL and guacd

Copy this directory to the Linux gateway host:

```sh
cp .env.example .env
# Edit .env and replace POSTGRES_PASSWORD with a long random secret.
docker compose up -d postgres guacd
```

## 3. Initialize the Guacamole database (first install only)

The official Guacamole image includes the matching PostgreSQL schema generator:

```sh
docker compose run --rm --no-deps guacamole /opt/guacamole/bin/initdb.sh --postgresql > initdb.sql
docker compose exec -T postgres sh -lc 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < initdb.sql
rm initdb.sql
docker compose up -d guacamole
```

The schema is only initialized automatically by PostgreSQL on its first data-volume creation if mounted as init scripts; this documented one-time command avoids silently assuming that the database is already initialized. Back up the PostgreSQL volume before upgrades.

## 4. Put the gateway behind Cloudflare Access

The Guacamole web service binds to `127.0.0.1:8080` only. Configure a Cloudflare Tunnel on this Linux host with the private service URL `http://localhost:8080`, then create an Access application for the hostname you choose (planned: `kakao.webtronics.run.place`). Require your identity and MFA. Do not create a public bypass policy.

The domain is currently managed at DNS Exit, so add only the exact CNAME target Cloudflare provides for the tunnel in DNS Exit. Do not change nameservers or guess the target.

Guacamole uses WebSockets for responsive remote desktop streaming; ensure the tunnel/proxy preserves WebSocket upgrades.

## 5. Configure the Windows PC

Use Windows Pro, Enterprise, or Windows Server (Windows Home cannot act as a standard incoming RDP host). Enable Remote Desktop and Network Level Authentication. Restrict the Windows firewall's Remote Desktop inbound rule to the private IP/CIDR of the gateway or VPN network. Do not port-forward 3389 on a router or public cloud firewall.

In Guacamole, sign in with the initial database administrator after the schema is initialized. Create a dedicated user, then add an RDP connection:
- Hostname: the Windows VM's private/VPN IP
- Port: 3389
- Security: NLA (if offered)
- Username/password: a dedicated Windows account, not your Microsoft/KakaoTalk credentials

Use a strong unique Guacamole password and enable MFA (e.g. the official TOTP extension) before exposing the service.

## 6. KakaoTalk

Install the official KakaoTalk for Windows app inside the Windows VM and sign in there directly. The portal does not ask for or store KakaoTalk passwords or verification codes.

## iPad usage

Open the protected hostname in Safari. Add it to the Home Screen if desired. Guacamole provides browser-based keyboard, pointer, and touch interaction; a hardware keyboard is optional.

## Current limitations

This repository contains deployment configuration, not a provisioned VM. No cloud VM, DNS record, Cloudflare Tunnel, Access policy, or KakaoTalk installation has been created by committing these files. Those require the user's cloud-provider account, host credentials, and exact tunnel target. Never commit `.env`, RDP passwords, tunnel tokens, or private keys.
