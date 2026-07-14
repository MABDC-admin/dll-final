import { cookies } from "next/headers";
import db from "./db";

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token");

  if (!token) return null;

  try {
    const user = db.prepare('SELECT * FROM User WHERE id = ?').get(token.value) as any;
    return user || null;
  } catch (error) {
    console.error("Auth error:", error);
    return null;
  }
}

export async function requireRole(role: "PRINCIPAL" | "TEACHER") {
  const user = await getCurrentUser();
  if (!user || user.role !== role) {
    throw new Error("Unauthorized");
  }
  return user;
}
