const express = require("express");
const todosRouter = express.Router();
const authCheck = require("./../middleware/auth");
const Todo = require("./../models/todo");

todosRouter.post("/", authCheck, async (req, res) => {
  const userId = req.user.id;
  const title = req.body.title;
  const description = req.body.description;

  if (!title) {
    return res.json({ success: false, message: "title is required" });
  }

  const todo = {
    userId,
    title,
    description,
  };

  const todoDoc = new Todo(todo);
  await todoDoc.save();

  return res.json({ success: true });
});

todosRouter.get("/list", authCheck, async (req, res) => {
  const userId = req.user.id;
  const todosList = await Todo.find({ userId });

  return res.json({ success: true, todosList });
});

todosRouter.delete("/remove", authCheck, async (req, res) => {
  try {
    const userId = req.user.id;
    const todoId = req.body.todoId;

    const todo = await Todo.findOne({ _id: todoId, userId });
    if (todo) {
      await Todo.deleteOne({ _id: todoId, userId });
      return res.json({ success: true });
    }
    return res.status(400).json({ success: false, message: "Todo not found" });
  } catch (err) {
    return res.status(400).json({ success: false, message: "Todo not found" });
  }
});

module.exports = todosRouter;
