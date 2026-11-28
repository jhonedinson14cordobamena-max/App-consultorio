FROM node:22-alpine AS web
WORKDIR /app/web
COPY web/package*.json ./
RUN npm ci
COPY web/ ./
RUN npm run build

FROM node:22-alpine
WORKDIR /app
COPY server/package*.json server/
RUN npm --prefix server ci --omit=dev
COPY server/ server/
COPY --from=web /app/web/dist web/dist
ENV NODE_ENV=production DB_PATH=/data/consultorio.db PORT=3000
VOLUME /data
EXPOSE 3000
CMD ["npm", "--prefix", "server", "start"]
