import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { useAppDispatch } from "@/app/hooks";
import { addTodo } from "@/entities/todo";

export const AddTodoForm = () => {
  const dispatch = useAppDispatch();

  const [value, setValue] = useState("");

  const add = (text: string) => dispatch(addTodo({ text }));

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = value.trim();
    if (trimmed) {
      add(trimmed);
      setValue("");
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 rounded-xl bg-muted/50 p-1.5 focus-within:ring-2 focus-within:ring-ring/30 focus-within:ring-offset-2 focus-within:ring-offset-background transition-shadow"
    >
      <Input
        type="text"
        className="flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0 text-base placeholder:text-muted-foreground h-11"
        placeholder="What needs to be done?"
        value={value}
        onChange={handleChange}
        aria-label="New todo text"
      />
      <Button
        type="submit"
        size="default"
        className="rounded-lg px-5 font-medium shadow-sm"
        aria-label="Add todo"
      >
        Add
      </Button>
    </form>
  );
};
