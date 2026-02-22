import type { FC, HTMLAttributes } from "react";

type Props = {
  readonly dragHandleProps?: HTMLAttributes<HTMLDivElement>;
};

export const TodoItemDragHandle: FC<Props> = ({ dragHandleProps }) => (
  <div
    className="cursor-grab rounded p-1.5 text-muted-foreground/70 hover:text-muted-foreground hover:bg-muted/50 select-none touch-none active:cursor-grabbing transition-colors"
    {...dragHandleProps}
    aria-hidden
  >
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="currentColor"
      className="opacity-60"
    >
      <circle cx="4" cy="4" r="1" />
      <circle cx="8" cy="4" r="1" />
      <circle cx="4" cy="8" r="1" />
      <circle cx="8" cy="8" r="1" />
    </svg>
  </div>
);
