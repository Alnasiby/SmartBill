import React, { useEffect, useState } from "react";
import axios from "axios";

function Bills() {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || !user.household_id) {
      console.error("No user or household found");
      return;
    }

    axios
      .get(`http://localhost:5000/api/bills/${user.household_id}`)
      .then((res) => {
        setBills(res.data);
      })
      .catch((err) => {
        console.error("Error fetching bills:", err);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Family Bills</h2>

      {bills.length === 0 ? (
        <p>No bills found for this family.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {bills.map((bill) => (
              <tr key={bill.id}>
                <td>{bill.title}</td>
                <td>₹{bill.amount}</td>
                <td>{bill.status || "Pending"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Bills;