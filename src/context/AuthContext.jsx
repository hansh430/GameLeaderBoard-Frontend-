import { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import authService from "../services/authService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
 
 
  const buildUser = (token) => {
    const decoded = jwtDecode(token);

    return {
      token,
      username:
        decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"],
      role: decoded[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ],
    };
  };

  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
       setUser(buildUser(token));
      } catch {
        localStorage.removeItem("token");
      }
    }
  }, []);

  const login = (token) => {
    localStorage.setItem("token", token);
    setUser(buildUser(token));
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout Failed ", error);
    } finally {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
