import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import "../styles/Home.css";

function Home({
  setPage,
  currentTask,
  setCurrentTask,
  currentReport,
  setCurrentReport,
}) {
  const [activeTab, setActiveTab] = useState("tasklist");

  return (
    <div className="home">
      <div className="home-card">

        <h1>Deadline Guardian</h1>

        <p>
          AI that helps you finish tasks before you miss important deadlines.
        </p>

        <div className="tab-buttons">

          <button
            className={activeTab === "tasklist" ? "active" : ""}
            onClick={() => setActiveTab("tasklist")}
          >
            📋 Task List
          </button>

          <button
            className={activeTab === "newtask" ? "active" : ""}
            onClick={() => setActiveTab("newtask")}
          >
            ➕ New Task
          </button>

        </div>

        {activeTab === "tasklist" ? (
          <TaskList
            setPage={setPage}
            setCurrentTask={setCurrentTask}
            setCurrentReport={setCurrentReport}
          />
        ) : (
          <TaskForm
            setPage={setPage}
            setCurrentTask={setCurrentTask}
            setCurrentReport={setCurrentReport}
          />
        )}

      </div>
    </div>
  );
}

export default Home;