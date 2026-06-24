import bcrypt from "bcrypt";
import {prisma} from "../db.js"

async function main() {
  const saltRounds = 8;
  const defaultPassword = "AsteaPassword2026";
  const hashedPassword = await bcrypt.hash(defaultPassword, saltRounds);

  const result = await prisma.user.updateMany({
    where: {
      password: null!,
    },
    data: {
      password: hashedPassword,
    },
  });

  console.log(`Successfully updated ${result.count} users.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
