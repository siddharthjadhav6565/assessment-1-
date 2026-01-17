import React, { useState } from "react";

function ToDoItem({ task, onDelete, onToggleComplete, onEdit }) {
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);

  const modalId = `editModal-${task.id}`;

  const handleSave = () => {
    onEdit(task.id, editTitle, editDescription);
  };

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body d-flex justify-content-between">
        <div>
          <h5
            className={`card-title ${
              task.completed ? "text-decoration-line-through" : ""
            }`}
          >
            {task.title}
          </h5>

          <p className="card-text text-muted small mb-2">
            {task.description}
          </p>

          <span
            className={`badge ${
              task.completed ? "bg-success" : "bg-warning text-dark"
            }`}
          >
            {task.completed ? "Completed" : "Pending"}
          </span>
        </div>

        <div className="d-flex flex-column gap-2">
          <button
            className="btn btn-primary btn-sm"
            data-bs-toggle="modal"
            data-bs-target={`#${modalId}`}
          >
            Edit
          </button>

          <button
            className="btn btn-success btn-sm"
            onClick={() => onToggleComplete(task.id)}
          >
            {task.completed ? "Undo" : "Mark Complete"}
          </button>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>
        </div>
      </div>

      {/* Bootstrap Edit Modal */}
      <div
        className="modal fade"
        id={modalId}
        tabIndex="-1"
        aria-labelledby={`${modalId}-label`}
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id={`${modalId}-label`}>
                Edit Task
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                ></textarea>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              <button
                className="btn btn-primary"
                data-bs-dismiss="modal"
                onClick={handleSave}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* End Modal */}
    </div>
  );
}

export default ToDoItem;
