import type { FC, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

type Props = {
  readonly text: string;
  readonly completed: boolean;
  readonly onDoubleClick: () => void;
  readonly onKeyDown: (event: KeyboardEvent<HTMLSpanElement>) => void;
};

export const TodoItemDisplayField: FC<Props> = ({
  text,
  completed,
  onDoubleClick,
  onKeyDown,
}) => (
  <span
    className={cn(
      "flex-1 min-w-0 text-[15px] cursor-default py-0.5 leading-snug",
      completed && "line-through text-muted-foreground",
    )}
    onDoubleClick={onDoubleClick}
    role="button"
    tabIndex={0}
    onKeyDown={onKeyDown}
    aria-label="Double-click to edit"
  >
    {text}
  </span>
);
