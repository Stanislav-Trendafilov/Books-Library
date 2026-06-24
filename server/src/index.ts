import "@dotenvx/dotenvx/config";
import express, { json } from "express";
import { booksRouter } from "./routes/books.js";
import { userRouter as usersRouter } from "./routes/users.js";
import { router as sessionRouter } from "./routes/session.js";
import cookieParser from "cookie-parser";
import { errorHandler } from "./error-handler.js";
import cors from "cors";
import { config } from "./configuration.js";
import { commentsRouter } from "./routes/comments.js";
import { genresRouter } from "./routes/genres.js";

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

//it is a must to use express.json()
app.use(json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Hello from my first express project!");
});

app.use("/books", booksRouter);

app.use("/users", usersRouter);

app.use("/sessions", sessionRouter);

app.use("/comments", commentsRouter);

app.use("/genres", genresRouter);

app.use(errorHandler);

app.listen(config.PORT, () => {
  console.log(`Server is running on port ${config.PORT}`);
});
