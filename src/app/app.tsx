import { AddTodoForm, TodoFilters } from "@/features";
import { SortableTodoList } from "@/widgets";

export const App = () => (
  <>
    <title>Todo List</title>
    <main className="w-full max-w-[520px] flex flex-col items-center">
      <div className="w-full rounded-2xl bg-card border border-border shadow-lg shadow-primary/5 p-6 sm:p-8">
        <header className="mb-8 text-center">
          <h1 className="m-0 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tasks
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Drag to reorder · Double‑click to edit
          </p>
        </header>
        <section className="flex flex-col gap-6">
          <AddTodoForm />
          <TodoFilters />
          <SortableTodoList />
        </section>
      </div>
    </main>
  </>
);
