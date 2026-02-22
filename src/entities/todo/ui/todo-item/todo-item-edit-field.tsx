import type { ChangeEvent, FC, KeyboardEvent } from "react";
import { Input } from "@/shared/components/ui/input";

type Props = {
  readonly value: string;
  readonly onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly onBlur: () => void;
  readonly onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
};

export const TodoItemEditField: FC<Props> = ({
  value,
  onChange,
  onBlur,
  onKeyDown,
}) => (
  <Input
    type="text"
    className="flex-1 min-w-0 h-9 text-[15px]"
    value={value}
    onChange={onChange}
    onBlur={onBlur}
    onKeyDown={onKeyDown}
    autoFocus
    aria-label="Edit todo text"
  />
);
