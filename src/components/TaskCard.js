import { useNavigate } from "react-router-dom";

function TaskCard({ task }) {
  const navigate = useNavigate();

  return (
    <div
      className="glass"
      onClick={() => navigate(`/tasks/${task.id}`)}
      style={{ cursor: "pointer" }}
    >
      <h4>{task.title}</h4>

      <p style={{ color: task.completed ? "#00ffcc" : "#ff6b6b" }}>
        {task.completed ? "Completed" : "Pending"}
      </p>
    </div>
  );
}

export default TaskCard;