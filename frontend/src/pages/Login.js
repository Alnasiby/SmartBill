import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>SmartBill AI</h2>

        <input type="text" placeholder="Username" />

        <input type="password" placeholder="Password" />

        <button
          className="login-btn"
          onClick={() => navigate("/dashboard")}
        >
          Login
        </button>

        <p>
          Don't have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;