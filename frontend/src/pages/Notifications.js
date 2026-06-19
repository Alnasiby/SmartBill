import Layout from "../components/Layout";

function Notifications() {
  const notifications = [
    "⚠ Electricity bill due tomorrow",
    "⚠ Water bill due in 3 days",
    "✅ Internet bill paid successfully",
    "⚠ Gas bill due in 5 days",
  ];

  return (
    <Layout>
      <div
        style={{
          padding: "30px",
          minHeight: "100vh",
          backgroundColor: "#f4f7fc",
        }}
      >
        <h1 style={{ color: "#1e3c72" }}>Notifications</h1>

        {notifications.map((note, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              padding: "15px",
              margin: "15px 0",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            {note}
          </div>
        ))}
      </div>
    </Layout>
  );
}

export default Notifications;