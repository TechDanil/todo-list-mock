import type { TodosState } from "./types";
import type { Todo, TodoFilter } from "./types";

export const selectTodosItems = (state: TodosState): Todo[] => state.items;

export const selectTodosFilter = (state: TodosState): TodoFilter =>
  state.filter;

export const selectFilteredTodos = (state: TodosState): Todo[] => {
  const items = state.items;
  const filter = state.filter;
  const sorted = [...items].sort(
    (sortedLeft, sortedRight) => sortedLeft.order - sortedRight.order,
  );

  switch (filter) {
    case "active":
      return sorted.filter((item) => !item.completed);
    case "completed":
      return sorted.filter((item) => item.completed);
    default:
      return sorted;
  }
};
