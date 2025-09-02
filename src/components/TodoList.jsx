import { useSelector, useDispatch } from "react-redux";
import { toggleTodo, removeTodo } from "../features/todoSlice";

export default function TodoList() {
  const { list, filter } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const filtered = list.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="w-full max-w-md">
      {filtered.map((todo) => (
        <div
          key={todo.id}
          className="flex justify-between items-center bg-white p-3 mb-2 rounded shadow"
        >
          <div>
            <p
              onClick={() => dispatch(toggleTodo(todo.id))}
              className={`cursor-pointer ${
                todo.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {todo.text} <span className="text-sm text-blue-500">({todo.category})</span>
            </p>
          </div>
          <button
            onClick={() => dispatch(removeTodo(todo.id))}
            className="text-red-500 hover:text-red-700"
          >
            ❌
          </button>
        </div>
      ))}
    </div>
  );
}
