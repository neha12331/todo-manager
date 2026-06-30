import TodoContextProvider from './context/TodoContextProvider'
import TodoApp from './component/TodoApp'

function App() {
  return (
     <TodoContextProvider>
      <div className="flex flex-col min-h-screen justify-center items-center">
      <TodoApp />

      </div>
     </TodoContextProvider>
  )
}

export default App
