# Deploying rz-codes-next to a Hostinger VPS (Coolify / Dokploy)

## 1. DNS records
Point your domain(s) to your Hostinger VPS IPv4 address:

| Type | Name | Value |
|---|---|---|
| `A` | `@` | `<YOUR_VPS_IP>` |
| `A` | `www` | `<YOUR_VPS_IP>` |

Do this for `rzcodes.com` (and `rz-codes.com` if both domains should point to this deployment).

## 2. Required environment variables
Generate strong secrets locally before deploying:

```bash
openssl rand -hex 32  # PAYLOAD_SECRET
openssl rand -hex 24  # POSTGRES_PASSWORD
openssl rand -hex 32  # REVALIDATE_SECRET
```

Set these in Coolify / Dokploy (or in `.env.production` on the VPS):

```env
POSTGRES_USER=rzcodes
POSTGRES_PASSWORD=<generated-postgres-password>
POSTGRES_DB=rzcodes
PAYLOAD_SECRET=<generated-payload-secret>
NEXT_PUBLIC_SITE_URL=https://www.rz-codes.com
REVALIDATE_SECRET=<generated-revalidate-secret>
WPGRAPHQL_URL=
GA_TRACKING_ID=
SEED_ADMIN_EMAIL=admin@rz-codes.com
SEED_ADMIN_PASSWORD=<initial-admin-password>
```

> Payload runs all pending database migrations automatically on startup in production (`prodMigrations` in `src/payload.config.ts`).

## 3. Deploy via Coolify or Dokploy
1. Create a **Docker Compose** service linked to this GitHub repository.
2. Set the Compose file path to `docker-compose.prod.yml`.
3. Add the environment variables from Step 2.
4. Attach the domain(s) (`https://rzcodes.com,https://www.rzcodes.com` and/or `https://www.rz-codes.com`) to the `app` service on port **3000** (Coolify/Dokploy Traefik will provision Let's Encrypt HTTPS automatically).
5. Click **Deploy**.

## 4. Seed initial portfolio content (first deploy only)
After the first deploy starts Postgres and runs migrations, populate the initial apps, projects, designs, companies, and work experience once via SSH on the VPS (inside the deployment directory):

```bash
docker compose -f docker-compose.prod.yml --profile tools run --rm seed
```

After seeding, log in at `/admin` with `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` and change the password if desired.
