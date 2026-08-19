FROM node:20-alpine AS build
WORKDIR /app
COPY src/package.json ./
RUN npm install --omit=dev
COPY src/ ./

FROM node:20-alpine
WORKDIR /app
# OpenShift runs containers as a random non-root UID by default
RUN chown -R 1001:0 /app && chmod -R g=u /app
COPY --from=build /app /app
USER 1001
EXPOSE 8080
CMD ["node", "index.js"]
