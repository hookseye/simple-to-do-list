"use client";
import TodoList from "./components/TodoList";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 pb-20">
      <main className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold text-gray-800">My Tasks</h1>
        <TodoList />
      </main>
    </div>
  );
}
