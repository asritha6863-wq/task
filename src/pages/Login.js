import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      navigate("/tasks");
    } else {
      alert("Enter details");
    }
  };

  return (
    <div style={styles.container}>
      <div className="glass" style={{ width: "350px" }}>
        
        <h2 style={{ textAlign: "center" }}>Welcome Back</h2>
        <p style={{ textAlign: "center", opacity: 0.7 }}>
          Sign in to continue
        </p>

        <label>Email</label>
        <input
          className="input"
          placeholder="you@example.com"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          className="input"
          placeholder="******"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn" onClick={handleLogin}>
          Sign In
        </button>
      </div>
    </div>
  );
}

export default Login;

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  },
};