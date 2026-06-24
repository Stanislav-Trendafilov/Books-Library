import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientRustPanicError,
  PrismaClientUnknownRequestError,
  PrismaClientValidationError,
  type PrismaPromise,
} from "@prisma/client/runtime/client";

export class MyError extends Error {
  constructor(
    public readonly name:
      | "already-exists"
      | "not-found"
      | "constraint-failed"
      | "bad-input"
      | "relation-issue"
      | "restart-system"
      | "unknown"
      | "invalid-credentials",
  ) {
    super();
  }
}

/**
 * This function wraps a function that makes a Prisma query and
 * should throw an error of type MyError with the appropriate name
 */
// I've tried to catch the 5 main types of prisma client errors
async function prismaErrorHandler<T>(query: () => PrismaPromise<T>) {
  try {
    return await query();
  } catch (error) {
    //Check for valid known error codes from Prisma
    //if the query engine returns a known error related
    //to the request - for example, a unique constraint violation.
    if (error instanceof PrismaClientKnownRequestError) {
      //"Unique constraint failed on the {constraint}"
      if (error.code === "P2002") {
        throw new MyError("already-exists");
      }
      //"The required connected records were not found. {details}"
      else if (error.code === "P2018") {
        throw new MyError("not-found");
      }
      //"P2003" -> "Foreign key constraint failed on the field: {field_name}"
      //"P2004" -> "A constraint failed on the database: {database_error}"
      else if (error.code === "P2003" || error.code === "P2004") {
        throw new MyError("constraint-failed");
      }
      //"Input error. {details}"
      else if (error.code === "P2019") {
        throw new MyError("bad-input");
      }
      //"The change you are trying to make would violate the required relation
      //'{relation_name}' between the {model_a_name} and {model_b_name} models."
      else if (error.code === "P2014") {
        throw new MyError("relation-issue");
      }
    }

    //Prisma throws this exception if the query engine returns
    //an error related to a request that does not have an error code.
    if (error instanceof PrismaClientUnknownRequestError) {
      throw new MyError("unknown");
    }

    //Prisma Client throws this exception if the underlying engine
    //crashes and exits with a non-zero exit code. In this case,
    //Prisma Client or the whole Node process must be restarted.
    if (error instanceof PrismaClientRustPanicError) {
      throw new MyError("restart-system");
    }

    //Prisma Client throws this exception if something goes wrong
    //when the query engine is started and the connection to the
    //database is created.
    if (error instanceof PrismaClientInitializationError) {
      throw new MyError("relation-issue");
    }

    //Prisma Client throws a PrismaClientValidationError exception if validation fails
    if (error instanceof PrismaClientValidationError) {
      throw new MyError("bad-input");
    }

    //These are all types of prisma client errors
    //so there is no need of final throw new MyError("unknown")
    //because all of the error should be caught
    throw new MyError("unknown");
  }
}
