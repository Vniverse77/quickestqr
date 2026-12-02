FROM node:22-alpine

WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund

COPY index.html admin.html styles.css admin.css app.js admin.js ./
COPY assets ./assets
COPY data ./data
COPY server ./server

RUN chown -R node:node /app
USER node

EXPOSE 8795
CMD ["node", "server/server.js"]
