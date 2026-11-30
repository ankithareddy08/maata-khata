# Build the app
FROM node:22-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Run it with production dependencies only
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/.next ./.next
EXPOSE 3000
# Listen on all interfaces so the port mapped in docker-compose.yml reaches the app.
CMD ["npx", "next", "start", "--hostname", "0.0.0.0", "--port", "3000"]
