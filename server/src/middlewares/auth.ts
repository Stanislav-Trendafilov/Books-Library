import type { RequestHandler } from "express";
import { AUTH_COOKIE_NAME } from "../routes/session.js";
import { MyError } from "../orm_tasks/error-handler.js";
import jsonwebtoken, { type JwtPayload } from "jsonwebtoken";
import { prisma } from "../db.js";
import { config } from "../configuration.js";

export const auth: RequestHandler = async (req, res, next) => {
  const jwt = req.cookies[AUTH_COOKIE_NAME] as string | undefined;

  if (!jwt) {
    throw new MyError("invalid-credentials");
  }

  try {
    const verified = jsonwebtoken.verify(jwt, config.JWT_SECRET) as JwtPayload;
    res.locals.user = await prisma.user.findFirstOrThrow({
      where: { id: verified.id },
    });
    next();
  } catch {
    throw new MyError("invalid-credentials");
  }
};
