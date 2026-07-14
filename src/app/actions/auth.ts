"use server";

import Database from "better-sqlite3";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  const db = new Database('./dev.db');
  const user = db.prepare('SELECT * FROM User WHERE email = ?').get(email) as any;

  if (!user || user.password !== password) {
    db.close();
    return { error: "Invalid email or password" };
  }

  const cookieStore = await cookies();
  cookieStore.set("auth_token", user.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  db.close();

  if (user.role === "PRINCIPAL") {
    redirect("/principal/overview");
  } else {
    redirect("/teacher/dashboard");
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("auth_token");
  redirect("/");
}
