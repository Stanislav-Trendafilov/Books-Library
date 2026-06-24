import {prisma} from "../db.js"

//Extract the information about all users in the DB
//Same as SELECT * FROM users;
//const usersInfo = await prisma.user.findMany();
//console.log(usersInfo);

//Extract information about one user
const userByEmail = await prisma.user.findUnique({
  where: { email: "sslav2005@gmail.com" },
});
console.log(userByEmail);

const userById = await prisma.user.findUnique({
  where: { id: 9 },
});
console.log(userById);

//Get first matching record
const user = await prisma.user.findFirst({
  where: { comments: { some: { text: { endsWith: "g" } } } },
  orderBy: { id: "desc" },
});
console.log(user);

//Filter records
const users = await prisma.user.findMany({
  where: { email: { endsWith: "gmail.com" } },
});
console.log(users);

const usersMultipleFilter = await prisma.user.findMany({
  where: {
    OR: [
      { name: { startsWith: "S" } },
      {
        AND: [{ email: { not: "" } }, { name: { endsWith: "a" } }],
      },
    ],
  },
});
console.log(usersMultipleFilter);

//Disconnecting prisma client is a must in order to terminate the program
prisma.$disconnect();
