# Build context: repository root (see docker-compose.yml)

# Stage 1: front build
FROM node:20-alpine AS front
WORKDIR /app
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ .
RUN npm run build

FROM nginx:stable-alpine

RUN apk add --no-cache openssl

COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf
COPY nginx/generate-cert.sh /docker-entrypoint.d/10-generate-cert.sh
RUN chmod +x /docker-entrypoint.d/10-generate-cert.sh

COPY --from=front /app/dist /usr/share/nginx/html

EXPOSE 80 443
