import { useContext } from "react";
import TodoContext from "../context/TodoContext";

export default function TodoItem({ todo }) {
  const { deleteTodo, editTodo } = useContext(TodoContext);

  return (
    <div className="flex p-3 bg-slate-300 items-center justify-between mb-2">
      <span>{todo.text}</span>

      <div className="flex gap-2">
        <button
          onClick={() => {
            const newText = prompt("Edit todo:", todo.text);
            if (newText) editTodo(todo.id, newText);
          }}
        >
          Edit
        </button>

        <button onClick={() => deleteTodo(todo.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}