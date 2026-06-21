import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          username,
          password,
        }
      );

      const user = response.data.user;

      // Save logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      alert("Login Successful!");

      navigate("/dashboard");

    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>SmartBill AI</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login
        </button>

        {/* 👇 REGISTER LINK */}
        <p>
          Don't have an account?{" "}
          <span
            style={{
              color: "blue",
              cursor: "pointer",
            }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>

        {/* 👇 JOIN FAMILY LINK (NEW) */}
        <p>
          Have an invite code?{" "}
          <Link
            to="/join-family"
            style={{
              color: "green",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Join Family
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;