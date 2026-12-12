# Production multi-stage Dockerfile for Next.js 16 + Payload CMS 3 + Bun 1.1.36.
# Compatible with Coolify, Dokploy, and standalone Docker Compose on a VPS.

FROM oven/bun:1.1.36-alpine AS bun-bin

FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

# 1. Install dependencies using the committed bun.lockb lockfile.
FROM base AS deps
COPY --from=bun-bin /usr/local/bin/bun /usr/local/bin/bun
COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile

# 2. Build the standalone Next.js + Payload bundle.
FROM base AS builder
COPY --from=bun-bin /usr/local/bin/bun /usr/local/bin/bun
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
# Placeholder values allow Payload's buildConfig() to load during `next build`
# without requiring a live Postgres instance or production secrets at build time.
ARG NEXT_PUBLIC_SITE_URL=https://www.rz-codes.com
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV PAYLOAD_SECRET=build-time-placeholder-secret
ENV DATABASE_URI=postgres://build:build@127.0.0.1:5432/build

RUN NODE_OPTIONS="--no-deprecation --max-old-space-size=4096" bun run build

# 3. Lean production runtime image.
FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs \
  && mkdir -p /app/.next /app/media \
  && chown -R nextjs:nodejs /app/.next /app/media

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=25s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then((r) => process.exit(r.ok || r.status === 401 ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
