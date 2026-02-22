export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  order: number;
};

export type TodoFilter = "all" | "active" | "completed";

export type CreateTodoPayload = {
  text: string;
};

export type UpdateTodoPayload = {
  id: string;
  text?: string;
  completed?: boolean;
};

export type ReorderTodosPayload = {
  fromIndex: number;
  toIndex: number;
};

export type TodosState = {
  items: Todo[];
  filter: TodoFilter;
};
