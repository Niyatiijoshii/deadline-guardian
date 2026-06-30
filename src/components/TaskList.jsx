import { useEffect, useState } from "react";
import "../styles/TaskList.css";
import { analyzeTask } from "../services/gemini";

function TaskList({
  setPage,
  setCurrentTask,
  setCurrentReport,
}) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  function loadTasks() {
    const saved =
      JSON.parse(localStorage.getItem("tasks")) || [];

    setTasks(saved);
  }

  function deleteTask(index) {
    const updated = tasks.filter((_, i) => i !== index);

    setTasks(updated);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updated)
    );
  }

  function completeTask(index) {
    const updated = tasks.filter((_, i) => i !== index);

    setTasks(updated);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updated)
    );
  }

  function viewReport(savedTask) {
    setCurrentTask(savedTask.task);

    setCurrentReport(savedTask.report);

    setPage("analysis");
  }

async function reAnalyze(savedTask, index) {
  try {
    const report = await analyzeTask(savedTask.task);

    const updatedTasks = [...tasks];

    updatedTasks[index] = {
      ...savedTask,
      report,
      analysisDate: new Date().toLocaleDateString("en-GB"),
    };

    setTasks(updatedTasks);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updatedTasks)
    );

    setCurrentTask(savedTask.task);
    setCurrentReport(report);
    setPage("analysis");

  } catch (err) {
    console.error(err);
    alert(err.message);
  }
}

  if (tasks.length === 0) {
    return (
      <div className="empty-tasks">
        <h2>No Tasks Yet 📭</h2>

        <p>Create a task to get started.</p>
      </div>
    );
  }

  return (
    <div className="task-list">

      {tasks.map((savedTask, index) => (

        <div
          key={index}
          className="task-card"
        >

          <h3>{savedTask.task.taskName}</h3>

          <p>

            <strong>Category:</strong>{" "}

            {savedTask.task.category}

          </p>

          <p>

            <strong>Type:</strong>{" "}

            {savedTask.task.taskType}

          </p>

          <p>

            <strong>Deadline:</strong>{" "}

            {savedTask.task.deadline}

          </p>

          <span
            className={`priority-badge ${savedTask.report.priority.toLowerCase()}`}
          >
            {savedTask.report.priority}
          </span>

          <div className="task-buttons">

            <button
                className="view-btn"
                onClick={() => viewReport(savedTask)}
            >
                View Report
            </button>

            <button
                className="reanalyze-btn"
                onClick={() => reAnalyze(savedTask, index)}
            >
                Re-analyze
            </button>

        </div>

            <div className="task-buttons">

                <button
                    className="complete-btn"
                    onClick={() => completeTask(index)}
                >
                    Complete
                </button>

                <button
                    className="delete-btn"
                    onClick={() => deleteTask(index)}
                    >
                    Delete
                </button>

            </div>

        </div>

      ))}

    </div>
  );
}

export default TaskList;