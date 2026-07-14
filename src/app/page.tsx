"use client";

import { useActionState } from "react";
import { login } from "./actions/auth";
import styles from "./Login.module.css";

const initialState = { error: "" };

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(login, initialState);

  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <div className={styles.header}>
          <h1 className={styles.title}>Ledger</h1>
          <p className={styles.subtitle}>Sign in to your account</p>
        </div>
        
        <form action={formAction} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              placeholder="name@school.edu"
              required 
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              required 
            />
          </div>
          
          {state?.error && (
            <div className={styles.error}>{state.error}</div>
          )}
          
          <button 
            type="submit" 
            className={styles.submitBtn}
            disabled={isPending}
          >
            {isPending ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className={styles.testAccounts}>
          <p><strong>Test Accounts:</strong></p>
          <p>Principal: acad@mabdc.org / Denskie123</p>
          <p>Teacher: teacher@mabdc.org / Denskie123</p>
        </div>
      </div>
    </div>
  );
}
