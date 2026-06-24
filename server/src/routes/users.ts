import { Router } from "express";
import bcrypt from "bcrypt";
import { auth } from "../middlewares/auth.js";
import { prisma } from "../db.js";
import {
  UpdateUserSchema,
  ParamIdSchema,
  CreateUserSchema,
} from "../schemas/userSchemas.js";
import type { User } from "../../generated/prisma/client.js";
import { omit } from "lodash-es";

const router = Router();

export const userRouter = router;

export function transformUser(user: User) {
  return omit(user, "password","updatedAt");
}

// Get all the users from my database
router.get("/", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users.map(transformUser));
});

//Get user by given ids
router.get("/:id", async (req, res) => {
  const { id } = ParamIdSchema.parse(req.params);

  const user = await prisma.user.findUnique({
    where: { id },
  });

  //if there is no user with this id, "User not found" is shown
  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  res.json(transformUser(user));
});

//Delete user by given id
router.delete("/:id", auth, async (req, res) => {
  const { id } = ParamIdSchema.parse(req.params);

  const user = await prisma.user.findUnique({
    where: { id },
  });

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  //delete all comments related with this user
  //delete all books related with this user
  //in other to prevent from conflicts
  await prisma.comment.deleteMany({
    where: { userId: id },
  });
  await prisma.book.deleteMany({
    where: { userId: id },
  });

  //delete the user by its id given from the header
  await prisma.user.delete({
    where: { id },
  });

  res.sendStatus(204);
});

//Creation of user
router.post("/", async (req, res) => {
  //check if the name, pass and email are given from the body
  //validate the length of the name, pass and the email
  const { name, email, password } = CreateUserSchema.parse(req.body);

  //hash the input password
  const saltRounds = 8;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  //create the user using the parameters from the body
  const user = await prisma.user.create({
    data: {
      name,
      password: hashedPassword,
      email,
    },
  });

  res.status(201).json(transformUser(user));
});

//Update user
router.put("/:id", auth, async (req, res) => {
  const { id } = ParamIdSchema.parse(req.params);

  const user = await prisma.user.findUnique({
    where: { id },
  });

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  const { name, email } = UpdateUserSchema.parse(req.body);

  const updatedUser = await prisma.user.update({
    where: { id },
    data: {
      ...(name?.trim() && { name }),
      ...(email?.trim() && { email }),
    },
  });

  res.json(transformUser(updatedUser));
});
