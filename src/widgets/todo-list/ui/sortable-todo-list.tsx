import {
  DndContext,
  closestCenter,
  useSensors,
  useSensor,
  PointerSensor,
  KeyboardSensor,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import type { Todo } from "@/entities/todo";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  selectTodosItems,
  selectTodosFilter,
  reorderTodos,
} from "@/entities/todo";
import { SortableTodoItem } from "./sortable-todo-item";

export const SortableTodoList = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => selectTodosItems(state.todos));
  const filter = useAppSelector((state) => selectTodosFilter(state.todos));
  const sorted = [...items].sort((a, b) => a.order - b.order);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const fromIndex = sorted.findIndex((todo) => todo.id === active.id);
    const toIndex = sorted.findIndex((todo) => todo.id === over.id);

    if (fromIndex === -1 || toIndex === -1) return;

    dispatch(reorderTodos({ fromIndex, toIndex }));
  };

  const isHidden = (todo: Todo) => {
    if (filter === "all") return false;
    if (filter === "active") return todo.completed;

    return !todo.completed;
  };

  const visibleCount = sorted.filter((todo) => !isHidden(todo)).length;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={sorted.map((todo) => todo.id)}
        strategy={verticalListSortingStrategy}
      >
        {sorted.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 py-12 px-6 text-center">
            <p className="text-muted-foreground font-medium">No tasks yet</p>
            <p className="mt-1 text-sm text-muted-foreground/80">
              Add one above to get started
            </p>
          </div>
        ) : visibleCount === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 py-12 px-6 text-center">
            <p className="text-muted-foreground font-medium">
              No tasks in this filter
            </p>
            <p className="mt-1 text-sm text-muted-foreground/80">
              Try another filter or add a new task
            </p>
          </div>
        ) : (
          <ul
            className="list-none m-0 p-0 flex flex-col gap-2"
            aria-label="Todo list"
          >
            {sorted.map((todo) => (
              <SortableTodoItem
                key={todo.id}
                todo={todo}
                isHidden={isHidden(todo)}
              />
            ))}
          </ul>
        )}
      </SortableContext>
    </DndContext>
  );
};
