import { RiTodoFill, RiDeleteBin2Line } from "react-icons/ri";
import { FiCheck } from "react-icons/fi";
import styles from "./Todo.module.css";

function Todo({ todo, deletTodo, toggleTodo }) {
  return (
    <div
      className={`${styles.todo} ${
        todo.isCompleted ? styles.completedTodo : ""
      }`}
    >
      <RiTodoFill className={styles.todoIcon} />
      <div className={styles.todoText}>{todo.text}</div>
      <RiDeleteBin2Line
        onClick={() => deletTodo(todo.id)}
        className={styles.deleteIcon}
      />
      <FiCheck
        onClick={() => toggleTodo(todo.id)}
        className={styles.checkIcon}
      />
    </div>
  );
}

export default Todo;
