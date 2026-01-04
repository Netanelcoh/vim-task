FROM node:20-alpine AS builder

WORKDIR /app

RUN npm install -g pnpm@10.27.0

COPY package*.json pnpm-lock.yaml ./
COPY tsconfig*.json ./
COPY nest-cli.json ./

RUN pnpm install --frozen-lockfile

COPY src ./src

RUN pnpm build

FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache curl && npm install -g pnpm@10.27.0

COPY package*.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile --prod && pnpm store prune

COPY --from=builder /app/dist ./dist

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8080/health || exit 1

CMD ["node", "dist/main"]

