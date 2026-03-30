import { useAuth } from "../../auth/AuthContext.jsx";

export default function AdminDashboard() {
  const { user } = useAuth();
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Admin Dashboard</h2>
      <p>Signed in as {user?.email}.</p>
    </div>
  );
}

