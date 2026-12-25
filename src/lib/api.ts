// ที่อยู่ backend อ่านจาก .env.local
const API_URL = import.meta.env.VITE_API_URL ?? "";

// หน้าตาข้อมูลผู้ใช้ที่ backend ส่งกลับมา
export type User = {
  id: number;
  username: string;
  name: string | null;
};

// ฟังก์ชันกลาง: ทุกการเรียก backend ผ่านตัวนี้
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include", // สำคัญ! ให้ส่ง cookie login ไปด้วย
    headers: { "Content-Type": "application/json", ...options.headers },
  });

  const data = await res.json().catch(() => ({}));

  // ถ้า backend ตอบว่าผิดพลาด ให้โยนข้อความภาษาไทยจาก backend ออกไป
  if (!res.ok) {
    throw new Error(data.message ?? "เกิดข้อผิดพลาด กรุณาลองใหม่");
  }
  return data as T;
}

// เข้าสู่ระบบ
export function login(username: string, password: string) {
  return request<{ user: User }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

// ออกจากระบบ
export function logout() {
  return request<{ message: string }>("/api/auth/logout", { method: "POST" });
}

// ถามว่าตอนนี้ login อยู่ไหม ถ้าไม่ได้ login จะ error
export function getMe() {
  return request<{ user: User }>("/api/auth/me");
}
