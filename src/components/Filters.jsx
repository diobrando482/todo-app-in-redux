import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../features/todoSlice";

export default function Filters() {
  const filter = useSelector((state) => state.todos.filter);
  const dispatch = useDispatch();

  return (
    <div className="flex gap-2 mb-4">
      {["all", "active", "completed"].map((f) => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={`px-4 py-2 rounded ${
            filter === f ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {f === "all" && "Все"}
          {f === "active" && "Активные"}
          {f === "completed" && "Выполненные"}
        </button>
      ))}
    </div>
  );
}
