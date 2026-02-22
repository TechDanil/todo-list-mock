# Todo List

To run this project locally, follow these steps:

1. **Clone the repository**
2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

   The application will be available at <http://localhost:5173>.

## Stack

React, TypeScript, Redux Toolkit, Tailwind CSS, @dnd-kit, Shadcn/UI.

### Shadcn/UI

[Shadcn/UI](https://ui.shadcn.com/) — why it’s used:

- Components are **copied into the project** (not installed as an npm dependency), so you can adapt them to your design and avoid being locked to library updates.
- Consistent look and **accessibility (a11y)** out of the box, with everything built on **Tailwind** so you don’t need a separate UI framework.
- **Radix UI** under the hood provides semantic markup and behavior (focus, keyboard), while the visual style is fully controlled via Tailwind and custom variants (e.g. `buttonVariants`).

### @dnd-kit

[@dnd-kit](https://dndkit.com/) — why it’s used:

- **Accessibility (a11y)**: built-in keyboard drag-and-drop and screen-reader-friendly semantics, which matter for a task list.
- **Lightweight and modern**: modular packages, React hooks, TypeScript; no heavy dependencies compared to older options (e.g. react-beautiful-dnd).
- **Flexibility**: you can use only the sortable part for the list; collision strategies and sensors are configurable (e.g. vertical list, debounce).
