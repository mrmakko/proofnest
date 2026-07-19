# syntax=docker/dockerfile:1

FROM node:24-bookworm-slim AS base
WORKDIR /app

# Prisma's native engine requires OpenSSL at runtime. Keep the package-manager
# metadata out of the image after installation.
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl \
  && rm -rf /var/lib/apt/lists/*

FROM base AS dependencies
COPY package.json package-lock.json ./
COPY prisma/schema.prisma ./prisma/schema.prisma
# Generate the Prisma client explicitly after installing production dependencies.
# A placeholder is sufficient because this step does not connect to the database.
RUN npm ci --omit=dev --ignore-scripts
ENV DATABASE_URL="postgresql://proofnest:proofnest@localhost:5432/proofnest?schema=public"
RUN npx prisma generate

FROM base AS builder
COPY package.json package-lock.json ./
COPY prisma/schema.prisma ./prisma/schema.prisma
RUN npm ci
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
ENV DATABASE_URL="postgresql://proofnest:proofnest@localhost:5432/proofnest?schema=public"
# NEXT_PUBLIC_* values are inlined into the client bundle at build time, so they
# must arrive as build args (dokku docker-options build), not runtime config.
ARG NEXT_PUBLIC_PAYMENTS_ENABLED=""
ENV NEXT_PUBLIC_PAYMENTS_ENABLED=$NEXT_PUBLIC_PAYMENTS_ENABLED
# Auth.js validates its configuration while Next compiles route modules. This
# is a non-secret build-only placeholder; Dokku supplies the real value at run time.
RUN export AUTH_SECRET="build-only-placeholder-not-used-at-runtime" \
  && npx prisma generate \
  && npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nextjs

# The standalone server contains the traced Next.js runtime. Copy only Prisma's
# CLI, generated client, and engines to support the Dokku release migration.
COPY --from=dependencies --chown=nextjs:nodejs /app/node_modules/prisma ./node_modules/prisma
COPY --from=dependencies --chown=nextjs:nodejs /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=dependencies --chown=nextjs:nodejs /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --chown=nextjs:nodejs package.json package-lock.json ./
COPY --chown=nextjs:nodejs prisma ./prisma

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
