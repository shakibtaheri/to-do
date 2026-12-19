import TodoItem from "./TodoItem";

function TodoList({ todos, onDeleteTodo }) {
  return (
    <ul className="listContainer">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDeleteTodo={onDeleteTodo} />
      ))}
    </ul>
  );
}

export default TodoList;
