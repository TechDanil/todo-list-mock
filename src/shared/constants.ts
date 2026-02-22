export const constants = {
  storage: {
    key: "todo-list-tasks_v1",
    legacyKey: "todo-list-tasks",
  },
  todos: {
    actionTypes: [
      "todos/addTodo",
      "todos/toggleTodo",
      "todos/removeTodo",
      "todos/updateTodo",
      "todos/reorderTodos",
      "todos/setTodos",
    ] as const,
    debounceMs: 150,
    id: {
      radix: 36,
      randomSliceStart: 2,
      randomLength: 9,
    },
  },
} as const;
