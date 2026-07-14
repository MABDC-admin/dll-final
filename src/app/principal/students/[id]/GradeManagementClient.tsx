"use client";

import { useState } from "react";

type GradeData = {
  [subjectId: string]: {
    q1: string;
    q2: string;
    q3: string;
    q4: string;
  }
};

export default function GradeManagementClient({ subjects, studentId }: { subjects: any[], studentId: string }) {
  const [grades, setGrades] = useState<GradeData>({});

  const handleGradeChange = (subjectId: string, quarter: 'q1'|'q2'|'q3'|'q4', value: string) => {
    // allow only numbers and empty string
    if (value !== '' && !/^\d+$/.test(value)) return;
    
    setGrades(prev => ({
      ...prev,
      [subjectId]: {
        ...(prev[subjectId] || { q1: '', q2: '', q3: '', q4: '' }),
        [quarter]: value
      }
    }));
  };

  const calculateFinal = (subjectId: string) => {
    const subjGrades = grades[subjectId];
    if (!subjGrades) return '-';
    
    const { q1, q2, q3, q4 } = subjGrades;
    if (q1 && q2 && q3 && q4) {
      const average = (parseInt(q1) + parseInt(q2) + parseInt(q3) + parseInt(q4)) / 4;
      return Math.round(average).toString();
    }
    return '-';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #eaeaea', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ background: '#fafafa', borderBottom: '1px solid #eaeaea', textAlign: 'left' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: '#666' }}>Subject</th>
              <th style={{ padding: '16px', fontWeight: 600, color: '#666', textAlign: 'center' }}>Q1</th>
              <th style={{ padding: '16px', fontWeight: 600, color: '#666', textAlign: 'center' }}>Q2</th>
              <th style={{ padding: '16px', fontWeight: 600, color: '#666', textAlign: 'center' }}>Q3</th>
              <th style={{ padding: '16px', fontWeight: 600, color: '#666', textAlign: 'center' }}>Q4</th>
              <th style={{ padding: '16px', fontWeight: 600, color: '#111', textAlign: 'center' }}>Final</th>
            </tr>
          </thead>
          <tbody>
            {subjects.slice(0, 5).map((sub) => {
              const finalGrade = calculateFinal(sub.id);
              const isPassing = finalGrade !== '-' && parseInt(finalGrade) >= 75;
              
              return (
                <tr key={sub.id} style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '16px', fontWeight: 500, color: '#111' }}>{sub.name}</td>
                  <td style={{ padding: '16px', textAlign: 'center' }}>
                    <input 
                      type="text" 
                      value={grades[sub.id]?.q1 || ''} 
                      onChange={(e) => handleGradeChange(sub.id, 'q1', e.target.value)}
                      placeholder="--" 
                      maxLength={3}
                      style={{ width: '40px', textAlign: 'center', border: '1px solid #ddd', borderRadius: '4px', padding: '4px', fontSize: '14px' }} 
                    />
                  </td>
                  <td style={{ padding: '16px', textAlign: 'center' }}>
                    <input 
                      type="text" 
                      value={grades[sub.id]?.q2 || ''} 
                      onChange={(e) => handleGradeChange(sub.id, 'q2', e.target.value)}
                      placeholder="--" 
                      maxLength={3}
                      style={{ width: '40px', textAlign: 'center', border: '1px solid #ddd', borderRadius: '4px', padding: '4px', fontSize: '14px' }} 
                    />
                  </td>
                  <td style={{ padding: '16px', textAlign: 'center' }}>
                    <input 
                      type="text" 
                      value={grades[sub.id]?.q3 || ''} 
                      onChange={(e) => handleGradeChange(sub.id, 'q3', e.target.value)}
                      placeholder="--" 
                      maxLength={3}
                      style={{ width: '40px', textAlign: 'center', border: '1px solid #ddd', borderRadius: '4px', padding: '4px', fontSize: '14px' }} 
                    />
                  </td>
                  <td style={{ padding: '16px', textAlign: 'center' }}>
                    <input 
                      type="text" 
                      value={grades[sub.id]?.q4 || ''} 
                      onChange={(e) => handleGradeChange(sub.id, 'q4', e.target.value)}
                      placeholder="--" 
                      maxLength={3}
                      style={{ width: '40px', textAlign: 'center', border: '1px solid #ddd', borderRadius: '4px', padding: '4px', fontSize: '14px' }} 
                    />
                  </td>
                  <td style={{ padding: '16px', textAlign: 'center', fontWeight: 700, color: finalGrade !== '-' ? (isPassing ? '#2e7d32' : '#d32f2f') : '#0d47a1' }}>
                    {finalGrade}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div style={{ padding: '16px', background: '#fafafa', borderTop: '1px solid #eaeaea', textAlign: 'right' }}>
          <button style={{ padding: '8px 16px', background: '#111', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>
            Save Grades
          </button>
        </div>
      </div>
    </div>
  );
}
