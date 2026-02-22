import type { Todo } from "@/entities/todo";

export type TodoStorage = {
  load(): Todo[];
  save(data: Todo[]): void;
};
