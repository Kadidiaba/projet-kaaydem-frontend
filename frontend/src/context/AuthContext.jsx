import { createContext, useContext, useEffect, useState, useCallback } from "react";
import client from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("kaaydem_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  const persistUser = (u) => {
    setUser(u);
    if (u) localStorage.setItem("kaaydem_user", JSON.stringify(u));
    else localStorage.removeItem("kaaydem_user");
  };

  const refreshMe = useCallback(async () => {
    const token = localStorage.getItem("kaaydem_token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await client.get("/me");
      persistUser(data.data);
    } catch {
      persistUser(null);
      localStorage.removeItem("kaaydem_token");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMe();
  }, [refreshMe]);

  const login = async (email, password) => {
    const { data } = await client.post("/login", { email, password });
    localStorage.setItem("kaaydem_token", data.token);
    persistUser(data.data);
    return data.data;
  };

  const register = async (payload) => {
    const { data } = await client.post("/register", payload);
    localStorage.setItem("kaaydem_token", data.token);
    persistUser(data.data);
    return data.data;
  };

  const logout = async () => {
    try {
      await client.post("/logout");
    } finally {
      localStorage.removeItem("kaaydem_token");
      persistUser(null);
    }
  };

  const updateUser = (u) => persistUser(u);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUser, refreshMe }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth doit être utilisé dans un AuthProvider");
  return ctx;
}
