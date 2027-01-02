# syntax=docker/dockerfile:1
# The Alpine runtime crashed with SIGSEGV during calendar syncs in production.
FROM node:22-bookworm-slim AS base
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates openssl sqlite3 \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app

FROM base AS build
COPY package.json package-lock.json prisma.config.ts ./
COPY prisma ./prisma
RUN npm ci --no-audit --no-fund
COPY src ./src
COPY public ./public
COPY content ./content
COPY next.config.ts postcss.config.mjs tsconfig.json sentry.edge.config.ts sentry.server.config.ts ./
ARG GIT_COMMIT_SHA
ARG NEXT_PUBLIC_SENTRY_DSN
ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID
ARG NEXT_PUBLIC_LEGACY_PASSPORT_OCR_ENABLED=true
ENV NEXT_TELEMETRY_DISABLED=1 \
    GIT_COMMIT_SHA=${GIT_COMMIT_SHA} \
    NEXT_PUBLIC_GIT_COMMIT_SHA=${GIT_COMMIT_SHA} \
    NEXT_PUBLIC_SENTRY_DSN=${NEXT_PUBLIC_SENTRY_DSN} \
    NEXT_PUBLIC_GOOGLE_CLIENT_ID=${NEXT_PUBLIC_GOOGLE_CLIENT_ID} \
    NEXT_PUBLIC_LEGACY_PASSPORT_OCR_ENABLED=${NEXT_PUBLIC_LEGACY_PASSPORT_OCR_ENABLED}
# The upload token is a BuildKit secret, never a build argument or image ENV.
RUN --mount=type=secret,id=sentry_auth_token \
    SENTRY_AUTH_TOKEN="$(cat /run/secrets/sentry_auth_token 2>/dev/null || true)" \
    DATABASE_URL=file:/tmp/build.db JWT_SECRET=ci-only-build CRON_SECRET=ci-only-build \
    RENTTOOLS_STANDALONE=1 npm run build \
    && rm -rf .next/cache

# The migration command runs outside Next's traced request handlers.
# Keep its dependency tree from the same locked install, without build tools.
FROM build AS migrations
WORKDIR /migration
RUN cp /app/package-lock.json . && node -e 'const pkg = require("/app/package.json"); \
    const lock = require("./package-lock.json"); \
    const dependencies = Object.fromEntries(["@prisma/client", "@prisma/adapter-libsql", "dotenv", "tsx"].map(name => [name, lock.packages["node_modules/" + name].version])); \
    require("fs").writeFileSync("package.json", JSON.stringify({dependencies, overrides: pkg.overrides}))' \
    && npm ci --offline --ignore-scripts --legacy-peer-deps --no-audit --no-fund

# Only SQLite is used by the app and the migration runner. Drop the
# other databases' WebAssembly compilers from both dependency trees.
RUN for dir in /migration/node_modules /app/.next/standalone/node_modules; do \
      # Debian uses the glibc variants of these native packages.
      rm -rf "$dir"/@img/sharp-linuxmusl-* "$dir"/@img/sharp-libvips-linuxmusl-* "$dir"/@libsql/linux-*-musl; \
      for db in cockroachdb mysql postgresql sqlserver; do \
        rm -f "$dir"/@prisma/client/runtime/query_compiler_*."$db".wasm-base64.*; \
      done; \
    done

FROM base AS runtime
ARG GIT_COMMIT_SHA
LABEL org.opencontainers.image.source="https://github.com/Gribadan/RentTools.io" \
      org.opencontainers.image.revision="${GIT_COMMIT_SHA}"
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 \
    GIT_COMMIT_SHA=${GIT_COMMIT_SHA}
COPY --from=migrations --chown=node:node /migration/node_modules ./node_modules
COPY --from=migrations --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/content ./content
COPY --from=build --chown=node:node /app/prisma ./prisma
COPY --from=build --chown=node:node /app/src/generated ./src/generated
COPY --from=build --chown=node:node /app/package-lock.json /app/prisma.config.ts /app/next.config.ts /app/tsconfig.json ./
# Let the standalone server listen on all container interfaces.
RUN npm pkg set 'scripts.start=env -u HOSTNAME node server.js'
USER node
EXPOSE 3000
CMD ["npm", "run", "start"]
