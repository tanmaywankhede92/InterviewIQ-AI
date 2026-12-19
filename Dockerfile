# Stage 1: Frontend build
FROM node:22-alpine AS frontend-build

WORKDIR /app/frontend

COPY Frontend/package*.json ./

RUN npm ci

COPY Frontend/ .

RUN npm run build


# Stage 2: Backend production
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

COPY Backend/package*.json ./

RUN npm ci --omit=dev

COPY Backend/ .

COPY --from=frontend-build /app/frontend/dist ./public

EXPOSE 3000

CMD ["node", "server.js"]