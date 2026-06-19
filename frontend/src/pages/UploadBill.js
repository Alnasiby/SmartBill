import Layout from "../components/Layout";

function UploadBill() {
  return (
    <Layout>
      <div
        style={{
          padding: "30px",
          minHeight: "100vh",
          backgroundColor: "#f4f7fc",
        }}
      >
        <h1 style={{ color: "#1e3c72" }}>Upload Bill</h1>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            marginTop: "20px",
            width: "500px",
          }}
        >
          <h3>Select Bill File</h3>

          <input type="file" />

          <br />
          <br />

          <button
            style={{
              backgroundColor: "#1e3c72",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Upload Bill
          </button>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            marginTop: "30px",
            width: "500px",
          }}
        >
          <h3>Extracted Information</h3>

          <p><strong>Bill Type:</strong> Electricity</p>
          <p><strong>Amount:</strong> ₹1200</p>
          <p><strong>Due Date:</strong> 25-Jun-2026</p>
          <p><strong>Consumer Number:</strong> 123456789</p>
        </div>
      </div>
    </Layout>
  );
}

export default UploadBill;