import "dotenv/config";
import { defineConfig } from "prisma/config";
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error("DATABASE_URL must be defined in .env");
}
export default defineConfig({
    schema: "./src/prisma/schema.prisma",
    migrations: {
        path: "./src/prisma/migrations",
    },
    datasource: {
        url: databaseUrl,
    },
});
//# sourceMappingURL=prisma.config.js.map