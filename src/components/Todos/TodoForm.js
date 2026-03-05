import { useState } from "react";
import styles from "./TodoForm.module.css";
import Button from "../UI/Buttons";

function TodoForm({ addTodo }) {
  const [text, setText] = useState("");

  function onSubmitHandler(event) {
    event.preventDefault();
    addTodo(text);
    setText("");
  }

  return (
    <div className={styles.todoFormContainer}>
      <form onSubmit={onSubmitHandler}>
      <input
        onChange={(e) => setText(e.target.value)}
        value={text}
        placeholder="Enter new todo"
      />
      {/* <button type="submit">Submit</button> */}
      <Button type="submit" title="Submit">Submit</Button>
    </form>

    </div>
    
  );
}

export default TodoForm;
