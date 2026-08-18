import { useState } from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

function ListTask() {
  const tasks = useSelector((state) => state.tasks.tasks);
  const [filter, setFilter] = useState("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;

    return true;
  });

  return (
    <div className="list-container">
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>

        <button onClick={() => setFilter("done")}>Done</button>

        <button onClick={() => setFilter("notDone")}>Not Done</button>
      </div>

      <div>
        {filteredTasks.length === 0 ? (
          <p className="empty">No tasks found.</p>
        ) : (
          filteredTasks.map((task) => <Task key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
}

export default ListTask;
