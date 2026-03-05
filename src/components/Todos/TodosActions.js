import { RiDeleteBin2Line, RiRefreshLine } from "react-icons/ri";
import Button from "../UI/Buttons";
import styles from "./TodosActions.module.css";

function TodosActions({
  resetTodos,
  deleteCompletedTodos,
  completedTodosExist,
}) {
  return (
    <div className={styles.todosActionsContainer}>
      <Button onClick={() => resetTodos()} title="Reset Todos">
        <RiRefreshLine />
      </Button>
      <Button
        disabled={!completedTodosExist}
        onClick={() => deleteCompletedTodos()}
        title="Clear completed Todos"
      >
        <RiDeleteBin2Line />
      </Button>
    </div>
  );
}
export default TodosActions;
