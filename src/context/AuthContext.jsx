import { createContext, useContext, useState } from "react";
import AuthService from "../services/AuthService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => AuthService.getCurrentUser());

  const login = (username, password, rememberMe) => {
    const result = AuthService.login(username, password, rememberMe);

    if (result.success) {
      setUser(result.user);
    }

    return result;
  };

  const signup = (username, password, name) => {
    const result = AuthService.signup(username, password, name);

    if (result.success) {
      setUser(result.user);
    }

    return result;
  };

  const logout = () => {
    AuthService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}