FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

RUN addgroup -S app && adduser -S -G app app

COPY . .

RUN npx prisma generate

RUN npm run build 

USER app

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:3000 || exit 1
CMD ["npm", "start"]