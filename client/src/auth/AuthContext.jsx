import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

function getStoredToken() {
  try {
    return localStorage.getItem("mm_token") || "";
  } catch {
    return "";
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getStoredToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function api(path, options = {}) {
    const headers = new Headers(options.headers || {});
    headers.set("Content-Type", "application/json");
    if (token) headers.set("Authorization", `Bearer ${token}`);
    const res = await fetch(path, { ...options, headers });
    const text = await res.text();
    const data = text ? JSON.parse(text) : null;
    if (!res.ok) {
      const msg = data?.message || `HTTP ${res.status}`;
      throw new Error(msg);
    }
    return data;
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        if (!token) {
          if (!alive) return;
          setUser(null);
          setLoading(false);
          return;
        }
        const data = await api("/api/auth/me");
        if (!alive) return;
        setUser(data.user);
      } catch {
        if (!alive) return;
        setToken("");
        setUser(null);
        try {
          localStorage.removeItem("mm_token");
        } catch {
          // ignore
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function login(email, password) {
    const data = await api("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    setToken(data.token);
    setUser(data.user);
    try {
      localStorage.setItem("mm_token", data.token);
    } catch {
      // ignore
    }
    return data.user;
  }

  async function signup({ name, email, password, role }) {
    const data = await api("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password, role }),
    });
    setToken(data.token);
    setUser(data.user);
    try {
      localStorage.setItem("mm_token", data.token);
    } catch {
      // ignore
    }
    return data.user;
  }

  function logout() {
    setToken("");
    setUser(null);
    try {
      localStorage.removeItem("mm_token");
    } catch {
      // ignore
    }
  }

  const value = useMemo(
    () => ({ token, user, loading, login, signup, logout }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

