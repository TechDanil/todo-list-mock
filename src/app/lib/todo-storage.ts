import type { Todo } from "@/entities/todo";
import { constants } from "@/shared/constants";
import type { TodoStorage } from "../types";

const { key: KEY, legacyKey: LEGACY_KEY } = constants.storage;

const safeGetItem = (key: string): string | null => {
  if (typeof window?.localStorage === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const safeSetItem = (key: string, value: string): void => {
  if (typeof window?.localStorage === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch (e) {
    if (import.meta.env.DEV) console.warn("[todo-storage] save failed", e);
  }
};

const isTodo = (value: unknown): value is Todo =>
  typeof value === "object" &&
  value !== null &&
  "id" in value &&
  "text" in value &&
  "completed" in value &&
  "order" in value &&
  typeof (value as Todo).id === "string" &&
  typeof (value as Todo).text === "string" &&
  typeof (value as Todo).completed === "boolean" &&
  typeof (value as Todo).order === "number";

const parse = (raw: string | null): Todo[] => {
  if (!raw?.trim()) return [];
  try {
    const data = JSON.parse(raw) as unknown;
    return Array.isArray(data) ? data.filter(isTodo) : [];
  } catch (e) {
    if (import.meta.env.DEV) console.warn("[todo-storage] load failed", e);
    return [];
  }
};

export const createTodoStorage = (): TodoStorage => {
  const legacy = safeGetItem(LEGACY_KEY);
  if (legacy) {
    const todos = parse(legacy);
    if (todos.length > 0) {
      safeSetItem(KEY, JSON.stringify(todos));
      try {
        window.localStorage.removeItem(LEGACY_KEY);
      } catch {
        /* ignore */
      }
    }
  }

  return {
    load: () => parse(safeGetItem(KEY)),
    save: (data) => safeSetItem(KEY, JSON.stringify(data)),
  };
};
