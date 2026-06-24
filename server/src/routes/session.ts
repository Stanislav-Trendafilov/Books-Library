import "@dotenvx/dotenvx/config";
import { Router } from "express";
import bcrypt from "bcrypt";
import { MyError } from "../orm_tasks/error-handler.js";
import jwt from "jsonwebtoken";
import { prisma } from "../db.js";
import { config } from "../configuration.js";
import { LogUserSchema } from "../schemas/userSchemas.js";
import { transformUser } from "./users.js";

export const router = Router();

export const AUTH_COOKIE_NAME = "authToken";

router.post("/", async (req, res) => {
  console.log("Get session info");

  const { email, password } = LogUserSchema.parse(req.body);
  const user = await prisma.user.findFirstOrThrow({ where: { email } });
  //console.log(user);

  if (!(await bcrypt.compare(password, user.password))) {
    throw new MyError("invalid-credentials");
  }

  const secret = config.JWT_SECRET;

  const token = jwt.sign({ id: user.id }, secret);

  res.cookie(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "none",
    secure: true,
  });
  res.json(transformUser(user));
});

router.delete("/", (req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME);
  res.json({ ok: true });
});
