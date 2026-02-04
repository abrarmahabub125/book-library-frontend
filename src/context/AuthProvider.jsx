// src/context/AuthContext.jsx
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saveUser = localStorage.getItem("user");
    if (saveUser) {
      setUser(JSON.parse(saveUser));
    }
  }, []);

  const login = (userData) => {
    // localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("user_id", userData.id);
    setUser(userData); // 🔥 THIS triggers re-render everywhere
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("user_id");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
