import { createContext, useContext, useState, useEffect } from "react";
import { findUser, registerUser } from "../data/users.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem("tp_current_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = (email, password) => {
    const user = findUser(email, password);
    if (user) {
      const safeUser = { ...user, password: undefined };
      setCurrentUser(safeUser);
      localStorage.setItem("tp_current_user", JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    }
    return { success: false, error: "Email же паролу туура эмес!" };
  };

  const register = (name, email, password) => {
    const user = registerUser(name, email, password);
    if (user) {
      const safeUser = { ...user, password: undefined };
      setCurrentUser(safeUser);
      localStorage.setItem("tp_current_user", JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    }
    return { success: false, error: "Бул email катталган!" };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("tp_current_user");
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
