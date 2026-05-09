import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("smart-rrb-user");
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("smart-rrb-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("smart-rrb-user");
    }
  }, [user]);

  async function register(payload) {
    const { data } = await api.post("/auth/register", payload);
    localStorage.setItem("smart-rrb-token", data.token);
    setUser(data.user);
    return data.user;
  }

  async function login(payload) {
    const { data } = await api.post("/auth/login", payload);
    localStorage.setItem("smart-rrb-token", data.token);
    setUser(data.user);
    return data.user;
  }

  function logout() {
    localStorage.removeItem("smart-rrb-token");
    setUser(null);
  }

  const value = useMemo(() => ({ user, register, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
