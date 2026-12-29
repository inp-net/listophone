# ==================== #
#        BUILDER      #
# ==================== #
FROM node:26-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build


# ==================== #
#      LISTOPHONE      #
# ==================== #
FROM node:26-alpine AS listophone

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/build ./

EXPOSE 3000
CMD ["node", "./index.js"]