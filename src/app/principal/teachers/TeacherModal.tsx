"use client";

import { useState, useTransition } from "react";
import { createTeacher } from "@/app/actions/teachers";
import styles from "./Teachers.module.css";

export default function TeacherModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      const result = await createTeacher(formData);
      if (result?.error) {
        setError(result.error);
      } else if (result?.success) {
        setIsOpen(false);
      }
    });
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)} className={styles.primaryBtn}>
        + Add teacher
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
        }}>
          <div style={{
            background: '#fff', borderRadius: '12px', padding: '32px',
            width: '100%', maxWidth: '500px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            position: 'relative'
          }}>
            <button 
              onClick={() => setIsOpen(false)}
              style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '20px', color: '#666' }}
            >
              &times;
            </button>
            <h2 style={{ marginBottom: '8px', fontSize: '20px', fontWeight: 600, color: '#111' }}>Add new teacher</h2>
            <p style={{ marginBottom: '24px', fontSize: '13px', color: '#666' }}>Create an account so they can log in and submit lesson logs.</p>
            
            {error && (
              <div style={{ padding: '12px', background: '#ffebee', color: '#c62828', borderRadius: '6px', marginBottom: '16px', fontSize: '13px' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#111' }}>Full Name</label>
                <input name="name" type="text" required placeholder="Juan Dela Cruz" style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px' }} disabled={isPending} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#111' }}>Email Address</label>
                <input name="email" type="email" required placeholder="juan@mabdc.org" style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px' }} disabled={isPending} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#111' }}>Temporary Password</label>
                <input name="password" type="text" required defaultValue="Denskie123" style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px' }} disabled={isPending} />
              </div>

              <button type="submit" className={styles.primaryBtn} style={{ marginTop: '8px', justifyContent: 'center', opacity: isPending ? 0.7 : 1 }} disabled={isPending}>
                {isPending ? 'Creating...' : 'Create Account'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
