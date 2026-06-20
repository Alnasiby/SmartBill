import { useNavigate } from "react-router-dom";
import "../styles/Login.css";


function Register() {
  const navigate = useNavigate();

  const handleRegister = () => {
    alert("Registration Successful!");
    navigate("/");
  };

  return (
    <div className="login-container">
      <div className="login-card">
      <h2>Register</h2>

      <div>
        <input
          type="text"
          placeholder="Full Name"/>
      </div>

      <div>
        <input
          type="text"
          placeholder="Username"/>
      </div>

      <div>
        <input
          type="password"
          placeholder="Password"/>
      </div>

      <div>
        <input
          type="password"
          placeholder="Confirm Password"/>
      </div>

      <button
        className="login-btn"
        onClick={handleRegister}      >
        Register
      </button>

      <p style={{ marginTop: "15px" }}>
        Already have an account?{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          Login
        </span>
      </p>
    </div>
    </div>
  );
}

export default Register;