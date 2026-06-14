import { createContext, useContext, useEffect, useState } from "react";
import { getStoredToken, clearToken } from "@/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getStoredToken();
    if (token) {
      setUser({ id: "local", email: "admin" });
    }
    setLoading(false);
  }, []);

  const signOut = () => {
    clearToken();
    setUser(null);
  };

  const setLoggedIn = (userData) => {
    setUser(userData || { id: "local", email: "admin" });
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin: !!user, loading, signOut, setLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
