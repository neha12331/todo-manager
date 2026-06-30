import React,{useState} from "react";
import TodoContext from "./TodoContext";

const TodoContextProvider = ({children})=>{const [todos,setTodos] = useState([]);
const addTodo = (text) => {
  setTodos(prev => [...prev, { id: Date.now(), text }]);
};

const deleteTodo = (id) => {
  setTodos(prev => prev.filter(todo => todo.id !== id));
};

const editTodo = (id, text) => {
  setTodos(prev =>
    prev.map(todo =>
      todo.id === id ? { ...todo, text } : todo
    )
  );
};

return(
    <TodoContext.Provider value={{todos,
      addTodo,
      deleteTodo,
      editTodo}}>
        {children}
    </TodoContext.Provider>
)}

export default TodoContextProvider;