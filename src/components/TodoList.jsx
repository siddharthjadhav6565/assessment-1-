import React from "react";
import TodoCard from "./TodoCard";

function ToDoList({ tasks, onDelete, onToggleComplete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <p className="text-center text-muted mt-4 fs-5">
        No tasks added yet.
      </p>
    );
  }

  return (
    <div className="row mt-3">
      {tasks.map((task) => (
        <div key={task.id} className="col-12 col-md-6 col-lg-4">
          <TodoCard
            task={task}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
          />
        </div>
      ))}
    </div>
  );
}

export default ToDoList;
