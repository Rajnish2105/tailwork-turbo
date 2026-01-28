import { defineConfig } from 'prisma/config';

export default defineConfig({
  datasource: {
    // This replaces `url = env("DATABASE_URL")`
    url: process.env.DATABASE_URL!,
  },
});
