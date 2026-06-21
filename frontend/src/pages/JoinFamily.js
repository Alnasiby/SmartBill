import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function JoinFamily() {
  const [form, setForm] = useState({
    invite_code: "",
    username: "",
    password: "",
    name: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/join-family",
        form
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("Joined family successfully!");
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to join family");
console.log("FULL ERROR:", err.response || err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🏠 Join Your Family</h2>
        <p style={styles.subtitle}>
          Enter invite code to access shared bills & data
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="invite_code"
            placeholder="Invite Code"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Join Family
          </button>

          <p style={styles.footerText}>
            Already have an account?{" "}
            <span
              style={styles.link}
              onClick={() => navigate("/")}
            >
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)"
  },
  card: {
    width: "360px",
    padding: "30px",
    borderRadius: "15px",
    backgroundColor: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center"
  },
  title: {
    marginBottom: "5px"
  },
  subtitle: {
    fontSize: "13px",
    color: "#666666",
    marginBottom: "20px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #03415e",
    outline: "none"
  },
  button: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#4A90E2",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },
  footerText: {
    fontSize: "12px",
    marginTop: "10px"
  },
  link: {
    color: "#4A90E2",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default JoinFamily;