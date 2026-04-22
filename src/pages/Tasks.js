import { useEffect, useState } from "react";
import axios from "axios";
import TaskCard from "../components/TaskCard";

function Tasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/todos?_limit=12")
      .then((res) => setTasks(res.data));
  }, []);

  return (
    <div style={{ padding: "30px", color: "white" }}>
      <h2 style={{ textAlign: "center" }}>Your Tasks</h2>

      <div style={styles.grid}>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}

export default Tasks;

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
};