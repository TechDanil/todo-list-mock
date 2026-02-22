import { selectTodosFilter, setFilter, type TodoFilter } from "@/entities/todo";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/app/hooks";

const FILTERS: { value: TodoFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export const TodoFilters = () => {
  const dispatch = useAppDispatch();
  const current = useAppSelector((state) => selectTodosFilter(state.todos));

  const handleFilter = (nextFilter: TodoFilter) =>
    dispatch(setFilter(nextFilter));

  return (
    <div
      className="flex gap-1 rounded-xl bg-muted/40 p-1 w-fit"
      role="group"
      aria-label="Filter tasks"
    >
      {FILTERS.map(({ value, label }) => (
        <Button
          key={value}
          type="button"
          variant="ghost"
          size="sm"
          className={cn(
            "rounded-lg font-medium transition-colors",
            current === value
              ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-background/60",
          )}
          onClick={() => handleFilter(value)}
          aria-pressed={current === value}
        >
          {label}
        </Button>
      ))}
    </div>
  );
};
