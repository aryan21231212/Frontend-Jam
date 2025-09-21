import React, { useState } from "react";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  // Add new todo
  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: task }]);
    setTask("");
  };

  // Delete todo by id
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Todo App</h1>

      {/* Input Section */}
      <div className="flex space-x-2 mb-6">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <ul className="w-full max-w-md bg-white shadow-md rounded-lg divide-y divide-gray-200">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center px-4 py-3"
          >
            <span className="text-gray-700">{todo.text}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="text-red-500 hover:text-red-700 font-medium"
            >
              Delete
            </button>
          </li>
        ))}
        {todos.length === 0 && (
          <li className="px-4 py-3 text-gray-400 text-center">
            No tasks yet. Add one!
          </li>
        )}
      </ul>
    </div>
  );
};

export default App;
