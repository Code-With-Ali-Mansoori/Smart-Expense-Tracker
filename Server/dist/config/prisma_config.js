import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });
prisma.$connect()
    .then(() => console.log('Prisma ORM Connected with DB & Ready to Query ✅'))
    .catch(() => console.log('❌ Error in Prisma ORM Connection with DB'));
// Keep Prisma error logging; remove verbose query logging for production
prisma.$on('error', (e) => {
    console.error('PRISMA ERROR:', e);
});
export { prisma };
//# sourceMappingURL=prisma_config.js.map