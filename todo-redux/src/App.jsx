import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "./store";

function App() {
  const [task, setTask] = useState("");
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;
    dispatch(addTodo(task));
    setTask("");
  };

  return (
    <div className="todo">
      <h2 className="todo__title">TODO</h2>

      <form className="todo__form" onSubmit={handleAdd}>
        <input
          className="todo__input"
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button className="todo-btn" type="submit">
          add
        </button>
      </form>

      <h3 className="todo__submit">TODOS</h3>
      <div className="todo-list">
        {todos.map((t, index) => (
          <div key={index} className="todo-item">
            {t}
          </div>
        ))}
      </div>
      <p className="todo-count">total: {todos.length}</p>
    </div>
  );
}
export default App;
