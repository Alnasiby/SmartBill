import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const handleRegister = () => {
    alert("Registration Successful!");
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h2>Register</h2>

      <div>
        <input
          type="text"
          placeholder="Full Name"
          style={{ padding: "10px", margin: "5px", width: "250px" }}
        />
      </div>

      <div>
        <input
          type="text"
          placeholder="Username"
          style={{ padding: "10px", margin: "5px", width: "250px" }}
        />
      </div>

      <div>
        <input
          type="password"
          placeholder="Password"
          style={{ padding: "10px", margin: "5px", width: "250px" }}
        />
      </div>

      <div>
        <input
          type="password"
          placeholder="Confirm Password"
          style={{ padding: "10px", margin: "5px", width: "250px" }}
        />
      </div>

      <button
        onClick={handleRegister}
        style={{ padding: "10px 20px", marginTop: "10px" }}
      >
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
  );
}

export default Register;