"use client";

import { useEffect, useMemo, useState } from "react";

type Todo = { id: string; text: string; done: boolean };
type Filter = "all" | "active" | "completed";
type Theme = "light" | "dark";

const STORAGE_KEY = "todos.v1";
const THEME_KEY = "todos.theme";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [theme, setTheme] = useState<Theme>("light");
  const [text, setText] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [dateLabel, setDateLabel] = useState("");

  // Load persisted state on mount (client-only).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTodos(JSON.parse(raw) as Todo[]);
    } catch {
      /* storage unavailable */
    }
    const current = (document.documentElement.dataset.theme as Theme) || "light";
    setTheme(current);
    setDateLabel(
      new Date().toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    );
    setHydrated(true);
  }, []);

  // Persist todos after hydration (so we don't overwrite stored data on first render).
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      /* storage unavailable */
    }
  }, [todos, hydrated]);

  function addTodo(e: React.FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    const id =
      String(Date.now()) + Math.random().toString(16).slice(2);
    setTodos((prev) => [...prev, { id, text: value, done: false }]);
    setText("");
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.done));
  }

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage unavailable */
    }
  }

  const visible = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.done);
    if (filter === "completed") return todos.filter((t) => t.done);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="app">
      <header className="app__header">
        <div className="app__title">
          <span className="dots" aria-hidden="true">
            <span className="dot dot--red" />
            <span className="dot dot--coral" />
            <span className="dot dot--purple" />
            <span className="dot dot--green" />
            <span className="dot dot--blue" />
          </span>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
        <h1>To-Do</h1>
        <p className="app__date">{dateLabel}</p>
      </header>

      <form className="add" onSubmit={addTodo} autoComplete="off">
        <input
          className="add__input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="Add a new task"
          maxLength={200}
        />
        <button className="add__btn" type="submit" aria-label="Add task">
          Add
        </button>
      </form>

      <nav className="filters">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={"filters__btn" + (filter === f.key ? " is-active" : "")}
            data-filter={f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </nav>

      <ul className="list">
        {visible.map((t) => (
          <li key={t.id} className={"item" + (t.done ? " is-done" : "")}>
            <input
              type="checkbox"
              className="item__check"
              checked={t.done}
              onChange={() => toggleTodo(t.id)}
              aria-label="Mark complete"
            />
            <span className="item__text">{t.text}</span>
            <button
              className="item__delete"
              onClick={() => deleteTodo(t.id)}
              aria-label="Delete task"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      {hydrated && todos.length === 0 && (
        <p className="empty">Nothing here yet. Add your first task above.</p>
      )}

      {todos.length > 0 && (
        <footer className="app__footer">
          <span>
            {remaining} {remaining === 1 ? "item left" : "items left"}
          </span>
          <button className="link" onClick={clearCompleted}>
            Clear completed
          </button>
        </footer>
      )}
    </main>
  );
}
