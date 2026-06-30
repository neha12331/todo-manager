
import { useContext, useState } from "react";
import TodoContext from "../context/TodoContext";

export default function TodoInput() {
  const { addTodo } = useContext(TodoContext);
  const [text, setText] = useState("");

  const handleClick = () => {
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="button" onClick={handleClick}>
        add task
      </button>
    </div>
  );
}