import { useState } from "react";
import Home from "./pages/Home";
import Analysis from "./pages/Analysis";

function App() {
  const [page, setPage] = useState("home");

  const [currentTask, setCurrentTask] = useState(null);

  const [currentReport, setCurrentReport] = useState(null);

  return (
    <>
      {page === "home" && (
        <Home
          setPage={setPage}
          currentTask={currentTask}
          setCurrentTask={setCurrentTask}
          currentReport={currentReport}
          setCurrentReport={setCurrentReport}
        />
      )}

      {page === "analysis" && (
        <Analysis
          setPage={setPage}
          currentTask={currentTask}
          setCurrentTask={setCurrentTask}
          currentReport={currentReport}
          setCurrentReport={setCurrentReport}
        />
      )}
    </>
  );
}

export default App;