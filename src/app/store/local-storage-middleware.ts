import type { Middleware } from "@reduxjs/toolkit";
import type { Todo } from "@/entities/todo";
import type { TodoStorage } from "../types";
import { constants } from "@/shared/constants";

const { actionTypes: TODOS_ACTION_TYPES, debounceMs: DEBOUNCE_MS } =
  constants.todos;

const isTodosAction = (action: unknown): boolean =>
  typeof action === "object" &&
  action !== null &&
  "type" in action &&
  (TODOS_ACTION_TYPES as readonly string[]).includes(
    (action as { type: string }).type,
  );

export const createLocalStorageMiddleware = (
  storage: TodoStorage,
  options?: { debounceMs?: number },
): Middleware => {
  const debounceMs = options?.debounceMs ?? DEBOUNCE_MS;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return (store) => (next) => (action: unknown) => {
    const result = next(action);
    if (!isTodosAction(action)) return result;

    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      timeoutId = null;
      const state = store.getState() as { todos: { items: Todo[] } };
      storage.save(state.todos.items);
    }, debounceMs);

    return result;
  };
};
