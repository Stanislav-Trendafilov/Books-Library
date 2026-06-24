import type { Prisma } from "../../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";

type TransactionClient = Prisma.TransactionClient;

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env["DATABASE_URL"] }),
});
/**
 * Ensures that the callback runs in a transaction (one could be passed from outside).
 *
 * @param tx   - optional external transaction client
 * @param callback - function to run inside the transaction
 * @returns the result of the callback
 */
export async function ensureTransaction<T, TX>(
  tx: TransactionClient | undefined | null,
  callback: (tx: TransactionClient) => Promise<T>,
): Promise<T> {
  // If tx already exists, just run the callback with it
  if (tx) {
    return callback(tx);
  }

  // Otherwise, use the client to start a new transaction
  return prisma.$transaction((newTx) => callback(newTx));
}
