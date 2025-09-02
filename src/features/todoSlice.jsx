import { createSlice } from "@reduxjs/toolkit";

// начальное состояние
const initialState = {
  list: [], // список задач
  filter: "all", // фильтр: all, active, completed
};

// слайс для задач
const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    // добавить задачу
    addTodo: (state, action) => {
      state.list.push({
        id: Date.now(),
        text: action.payload.text,
        category: action.payload.category,
        completed: false,
      });
    },
    // переключить выполнено/не выполнено
    toggleTodo: (state, action) => {
      const todo = state.list.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    // удалить задачу
    removeTodo: (state, action) => {
      state.list = state.list.filter((t) => t.id !== action.payload);
    },
    // сменить фильтр
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

// экспортируем actions
export const { addTodo, toggleTodo, removeTodo, setFilter } = todoSlice.actions;

// экспортируем reducer
export default todoSlice.reducer;
