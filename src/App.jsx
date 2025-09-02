import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Filters from "./components/Filters";
import './app.css'

export default function App() {
  return (
    <div className="min-h-screen bg-blue-200 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">📌 Todo App</h1>
      <TodoInput />
      <Filters />
      <TodoList />
    </div>
  );
}
