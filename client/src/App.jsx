import { useEffect, useState } from "react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Forbidden from "./pages/Forbidden.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import { useAuth } from "./auth/AuthContext.jsx";
import { dashboardPathForRole } from "./auth/roleRedirect.js";
import UserDashboard from "./pages/dashboards/UserDashboard.jsx";
import SpecialistDashboard from "./pages/dashboards/SpecialistDashboard.jsx";
import NgoDashboard from "./pages/dashboards/NgoDashboard.jsx";
import AdminDashboard from "./pages/dashboards/AdminDashboard.jsx";

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState("");
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/health")
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setHealth(data))
      .catch((e) => setError(String(e?.message || e)));
  }, []);

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: 24 }}>
      <header style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
        <h1 style={{ margin: 0 }}>MindMitra</h1>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          {user ? (
            <>
              <Link to={dashboardPathForRole(user.role)}>Dashboard</Link>
              <button
                onClick={() => {
                  logout();
                  navigate("/", { replace: true });
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </nav>
      </header>

      <section style={{ marginTop: 16 }}>
        <strong>API Health:</strong>{" "}
        {error ? (
          <span style={{ color: "crimson" }}>{error}</span>
        ) : health ? (
          <span>
            {health.status} (db: {health.db})
          </span>
        ) : (
          <span>Loading…</span>
        )}
      </section>

      <main style={{ marginTop: 24 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forbidden" element={<Forbidden />} />

          <Route element={<ProtectedRoute roles={["user"]} />}>
            <Route path="/dashboard/user" element={<UserDashboard />} />
          </Route>
          <Route element={<ProtectedRoute roles={["specialist"]} />}>
            <Route path="/dashboard/specialist" element={<SpecialistDashboard />} />
          </Route>
          <Route element={<ProtectedRoute roles={["ngo"]} />}>
            <Route path="/dashboard/ngo" element={<NgoDashboard />} />
          </Route>
          <Route element={<ProtectedRoute roles={["admin"]} />}>
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;