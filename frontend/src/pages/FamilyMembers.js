import Layout from "../components/Layout";

function FamilyMembers() {
  const members = [
    { name: "Alna", role: "Admin" },
    { name: "Darcy", role: "Member" },
    { name: "Jiya", role: "Member" },
    { name: "Joylin", role: "Member" },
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
        <h1 style={{ color: "#1e3c72" }}>Family Members</h1>

        <button
          style={{
            backgroundColor: "#1e3c72",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            marginBottom: "20px",
            cursor: "pointer",
          }}
        >
          Add Member
        </button>

        <table
          style={{
            width: "100%",
            backgroundColor: "white",
            borderCollapse: "collapse",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#1e3c72", color: "white" }}>
              <th style={{ padding: "12px" }}>Name</th>
              <th style={{ padding: "12px" }}>Role</th>
            </tr>
          </thead>

          <tbody>
            {members.map((member, index) => (
              <tr key={index}>
                <td style={{ padding: "12px", textAlign: "center" }}>
                  {member.name}
                </td>
                <td style={{ padding: "12px", textAlign: "center" }}>
                  {member.role}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default FamilyMembers;