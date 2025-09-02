import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todoSlice";
import '../app.css'

export default function TodoInput() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Учёба");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo({ text, category }));
      setText(""); // очищаем input
    }
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="border rounded p-2"
        type="text"
        placeholder="Введите задачу..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select
        className="border rounded p-2"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Учёба</option>
        <option>Работа</option>
        <option>Личное</option>
      </select>
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Добавить
      </button>
    </div>
  );
}
