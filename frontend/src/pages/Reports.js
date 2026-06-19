import Layout from "../components/Layout";

function Reports() {
  return (
    <Layout>
      <div
        style={{
          padding: "30px",
          minHeight: "100vh",
          backgroundColor: "#f4f7fc",
        }}
      >
        <h1 style={{ color: "#1e3c72" }}>Reports & Analytics</h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
            flexWrap: "wrap",
          }}
        >
          <div style={cardStyle}>
            <h3>Total Expenses</h3>
            <h2>₹5000</h2>
          </div>

          <div style={cardStyle}>
            <h3>Paid Bills</h3>
            <h2>9</h2>
          </div>

          <div style={cardStyle}>
            <h3>Pending Bills</h3>
            <h2>3</h2>
          </div>
        </div>
      </div>
    </Layout>
  );
}

const cardStyle = {
  backgroundColor: "#1e3c72",
  color: "white",
  padding: "20px",
  borderRadius: "10px",
  width: "220px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
};

export default Reports;