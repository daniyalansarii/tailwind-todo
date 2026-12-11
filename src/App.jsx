import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [todo, setTodo] = useState([]);

  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setTodo([...todo, input.trim()]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodo(todo.filter((_, index) => index !== id));
  };

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#252525] flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-gray-200 p-6 md:min-h-screen">
        <h1 className="text-2xl font-black tracking-tight">
          task<span className="text-orange-500">ly.</span>
        </h1>

        <p className="text-xs text-gray-400 uppercase tracking-widest mt-12 mb-4 font-bold">
          Workspace
        </p>

        <div className="bg-orange-50 text-orange-600 rounded-xl px-4 py-3 flex items-center gap-3 font-semibold">
          <span>▤</span>
          My Tasks
          <span className="ml-auto text-sm">{todo.length}</span>
        </div>

        <div className="mt-4 px-4 py-3 text-gray-400 flex items-center gap-3">
          <span>✦</span>
          Stay productive
        </div>

        <div className="hidden md:block absolute bottom-8 text-xs text-gray-400">
          Made for better days.
        </div>
      </aside>

      <main className="flex-1 p-5 sm:p-8 lg:p-14">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-12">
            <div>
              <p className="text-sm text-gray-400 font-medium">
                YOUR WORKSPACE / TODAY
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 tracking-tight">
                My Tasks<span className="text-orange-500">.</span>
              </h2>
              <p className="text-gray-400 mt-2 text-sm">
                Small steps lead to big achievements.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-4 min-w-24 text-center">
              <p className="text-3xl font-black">{todo.length}</p>
              <p className="text-xs text-gray-400 mt-1">Total tasks</p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm mb-8">
            <form
              onSubmit={addTodo}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="What do you need to get done?"
                className="flex-1 min-w-0 bg-[#f7f7f5] rounded-xl px-5 py-4 outline-none border border-transparent focus:border-orange-400 transition"
              />

              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-4 rounded-xl transition duration-200 active:scale-95"
              >
                + Add Task
              </button>
            </form>
          </div>

          <div className="flex justify-between items-center mb-5">
            <h3 className="font-bold text-lg">Your to-do list</h3>
            <span className="text-xs text-gray-400">{todo.length} items</span>
          </div>

          <div className="space-y-3">
            {todo.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 py-16 text-center">
                <div className="text-4xl mb-4">📝</div>
                <h3 className="font-bold text-lg">Your list is empty</h3>
                <p className="text-gray-400 text-sm mt-2">
                  Add a task above to get started.
                </p>
              </div>
            ) : (
              todo.map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-2xl p-4 sm:px-5 sm:py-4 flex items-center justify-between gap-4 hover:shadow-md hover:border-orange-200 transition duration-200"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center font-bold text-sm shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="font-medium text-gray-700 wrap-break-word">
                      {item}
                    </span>
                  </div>

                  <button
                    onClick={() => deleteTodo(index)}
                    aria-label={`Delete ${item}`}
                    className="w-9 h-9 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition shrink-0"
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="mt-10 pt-6 border-t border-gray-200 flex flex-wrap justify-between gap-3 text-xs text-gray-400">
            <p>© 2026 Taskly Workspace</p>
            <p>One task at a time. ✨</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
