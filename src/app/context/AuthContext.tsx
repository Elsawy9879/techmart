"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";

export interface User {
  _id: string;
  name: string;
  email: string;
  password: string;
  phone?: string;
  avatar?: string;
}

type NewUser = Omit<User, "_id">;

interface AuthContextType {
  user: User | null;
  users: User[];
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => boolean;
  register: (newUser: NewUser) => boolean;
  logout: () => void;
  forgotPassword: (email: string) => string | null;
  resetPassword: (token: string, newPassword: string) => boolean;
  setUser: (user: User | null) => void;
  setUsers: (users: User[]) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [resetTokens, setResetTokens] = useState<Record<string, string>>({});
  const router = useRouter();

  // Load from localStorage
  useEffect(() => {
    const storedUsers = localStorage.getItem("users");
    const storedUser = localStorage.getItem("user");
    const storedTokens = localStorage.getItem("resetTokens");

    if (storedUsers) setUsers(JSON.parse(storedUsers));
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedTokens) setResetTokens(JSON.parse(storedTokens));

    setLoading(false);
  }, []);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("resetTokens", JSON.stringify(resetTokens));
  }, [resetTokens]);

  const register = (newUser: NewUser): boolean => {
    const email = newUser.email.trim();

    if (users.some((u) => u.email === email)) return false;

    const userWithId: User = {
      _id: Date.now().toString(),
      ...newUser,
      name: newUser.name.trim(),
      email,
      password: newUser.password.trim(),
      phone: newUser.phone?.trim(),
      avatar: newUser.avatar?.trim(),
    };

    setUsers((prev) => [...prev, userWithId]);
    setUser(userWithId);
    return true;
  };

  const login = (email: string, password: string): boolean => {
    const foundUser = users.find(
      (u) =>
        u.email === email.trim() && u.password === password.trim()
    );
    if (!foundUser) return false;

    setUser(foundUser);
    return true;
  };

  const logout = (): void => {
    setUser(null);
    router.push("/login");
  };

  const forgotPassword = (email: string): string | null => {
    const foundUser = users.find((u) => u.email === email.trim());
    if (!foundUser) return null;

    const token =
      Date.now().toString(36) + Math.random().toString(36).substring(2, 11);

    setResetTokens((prev) => ({ ...prev, [token]: email }));
    return token;
  };

  const resetPassword = (token: string, newPassword: string): boolean => {
    const email = resetTokens[token];
    if (!email) return false;

    setUsers((prev) =>
      prev.map((u) =>
        u.email === email ? { ...u, password: newPassword.trim() } : u
      )
    );

    // clear used token
    setResetTokens((prev) => {
      const updated = { ...prev };
      delete updated[token];
      return updated;
    });

    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
        forgotPassword,
        resetPassword,
        setUser,
        setUsers,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
