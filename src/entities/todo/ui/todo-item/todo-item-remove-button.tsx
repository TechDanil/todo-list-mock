import type { FC } from "react";
import { Button } from "@/shared/components/ui/button";

type Props = {
  readonly onRemove: () => void;
};

export const TodoItemRemoveButton: FC<Props> = ({ onRemove }) => (
  <Button
    type="button"
    variant="ghost"
    size="icon-sm"
    className="shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg opacity-70 hover:opacity-100 transition-opacity"
    onClick={onRemove}
    aria-label="Remove todo"
  >
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  </Button>
);
