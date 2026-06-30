import { useEffect, useState } from "react";
import "../styles/Analysis.css";

function Analysis({
  setPage,
  currentTask,
  currentReport,
}) {
  const [showToast, setShowToast] = useState(false);

  if (!currentTask || !currentReport) {
    return (
      <div className="analysis-page">
        <div className="analysis-card">
          <h2>No Report Found</h2>

          <button
            className="back-btn"
            onClick={() => setPage("home")}
          >
            ← Back Home
          </button>
        </div>
      </div>
    );
  }

  const today = new Date();
  const deadline = new Date(currentTask.deadline);

  const daysRemaining = Math.ceil(
    (deadline - today) / (1000 * 60 * 60 * 24)
  );

  const guardianAlert = daysRemaining <= 1;

  function saveTask() {
    const savedTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.push({
      task: currentTask,
      report: currentReport,
      analysisDate: new Date().toLocaleDateString("en-GB"),
      completed: false,
    });

    localStorage.setItem(
      "tasks",
      JSON.stringify(savedTasks)
    );

    setShowToast(true);
  }

  useEffect(() => {
    if (!showToast) return;

    const timer = setTimeout(() => {
      setShowToast(false);
      setPage("home");
    }, 2200);

    return () => clearTimeout(timer);
  }, [showToast, setPage]);

  return (
    <div className="analysis-page">

      <div
        className={`analysis-card ${
          guardianAlert ? "guardian-alert" : ""
        }`}
      >
        <button
          className="back-btn"
          onClick={() => setPage("home")}
        >
          ← Back
        </button>

        <h1 className="analysis-title">
          {guardianAlert
            ? "🚨 Guardian Alert"
            : "Guardian Report"}
        </h1>

        <div className="analysis-item">
          <h3>Task</h3>
          <p>{currentTask.taskName}</p>
        </div>

        <div className="analysis-item">
          <h3>Estimated Time</h3>
          <p>{currentReport.estimatedTime}</p>
        </div>

        <div className="analysis-item">
          <h3>Priority</h3>

          <span
            className={`badge ${
              currentReport.priority.toLowerCase()
            }`}
          >
            {currentReport.priority}
          </span>
        </div>

        <div className="analysis-item">
          <h3>Risk</h3>

          <span className="risk-badge">
            {currentReport.risk}
          </span>
        </div>

        <div className="analysis-item">
          <h3>Today's Mission</h3>

          <ul>
            {currentReport.rescuePlan.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>
        </div>

        <div className="analysis-item">
          <h3>💡 Tip</h3>
          <p>{currentReport.productivityTips[0]}</p>
        </div>

        <button
          className="save-btn"
          onClick={saveTask}
        >
          💾 Save Task
        </button>
      </div>

      {showToast && (
        <div className="toast">
          ✔ Task Saved Successfully
        </div>
      )}
    </div>
  );
}

export default Analysis;