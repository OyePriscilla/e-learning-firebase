import React, { createContext, useContext, useState, useEffect } from "react";
import storage from "../storage";

interface AuthContextProps {
  token: string | null;
  setToken: (token: string | null) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextProps>({
  token: null,
  setToken: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setTokenState] = useState<string | null>(null);

  useEffect(() => {
    const loadToken = async () => {
      const t = await storage.get("token");
      if (t) setTokenState(t);
    };
    loadToken();
  }, []);

  const setToken = async (t: string | null) => {
    if (t) await storage.set("token", t);
    else await storage.remove("token");
    setTokenState(t);
  };

  const logout = async () => {
    await storage.remove("token");
    setTokenState(null);
  };

  return (
    <AuthContext.Provider value={{ token, setToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
