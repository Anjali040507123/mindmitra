import { useAuth } from "../../auth/AuthContext.jsx";

export default function UserDashboard() {
  const { user } = useAuth();
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>User Dashboard</h2>
      <p>Signed in as {user?.email}.</p>
    </div>
  );
}

