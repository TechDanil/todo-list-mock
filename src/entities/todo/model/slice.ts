import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { constants } from "@/shared/constants";
import type {
  Todo,
  TodoFilter,
  CreateTodoPayload,
  UpdateTodoPayload,
  ReorderTodosPayload,
  TodosState,
} from "./types";

const {
  radix: ID_RADIX,
  randomSliceStart: RANDOM_ID_SLICE_START,
  randomLength: RANDOM_ID_LENGTH,
} = constants.todos.id;

const nextId = (): string =>
  `${Date.now()}-${Math.random()
    .toString(ID_RADIX)
    .slice(RANDOM_ID_SLICE_START, RANDOM_ID_SLICE_START + RANDOM_ID_LENGTH)}`;

const initialState: TodosState = {
  items: [],
  filter: "all",
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    setTodos(state, action: PayloadAction<Todo[]>) {
      state.items = action.payload;
    },

    addTodo(state, action: PayloadAction<CreateTodoPayload>) {
      const order =
        state.items.length > 0
          ? Math.max(...state.items.map((item) => item.order), -1) + 1
          : 0;
      state.items.push({
        id: nextId(),
        text: action.payload.text.trim(),
        completed: false,
        order,
      });
    },

    toggleTodo(state, action: PayloadAction<string>) {
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },

    removeTodo(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    updateTodo(state, action: PayloadAction<UpdateTodoPayload>) {
      const todo = state.items.find((item) => item.id === action.payload.id);
      if (!todo) return;
      if (action.payload.text !== undefined)
        todo.text = action.payload.text.trim();
      if (action.payload.completed !== undefined)
        todo.completed = action.payload.completed;
    },

    reorderTodos(state, action: PayloadAction<ReorderTodosPayload>) {
      const { fromIndex, toIndex } = action.payload;
      const items = [...state.items];
      const [removed] = items.splice(fromIndex, 1);
      items.splice(toIndex, 0, removed);
      items.forEach((item, index) => {
        item.order = index;
      });
      state.items = items;
    },

    setFilter(state, action: PayloadAction<TodoFilter>) {
      state.filter = action.payload;
    },
  },
});

export const {
  setTodos,
  addTodo,
  toggleTodo,
  removeTodo,
  updateTodo,
  reorderTodos,
  setFilter,
} = todosSlice.actions;

export default todosSlice.reducer;
