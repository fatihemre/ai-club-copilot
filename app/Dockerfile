# AI Club Copilot — üretim imajı (arayüz + API tek konteynerde, port 8787)
# Derleme:  docker buildx build --platform linux/amd64 -t harbor.ihu.edu.tr/web/ai-club-copilot:<etiket> .
# Çalıştırma: docker run -p 8787:8787 -e ANTHROPIC_API_KEY=... <imaj>   (anahtar yoksa Demo Modu)

FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm run build:server

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

FROM node:22-alpine
ENV NODE_ENV=production PORT=8787 STATIC_DIR=/app/dist
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/dist-server ./dist-server
COPY package.json ./
USER node
EXPOSE 8787
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8787/api/health || exit 1
CMD ["node", "dist-server/index.mjs"]
