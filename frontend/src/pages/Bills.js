import Layout from "../components/Layout";

function Bills() {
  const bills = [
    {
      name: "Electricity Bill",
      amount: "₹1200",
      dueDate: "25-Jun-2026",
      status: "Pending",
    },
    {
      name: "Water Bill",
      amount: "₹800",
      dueDate: "22-Jun-2026",
      status: "Paid",
    },
    {
      name: "Internet Bill",
      amount: "₹999",
      dueDate: "28-Jun-2026",
      status: "Pending",
    },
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
        <h1 style={{ color: "#1e3c72" }}>Bills Management</h1>

        <table
          style={{
            width: "100%",
            backgroundColor: "white",
            borderCollapse: "collapse",
            marginTop: "20px",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#1e3c72", color: "white" }}>
              <th style={{ padding: "12px" }}>Bill Name</th>
              <th style={{ padding: "12px" }}>Amount</th>
              <th style={{ padding: "12px" }}>Due Date</th>
              <th style={{ padding: "12px" }}>Status</th>
            </tr>
          </thead>

          <tbody>
            {bills.map((bill, index) => (
              <tr key={index}>
                <td style={{ padding: "12px", textAlign: "center" }}>
                  {bill.name}
                </td>

                <td style={{ padding: "12px", textAlign: "center" }}>
                  {bill.amount}
                </td>

                <td style={{ padding: "12px", textAlign: "center" }}>
                  {bill.dueDate}
                </td>

                <td style={{ padding: "12px", textAlign: "center" }}>
                  {bill.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default Bills;