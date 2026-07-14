import PageHeader from "@/components/PageHeader";
import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import Link from "next/link";
import AttendanceClient from "./AttendanceClient";

export default async function TeacherAttendancePage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const user = await requireRole("TEACHER");
  const params = await searchParams;

  // Default to today local
  const today = new Date().toLocaleDateString('en-CA');
  const selectedDate = params.date || today;

  // Get ALL students in the teacher's assigned classes, LEFT JOIN with attendance
  const records = db.prepare(`
    SELECT 
      s.id as studentId, 
      s.name as studentName, 
      g.gradeLevel, 
      g.section,
      a.id as attendanceId,
      a.timeIn,
      a.timeOut,
      a.status,
      a.remarks
    FROM Student s
    JOIN GradeSection g ON s.gradeSectionId = g.id
    JOIN SubjectAssignment sa ON g.id = sa.gradeSectionId
    LEFT JOIN Attendance a ON s.id = a.studentId AND a.date = ?
    WHERE sa.teacherId = ?
    GROUP BY s.id
    ORDER BY g.gradeLevel ASC, g.section ASC, s.name ASC
  `).all(selectedDate, user.id) as any[];

  const actionButton = (
    <Link 
      href="/kiosk" 
      target="_blank"
      style={{ padding: '8px 16px', background: '#111', color: 'white', borderRadius: '6px', fontSize: '13px', fontWeight: 500, textDecoration: 'none' }}
    >
      Launch Kiosk &#8599;
    </Link>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
      <PageHeader 
        portal="CLASSROOM"
        title="Daily Attendance & Remarks"
        subtitle={`Monitoring attendance for ${selectedDate}. You only see logs for students in your assigned classes.`}
        action={actionButton}
      />
      
      <div style={{ background: '#fff', border: '1px solid #eaeaea', borderRadius: '12px', overflow: 'hidden' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #eaeaea', display: 'flex', gap: '16px', alignItems: 'center', background: '#fafafa' }}>
          <form style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <label style={{ fontSize: '13px', fontWeight: 600, color: '#111' }}>Date:</label>
            <input 
              type="date" 
              name="date" 
              defaultValue={selectedDate}
              style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px' }}
            />
            <button type="submit" style={{ padding: '6px 12px', background: '#eee', border: '1px solid #ddd', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>View</button>
          </form>
        </div>
        
        {records.length > 0 ? (
          <AttendanceClient records={records} selectedDate={selectedDate} />
        ) : (
          <div style={{ padding: '64px 32px', textAlign: 'center', color: '#666' }}>
            <div style={{ fontSize: '32px', marginBottom: '16px' }}>📭</div>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111', marginBottom: '8px' }}>No Students Enrolled</h3>
            <p style={{ fontSize: '14px' }}>There are no students enrolled in your assigned classes yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
