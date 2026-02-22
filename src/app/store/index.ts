import { configureStore } from "@reduxjs/toolkit";
import { todosReducer } from "@/entities/todo";
import { createLocalStorageMiddleware } from "./local-storage-middleware";
import { createTodoStorage } from "../lib/todo-storage";

const todoStorage = createTodoStorage();
const persistedItems = todoStorage.load();

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
  preloadedState: {
    todos: {
      items: persistedItems,
      filter: "all" as const,
    },
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(createLocalStorageMiddleware(todoStorage)),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
