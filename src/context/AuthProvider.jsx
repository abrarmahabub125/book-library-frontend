// src/context/AuthContext.jsx
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saveUser = localStorage.getItem("user_id");

    if (saveUser) {
      setUser(saveUser);
    }
  }, []);

  const login = (userData) => {
    localStorage.setItem("user_id", userData.id);
    setUser(userData); // 🔥 THIS triggers re-render everywhere
  };

  const logout = () => {
    localStorage.removeItem("user_id");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
