import model from "./model";

export default function TodosDao() {
  const findAllTodos = () => model.find();
  const findCompletedTodos = () => model.find({ completed: true });
  const findTodoById = (todoId) => model.findById(todoId);
  const createTodo = (todo) => model.create(todo);
  const updateTodo = (todoId, todo) =>
    model.updateOne({ _id: todoId }, { $set: todo });
  const deleteTodo = (todoId) => model.findByIdAndDelete(todoId);
  return {
    findAllTodos,
    findCompletedTodos,
    findTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
  };
}