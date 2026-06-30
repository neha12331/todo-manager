import TodoInput from './TodoInput';
import TodoList from './TodoList';

export default function TodoApp(){
return(
    <div className="max-w-xl mx-auto mt-10 p-6 bg-slate-400 rounded-md shadow">
        <h1 className="text-2xl font-bold text-center mb-6">
        Todo App
      </h1>
<TodoInput />

 <div className="mt-6">
    <TodoList />
 </div>
    </div>
);
}

