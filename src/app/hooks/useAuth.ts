import { useState, useEffect } from "react";
import { User, getUser, saveUser, logout as logoutUtil } from "../utils/auth";

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const u = getUser();
    setUser(u);
    setLoading(false);
  }, []);

  const login = (name: string, email: string): User => {
    const existing = localStorage.getItem("eduai_users");
    const users: User[] = existing ? JSON.parse(existing) : [];
    const found = users.find((u) => u.email === email);

    if (!found) {
      throw new Error("Foydalanuvchi topilmadi. Avval ro'yxatdan o'ting.");
    }

    saveUser(found);
    setUser(found);
    return found;
  };

  const register = (name: string, email: string): User => {
    const existing = localStorage.getItem("eduai_users");
    const users: User[] = existing ? JSON.parse(existing) : [];

    if (users.find((u) => u.email === email)) {
      throw new Error("Bu email allaqachon ro'yxatdan o'tgan.");
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem("eduai_users", JSON.stringify(users));
    saveUser(newUser);
    setUser(newUser);
    return newUser;
  };

  const logout = () => {
    logoutUtil();
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    saveUser(updated);
    setUser(updated);

    const existing = localStorage.getItem("eduai_users");
    const users: User[] = existing ? JSON.parse(existing) : [];
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx !== -1) {
      users[idx] = updated;
      localStorage.setItem("eduai_users", JSON.stringify(users));
    }
  };

  return { user, loading, login, register, logout, updateUser };
};
