import { createContext, useContext } from 'react';
import type { User } from '../lib/api';

// กำหนดว่าในกล่องมีอะไรบ้าง
export type AuthContextValue = {
    user: User | null;
    loading: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

// สร้างกล่อง context สำหรับเก็บข้อมูลผู้ใช้และฟังก์ชัน login/logout
export const AuthContext = createContext<AuthContextValue | null>(null);

// ตัวเปิดกล่อง
export function useAuth() {
    const ctx = useContext(AuthContext);
    if(!ctx) throw new Error("useAuth ต้องใช้ภายใน AuthProvider");
    return ctx;
}