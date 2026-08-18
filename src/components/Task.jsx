import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask, deleteTask } from "../redux/taskSlice";

function Task({ task }) {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(task.description);

  const handleEdit = () => {
    if (!description.trim()) return;

    dispatch(
      editTask({
        id: task.id,
        description,
      }),
    );

    setIsEditing(false);
  };

  return (
    <div className="task">
      {isEditing ? (
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      ) : (
        <span className={task.isDone ? "completed" : ""}>
          {task.description}
        </span>
      )}

      <div className="task-buttons">
        <button onClick={() => dispatch(toggleTask(task.id))}>
          {task.isDone ? "Undo" : "Done"}
        </button>

        {isEditing ? (
          <button onClick={handleEdit}>Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Edit</button>
        )}

        <button
          className="delete"
          onClick={() => dispatch(deleteTask(task.id))}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Task;
