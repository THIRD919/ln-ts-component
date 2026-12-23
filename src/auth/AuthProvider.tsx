import { useEffect, useState, type ReactNode } from "react";
import * as api from "../lib/api";
import type { User } from "../lib/api";
import { AuthContext } from "./useAuth";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // เปิดเว็บครั้งแรก: ถาม backend ว่ายัง login อยู่ไหม
  useEffect(() => {
    api
      .getMe()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  // เข้าสู่ระบบ (ถ้าผิด api.login จะโยน error ให้หน้า Login แสดง)
  async function login(username: string, password: string) {
    const data = await api.login(username, password);
    setUser(data.user);
  }

  // ออกจากระบบ
  async function logout() {
    try {
      await api.logout();
    } finally {
      setUser(null);
    }
  }
  
  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
