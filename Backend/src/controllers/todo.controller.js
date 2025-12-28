import Todo from "../models/Todo.model.js";

export const getTodos = async (req, res) => {
  const todos = await Todo.find({ userId: req.user });
  res.json(todos);
};

export const addTodo = async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
    userId: req.user
  });
  res.status(201).json(todo);
};

export const toggleTodo = async (req, res) => {
  const todo = await Todo.findOne({
    _id: req.params.id,
    userId: req.user
  });

  todo.completed = !todo.completed;
  await todo.save();

  res.json(todo);
};

export const deleteTodo = async (req, res) => {
  await Todo.findOneAndDelete({
    _id: req.params.id,
    userId: req.user
  });
  res.json({ message: "Todo deleted" });
};
