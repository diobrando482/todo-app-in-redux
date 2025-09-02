import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todoSlice";

// наш главный store приложения
export const store = configureStore({
  reducer: {
    todos: todoReducer, // подключаем todos reducer
  },
});
