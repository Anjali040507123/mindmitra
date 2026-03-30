import { useAuth } from "../../auth/AuthContext.jsx";

export default function NgoDashboard() {
  const { user } = useAuth();
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>NGO Dashboard</h2>
      <p>Signed in as {user?.email}.</p>
    </div>
  );
}

