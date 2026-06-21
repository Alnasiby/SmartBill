import Layout from "../components/Layout";

function Dashboard() {
  const inviteCode = localStorage.getItem("inviteCode");

  return (
    <Layout>
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f4f7fc",
          padding: "30px",
        }}
      >
        <h1 style={{ color: "#1e3c72" }}>
          SmartBill AI Dashboard
        </h1>

        {/* Dashboard Cards */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          <div style={cardStyle}>
            <h3>📄 Total Bills</h3>
            <h2>12</h2>
          </div>

          <div style={cardStyle}>
            <h3>🔴 Pending Bills</h3>
            <h2>3</h2>
          </div>

          <div style={cardStyle}>
            <h3>🟢 Paid Bills</h3>
            <h2>9</h2>
          </div>

          <div style={cardStyle}>
            <h3>💰 Upcoming Amount</h3>
            <h2>₹4500</h2>
          </div>
        </div>

        {/* Family Information */}
        <div
          style={{
            backgroundColor: "white",
            marginTop: "30px",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h2>🏠 Family Information</h2>

          <p>
            <strong>Invite Code:</strong>{" "}
            {inviteCode || "Not Available"}
          </p>

          <p>
            Share this code with family members so they can join your SmartBill household.
          </p>
        </div>

        {/* View Bills Button */}
        <button
          onClick={() => (window.location.href = "/bills")}
          style={{
            marginTop: "30px",
            padding: "12px 20px",
            backgroundColor: "#1e3c72",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          View Bills
        </button>

        {/* Recent Bills */}
        <div
          style={{
            backgroundColor: "white",
            marginTop: "30px",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Recent Bills</h2>

          <p>📄 Electricity Bill - ₹1200 - Pending</p>
          <p>📄 Water Bill - ₹800 - Paid</p>
          <p>📄 Internet Bill - ₹999 - Due Soon</p>
        </div>
      </div>
    </Layout>
  );
}

const cardStyle = {
  backgroundColor: "white",
  color: "#1e3c72",
  padding: "20px",
  borderRadius: "15px",
  width: "220px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  textAlign: "center",
};

export default Dashboard;