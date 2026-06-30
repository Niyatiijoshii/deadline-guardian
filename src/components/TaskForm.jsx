import { useState } from "react";
import { analyzeTask } from "../services/gemini";
import "../styles/TaskForm.css";

function TaskForm({
  setPage,
  setCurrentTask,
  setCurrentReport,
}) {
  const [category, setCategory] = useState("");
  const [taskType, setTaskType] = useState("");
  const [taskName, setTaskName] = useState("");
  const [deadline, setDeadline] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [loading, setLoading] = useState(false);

  const taskTypes = {
    student: [
      "Assignment",
      "Exam Preparation",
      "Presentation",
      "Coding Project",
      "Hackathon",
      "Research Paper",
      "Lab Work",
      "Other",
    ],

    professional: [
      "Meeting",
      "Project Deadline",
      "Client Presentation",
      "Interview",
      "Report",
      "Email Follow-up",
      "Budget / Finance",
      "Other",
    ],

    personal: [
      "Grocery Shopping",
      "Bill Payment",
      "Banking",
      "Other",
    ],
  };

  async function handleSubmit(e) {
    e.preventDefault();

    if (
      !category ||
      !taskType ||
      !taskName ||
      !deadline ||
      !difficulty
    ) {
      alert("Please fill all fields.");
      return;
    }

    const task = {
      category,
      taskType,
      taskName,
      deadline,
      difficulty,
    };

    setLoading(true);

    try {
      const report = await analyzeTask(task);

      setCurrentTask(task);
      setCurrentReport(report);

      setPage("analysis");
    } catch (error) {
      console.error(error);

      alert("Gemini is busy. Please try again.");
    }

    setLoading(false);
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>

      <label>Category</label>

      <select
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
          setTaskType("");
        }}
      >
        <option value="" disabled hidden>
          Select Category
        </option>

        <option value="student">Student</option>
        <option value="professional">Professional</option>
        <option value="personal">Personal</option>
      </select>

      <label>Task Type</label>

      <select
        value={taskType}
        onChange={(e) => setTaskType(e.target.value)}
        disabled={!category}
      >
        <option value="" disabled hidden>
          {category
            ? "Select Task Type"
            : "Select Category First"}
        </option>

        {category &&
          taskTypes[category].map((task) => (
            <option key={task} value={task}>
              {task}
            </option>
          ))}
      </select>

      <label>Task Name</label>

      <input
        type="text"
        placeholder="Enter task name..."
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />

      <label>Deadline</label>

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <label>Difficulty</label>

      <select
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option value="" disabled hidden>
          Select Difficulty
        </option>
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>

      <button type="submit" disabled={loading}>
        {loading ? "Analyzing..." : "✨ Analyze with AI"}
      </button>

    </form>
  );
}

export default TaskForm;