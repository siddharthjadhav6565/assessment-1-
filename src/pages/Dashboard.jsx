import React, { useState } from "react";
import Header from "../components/Header";
import ToDoList from "../components/TodoList";

function Dashboard({ tasks, addTask, deleteTask, toggleComplete, editTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (title.trim() === "") return;

    addTask(title, description);
    setTitle("");
    setDescription("");
  };

  return (
    <>
      <Header />

      <div className="dashboard-container">
        {/* Add Task Card */}
        <div className="add-task-card mb-4 shadow-sm">
          <h4 className="mb-3">Add New Task</h4>

          <div className="mb-3">
            <label className="form-label">Task Title</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description"
            ></textarea>
          </div>

          <button className="btn btn-primary" onClick={handleAdd}>
            Add Task
          </button>
        </div>

        {/* Task List */}
        <ToDoList
          tasks={tasks}
          onDelete={deleteTask}
          onToggleComplete={toggleComplete}
          onEdit={editTask}
        />
      </div>
    </>
  );
}

export default Dashboard;
