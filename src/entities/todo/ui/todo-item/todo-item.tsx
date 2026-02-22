import {
  useState,
  type ChangeEvent,
  type FC,
  type HTMLAttributes,
  type KeyboardEvent,
} from "react";
import type { Todo } from "../../model/types";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { TodoItemDragHandle } from "./todo-item-drag-handle";
import { TodoItemEditField } from "./todo-item-edit-field";
import { TodoItemDisplayField } from "./todo-item-display-field";
import { TodoItemRemoveButton } from "./todo-item-remove-button";

type Props = {
  readonly todo: Todo;
  readonly onToggle: (id: string) => void;
  readonly onRemove: (id: string) => void;
  readonly onUpdate: (id: string, text: string) => void;
  readonly dragHandleProps?: HTMLAttributes<HTMLDivElement>;
  readonly isDragging?: boolean;
};

export const TodoItem: FC<Props> = (props) => {
  const { todo, onToggle, onRemove, onUpdate, dragHandleProps, isDragging } =
    props;

  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSaveEdit = () => {
    const trimmed = editText.trim();

    if (trimmed && trimmed !== todo.text) {
      onUpdate(todo.id, trimmed);
    } else {
      setEditText(todo.text);
    }

    setEditing(false);
  };

  const handleEditKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") handleSaveEdit();

    if (event.key === "Escape") {
      setEditText(todo.text);
      setEditing(false);
    }
  };

  const handleDisplayKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === "Enter") setEditing(true);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) =>
    setEditText(event.target.value);

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground shadow-sm transition-all duration-200 hover:shadow-md hover:border-primary/20",
        isDragging && "opacity-95 shadow-lg scale-[1.02] border-primary/30",
      )}
      data-testid={`todo-${todo.id}`}
    >
      <TodoItemDragHandle dragHandleProps={dragHandleProps} />
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        aria-label={
          todo.completed ? "Mark as not completed" : "Mark as completed"
        }
      />
      {editing ? (
        <TodoItemEditField
          value={editText}
          onChange={handleChange}
          onBlur={handleSaveEdit}
          onKeyDown={handleEditKeyDown}
        />
      ) : (
        <TodoItemDisplayField
          text={todo.text}
          completed={todo.completed}
          onDoubleClick={() => setEditing(true)}
          onKeyDown={handleDisplayKeyDown}
        />
      )}
      <TodoItemRemoveButton onRemove={() => onRemove(todo.id)} />
    </div>
  );
};
