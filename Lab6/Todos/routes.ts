import TodosDao from "./dao";

export default function TodosRoutes(app) {
  const dao = TodosDao();

  const findAllTodos = async (req, res) => {
    const { completed } = req.query;
    if (completed === "true") {
      res.json(await dao.findCompletedTodos());
      return;
    }
    res.json(await dao.findAllTodos());
  };

  const createTodo = async (req, res) => {
    const todo = await dao.createTodo(req.body);
    res.json(todo);
  };

  const updateTodo = async (req, res) => {
    const { todoId } = req.params;
    await dao.updateTodo(todoId, req.body);
    res.sendStatus(200);
  };

  const deleteTodo = async (req, res) => {
    const { todoId } = req.params;
    await dao.deleteTodo(todoId);
    res.sendStatus(200);
  };

  app.get("/lab6/todos", findAllTodos);
  app.post("/lab6/todos", createTodo);
  app.put("/lab6/todos/:todoId", updateTodo);
  app.delete("/lab6/todos/:todoId", deleteTodo);
}