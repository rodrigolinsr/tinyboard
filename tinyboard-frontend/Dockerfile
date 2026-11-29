FROM node:26-alpine

WORKDIR /app

# Node 25+ no longer bundles Corepack; it reads the pnpm version from packageManager.
RUN npm install -g corepack && corepack enable

COPY package.json pnpm-lock.yaml ./

RUN pnpm install

COPY . .

EXPOSE 3000

CMD ["pnpm", "dev"]
