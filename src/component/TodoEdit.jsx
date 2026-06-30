import React,{ useContext,useState } from 'react'
import TodoContext from '../context/TodoContext';


export default function TodoEdit(){
    const {editTodo} = useContext(TodoContext);
    const [newText, setNewText] = useState(todo.text);
    // const editTodo = (id, newText) => {
    //  setTodos((prev)=>
    //  prev.map((todo)=>
    //      todo.id===id ? {...todo, text: newText}:todo
    //   )
    //  )
    //  };
    const handleSave = () => {
        editTodo(todo.id, newText);
         onClose?.(); // optional close handler
    };
  
    return(
<div>
            <input
                type="text"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
            />

            <button onClick={handleSave}>
                Save
            </button>
        </div>
    )
}