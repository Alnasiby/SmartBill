import Layout from "../components/Layout";

function Settings() {
  return (
    <Layout>
      <div
        style={{
          padding: "30px",
          minHeight: "100vh",
          backgroundColor: "#f4f7fc",
        }}
      >
        <h1 style={{ color: "#1e3c72" }}>Settings</h1>

        <div style={boxStyle}>👤 Profile Settings</div>
        <div style={boxStyle}>🔒 Change Password</div>
        <div style={boxStyle}>🔔 Notification Preferences</div>
        <div style={boxStyle}>🚪 Logout</div>
      </div>
    </Layout>
  );
}

const boxStyle = {
  backgroundColor: "white",
  padding: "15px",
  margin: "15px 0",
  borderRadius: "10px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
};

export default Settings;