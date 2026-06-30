FROM node:24.12.0

WORKDIR /app

COPY . .

CMD ["node","server.js"]