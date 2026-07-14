"use client";

import { useState, useTransition } from "react";
import { createStudent } from "@/app/actions/students";

export default function StudentModal({ gradeSections }: { gradeSections: any[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      const result = await createStudent(formData);
      if (result?.error) {
        setError(result.error);
      } else if (result?.success) {
        setIsOpen(false);
      }
    });
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)} 
        style={{ padding: '0 16px', height: '36px', background: '#111', color: 'white', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}
      >
        + Enroll Student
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
              style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '20px', color: '#666', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              &times;
            </button>
            <h2 style={{ marginBottom: '8px', fontSize: '20px', fontWeight: 600, color: '#111' }}>Enroll Student</h2>
            <p style={{ marginBottom: '24px', fontSize: '13px', color: '#666' }}>Add a student to the school roster and assign them to a class.</p>
            
            {error && (
              <div style={{ padding: '12px', background: '#ffebee', color: '#c62828', borderRadius: '6px', marginBottom: '16px', fontSize: '13px' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#111' }}>Full Name</label>
                <input name="name" type="text" required placeholder="e.g. Maria Clara" style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px' }} disabled={isPending} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#111' }}>Learner Reference Number (LRN)</label>
                <input name="lrn" type="text" placeholder="12-digit LRN (Optional)" style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px' }} disabled={isPending} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#111' }}>Grade & Section</label>
                <select name="gradeSectionId" required style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', backgroundColor: '#fff' }} disabled={isPending}>
                  <option value="">-- Select Class --</option>
                  {gradeSections.map(g => (
                    <option key={g.id} value={g.id}>{g.gradeLevel} - Section {g.section}</option>
                  ))}
                </select>
              </div>

              <button type="submit" style={{ marginTop: '8px', padding: '10px', background: '#111', color: 'white', border: 'none', borderRadius: '6px', fontSize: '14px', fontWeight: 500, cursor: 'pointer', opacity: isPending ? 0.7 : 1 }} disabled={isPending}>
                {isPending ? 'Enrolling...' : 'Enroll Student'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
