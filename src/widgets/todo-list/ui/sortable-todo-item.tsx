import type { FC } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Todo } from "@/entities/todo";
import { TodoItem } from "@/entities/todo";
import { useAppDispatch } from "@/app/hooks";
import { toggleTodo, removeTodo, updateTodo } from "@/entities/todo";

type Props = {
  readonly todo: Todo;
  readonly isHidden: boolean;
};

export const SortableTodoItem: FC<Props> = (props) => {
  const { todo, isHidden } = props;
  const dispatch = useAppDispatch();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = transform
    ? { transform: CSS.Transform.toString(transform), transition }
    : undefined;

  const handleToggle = (id: string) => dispatch(toggleTodo(id));
  const handleRemove = (id: string) => dispatch(removeTodo(id));
  const handleUpdate = (id: string, text: string) =>
    dispatch(updateTodo({ id, text }));

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={isHidden ? "hidden" : undefined}
    >
      <TodoItem
        todo={todo}
        onToggle={handleToggle}
        onRemove={handleRemove}
        onUpdate={handleUpdate}
        dragHandleProps={{ ...attributes, ...listeners }}
        isDragging={isDragging}
      />
    </li>
  );
};
