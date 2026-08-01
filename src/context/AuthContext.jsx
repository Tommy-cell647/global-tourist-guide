import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const demoUser = {
  name: "Ada Traveler",
  email: "ada@worldexplorer.demo",
  homeCountry: "Nigeria",
  travelStyle: "Culture, food, beaches",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("worldExplorerUser");
    return stored ? JSON.parse(stored) : demoUser;
  });

  const login = (payload) => {
    const nextUser = { ...demoUser, ...payload, name: payload?.name || "Demo Explorer" };
    localStorage.setItem("worldExplorerUser", JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const logout = () => {
    localStorage.removeItem("worldExplorerUser");
    setUser(null);
  };

  const updateProfile = (payload) => {
    const nextUser = { ...user, ...payload };
    localStorage.setItem("worldExplorerUser", JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const value = useMemo(() => ({ user, login, logout, updateProfile }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
