require("dotenv").config();
const express = require("express");
const authRouter = require("./routes/auth");
const todosRouter = require("./routes/todos");

const { connectDatabase } = require("./db");

const server = express();

server.use(express.json());

server.get("/", (req, res) => {
  res.write("<p>Welcome to my Auth App. <p>");
  return res.end();
});

server.use("/auth", authRouter);
server.use("/todos", todosRouter);

server.listen("4000", async () => {
  console.log("Started Sever");
  await connectDatabase();
  console.log("db connected");
});
