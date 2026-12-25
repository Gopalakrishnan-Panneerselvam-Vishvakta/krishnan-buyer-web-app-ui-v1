# Production image for Cloud Run (buyer-web-app-ui-mumbai)
# Static assets and _next/static chunks are served from CDN — not copied into this image.
FROM node:26-alpine AS base
RUN npm install --global pnpm@11.13.0

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

ARG BUYER_APP_ENV=cloud-dev
ARG NEXT_PUBLIC_BUYER_APP_ENV=cloud-dev
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_CDN_BASE_URL
ARG BUYER_API_BASE_URL
ARG LOG_LEVEL=info

ENV BUYER_APP_ENV=${BUYER_APP_ENV}
ENV NEXT_PUBLIC_BUYER_APP_ENV=${NEXT_PUBLIC_BUYER_APP_ENV}
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV NEXT_PUBLIC_CDN_BASE_URL=${NEXT_PUBLIC_CDN_BASE_URL}
ENV BUYER_API_BASE_URL=${BUYER_API_BASE_URL}
ENV LOG_LEVEL=${LOG_LEVEL}

RUN pnpm exec next build --webpack

FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=8080
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/.next/standalone ./
# public/assets and .next/static are on CDN (gs://vishvakta-frontend/public/*)

USER nextjs
EXPOSE 8080

CMD ["node", "server.js"]
