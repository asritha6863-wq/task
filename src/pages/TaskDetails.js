import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then((res) => setTask(res.data));
  }, [id]);

  if (!task) return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <div style={styles.container}>
      <div className="glass" style={{ width: "350px", textAlign: "center" }}>
        
        <h2>{task.title}</h2>
        <p>User ID: {task.userId}</p>

        <p style={{ color: task.completed ? "#00ffcc" : "#ff6b6b" }}>
          {task.completed ? "Completed" : "Pending"}
        </p>

        <button className="btn" onClick={() => navigate("/tasks")}>
          Back
        </button>
      </div>
    </div>
  );
}

export default TaskDetails;

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  },
};