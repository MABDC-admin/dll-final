"use client";

import { useState } from "react";
import styles from "./Schedule.module.css";

export default function ScheduleGrid({ assignments, students, colors }: { assignments: any[], students: any[], colors: any[] }) {
  const [selectedClass, setSelectedClass] = useState<any | null>(null);

  const getClassesForDay = (dayChar: string) => {
    return assignments.filter(a => {
      if (a.daysOfWeek === 'Daily') return true;
      if (a.daysOfWeek === 'M,W,F' && (dayChar === 'M' || dayChar === 'W' || dayChar === 'F')) return true;
      if (a.daysOfWeek === 'T,Th' && (dayChar === 'T' || dayChar === 'Th')) return true;
      if (a.daysOfWeek === 'M,T,W,Th,F') return true;
      return a.daysOfWeek.includes(dayChar);
    });
  };

  const days = [
    { name: "Monday", char: "M" },
    { name: "Tuesday", char: "T" },
    { name: "Wednesday", char: "W" },
    { name: "Thursday", char: "Th" },
    { name: "Friday", char: "F" }
  ];

  const getClassStudents = (gradeSectionId: string) => {
    return students.filter(s => s.gradeSectionId === gradeSectionId);
  };

  return (
    <>
      <div className={styles.calendarGrid}>
        {days.map((day) => {
          const dayClasses = getClassesForDay(day.char);
          
          return (
            <div key={day.name} className={styles.dayColumn}>
              <div className={styles.dayHeader}>
                {day.name}
              </div>
              <div className={styles.dayClasses}>
                {dayClasses.map((cls, idx) => {
                  const colorIndex = cls.subjectId.charCodeAt(0) % colors.length;
                  const color = colors[colorIndex];

                  return (
                    <div 
                      key={`${cls.id}-${day.char}`} 
                      className={styles.classCard}
                      onClick={() => setSelectedClass(cls)}
                      style={{
                        backgroundColor: color.bg,
                        borderColor: color.border,
                        color: color.text,
                        cursor: 'pointer'
                      }}
                    >
                      <div className={styles.classTime}>
                        {cls.startTime} - {cls.endTime}
                      </div>
                      <div className={styles.subjectName}>{cls.subjectName}</div>
                      <div className={styles.classMeta}>
                        {cls.gradeLevel} - Sec {cls.section}
                      </div>
                    </div>
                  )
                })}
                {dayClasses.length === 0 && (
                  <div className={styles.emptyState}>No classes scheduled.</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {selectedClass && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
        }}>
          <div style={{
            background: '#fff', borderRadius: '12px', padding: '32px',
            width: '100%', maxWidth: '500px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            position: 'relative', maxHeight: '80vh', display: 'flex', flexDirection: 'column'
          }}>
            <button 
              onClick={() => setSelectedClass(null)}
              style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '20px', color: '#666', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              &times;
            </button>
            <h2 style={{ marginBottom: '4px', fontSize: '20px', fontWeight: 600, color: '#111' }}>
              {selectedClass.gradeLevel} - Section {selectedClass.section}
            </h2>
            <p style={{ marginBottom: '24px', fontSize: '13px', color: '#666' }}>
              {selectedClass.subjectName} • {selectedClass.daysOfWeek} {selectedClass.startTime} - {selectedClass.endTime}
            </p>
            
            <div style={{ flex: 1, overflowY: 'auto', border: '1px solid #eaeaea', borderRadius: '8px' }}>
              {getClassStudents(selectedClass.gradeSectionId).length > 0 ? (
                <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                  {getClassStudents(selectedClass.gradeSectionId).map((student, i) => (
                    <li key={student.id} style={{ 
                      padding: '12px 16px', 
                      borderBottom: '1px solid #eaeaea',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: i % 2 === 0 ? '#fff' : '#fafafa'
                    }}>
                      <span style={{ fontSize: '14px', fontWeight: 500, color: '#111' }}>{student.name}</span>
                      {student.lrn && <span style={{ fontSize: '12px', color: '#888' }}>LRN: {student.lrn}</span>}
                    </li>
                  ))}
                </ul>
              ) : (
                <div style={{ padding: '32px', textAlign: 'center', color: '#888', fontSize: '13px' }}>
                  No students enrolled in this section yet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
