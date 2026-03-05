import Todo from "./Todo";
import style from "./TodoList.module.css";

function TodoList({ todos, deletTodo, toggleTodo }) {
  return (
    <div className={style.todoListContainer}>
      {!todos.length && <h2>Todo list is empty</h2>}
      {todos.map((todo) => (
        <Todo toggleTodo={toggleTodo} deletTodo={deletTodo} todo={todo} key={todo.id}></Todo>
      ))}
    </div>
  );
}

export default TodoList;
