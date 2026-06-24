import type { ErrorRequestHandler } from "express";
import jwt from "jsonwebtoken";
const { JsonWebTokenError, NotBeforeError, TokenExpiredError } = jwt;
import { ZodError } from "zod";

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  console.log("Encountered error", err);

  //Add zod error validation
  //Actually I am not using zod in my routes files but
  //in next exercise I will try change my validations
  //being done with zod
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "Validation Error",
      fields: err.issues.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      })),
    });
  }

  // Add JWT errors
  //Here are covered all the JWT error types from the jsonwebtokenlibraly

  //Triggers when:
  //-> Token is experide
  //Has extra property: err.expiredAt
  if (err instanceof TokenExpiredError) {
    return res.status(401).json({
      error: "Authentication Error",
      message: "Your token has expired. Please login again",
      expiredAt: err.expiredAt, //additional info for the error
    });
  }

  //Triggers when:
  //- Token's not before claim is in the future
  //Has extra property: err.date

  if (err instanceof NotBeforeError) {
    return res.status(401).json({
      error: "Authentication Error",
      message: "Your token is not active yet",
      date: err.date, //additional info for the error
    });
  }

  //JsonWebTokenError (base class), put at the end because
  //NotBeforeError and TokenExpiredError are its subclasses
  //Triggers when:
  // -> Token is malformed / tampered
  // -> Invalid signiture
  // -> Wrong secret key used (common mistake)
  // -> Token is not a valid JWT format
  if (err instanceof JsonWebTokenError) {
    return res.status(401).json({
      error: "Authentication Error",
      message:
        "Your token is invalid(invalid signature | wrong secret key | invalid JWT format ), please try to login again.",
    });
  }

  //Unknown errors
  res.sendStatus(500).json({
    error: "Internal server error",
    message: "Something went wrong, please try again later",
  });
};
