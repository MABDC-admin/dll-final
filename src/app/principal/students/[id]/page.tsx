import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import Link from "next/link";
import Badge from "@/components/Badge";
import StudentProfileTabsClient from "./StudentProfileTabsClient";
import GradeManagementClient from "./GradeManagementClient";

export default async function StudentProfilePage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("PRINCIPAL");

  const { id } = await params;

  const student = db.prepare(`
    SELECT s.*, g.gradeLevel, g.section 
    FROM Student s
    JOIN GradeSection g ON s.gradeSectionId = g.id
    WHERE s.id = ?
  `).get(id) as any;

  if (!student) {
    return <div>Student not found.</div>;
  }

  // Attendance Analytics
  const attendanceLogs = db.prepare(`
    SELECT * FROM Attendance WHERE studentId = ? ORDER BY date DESC
  `).all(id) as any[];

  const presentCount = attendanceLogs.filter(a => a.status === 'PRESENT' || a.status === 'ONLINE').length;
  const lateCount = attendanceLogs.filter(a => a.status === 'LATE').length;
  const absentCount = attendanceLogs.filter(a => a.status === 'ABSENT').length;
  const totalDays = attendanceLogs.length;

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  const getStatusBadge = (status: string) => {
    if (status === "PRESENT") return <Badge variant="approved">PRESENT</Badge>;
    if (status === "LATE") return <Badge variant="rejected" style={{ backgroundColor: '#fff3e0', color: '#e65100', border: '1px solid #ffe0b2' }}>LATE</Badge>;
    if (status === "ABSENT") return <Badge variant="rejected">ABSENT</Badge>;
    if (status === "ONLINE") return <Badge variant="submitted" style={{ backgroundColor: '#e3f2fd', color: '#0d47a1', border: '1px solid #90caf9' }}>ONLINE</Badge>;
    return <Badge variant="draft">{status}</Badge>;
  };

  // Mock Grade Subjects for Demo (We could fetch these from SubjectAssignment)
  const subjects = db.prepare(`SELECT * FROM Subject ORDER BY name ASC`).all() as any[];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600 }}>
        <Link href="/principal/students" style={{ color: '#666', textDecoration: 'none' }}>&larr; Back to Roster</Link>
      </div>

      {/* HEADER: Personal Info */}
      <div style={{ background: '#fff', borderRadius: '16px', padding: '32px', display: 'flex', gap: '24px', alignItems: 'center', border: '1px solid #eaeaea', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
        <div style={{
          width: '96px', height: '96px', borderRadius: '50%', 
          background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '32px', fontWeight: 700, color: '#333', border: '2px solid #d0dbe8'
        }}>
          {getInitials(student.name)}
        </div>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111', margin: '0 0 4px 0' }}>{student.name}</h1>
          <p style={{ fontSize: '15px', color: '#666', margin: 0, fontWeight: 500 }}>
            {student.gradeLevel} - Section {student.section} &nbsp;&bull;&nbsp; LRN: {student.lrn || 'N/A'}
          </p>
        </div>
        <div>
          <button style={{ padding: '10px 20px', background: '#111', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
            Edit Profile
          </button>
        </div>
      </div>

      <StudentProfileTabsClient 
        gradesNode={
          <GradeManagementClient subjects={subjects} studentId={student.id} />
        }
        attendanceNode={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
              <div style={{ background: '#e8f5e9', borderRadius: '12px', padding: '16px', border: '1px solid #c8e6c9', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '24px', fontWeight: 800, color: '#2e7d32' }}>{presentCount}</span>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#388e3c', textTransform: 'uppercase' }}>Present</span>
              </div>
              <div style={{ background: '#fff3e0', borderRadius: '12px', padding: '16px', border: '1px solid #ffe0b2', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '24px', fontWeight: 800, color: '#e65100' }}>{lateCount}</span>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#f57c00', textTransform: 'uppercase' }}>Late</span>
              </div>
              <div style={{ background: '#ffebee', borderRadius: '12px', padding: '16px', border: '1px solid #ffcdd2', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '24px', fontWeight: 800, color: '#c62828' }}>{absentCount}</span>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#d32f2f', textTransform: 'uppercase' }}>Absent</span>
              </div>
              <div style={{ background: '#e3f2fd', borderRadius: '12px', padding: '16px', border: '1px solid #90caf9', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '24px', fontWeight: 800, color: '#1565c0' }}>{attendanceLogs.filter(a => a.status === 'ONLINE').length}</span>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#1976d2', textTransform: 'uppercase' }}>Online</span>
              </div>
            </div>

            <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #eaeaea', overflow: 'hidden', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '16px', borderBottom: '1px solid #eaeaea', background: '#fafafa' }}>
                <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#111' }}>Detailed Attendance History</h3>
              </div>
              
              <div style={{ overflowY: 'auto', maxHeight: '400px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead style={{ position: 'sticky', top: 0, background: '#fff', zIndex: 1, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                    <tr>
                      <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#666', borderBottom: '1px solid #eaeaea' }}>DATE</th>
                      <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#666', borderBottom: '1px solid #eaeaea' }}>TIME IN</th>
                      <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#666', borderBottom: '1px solid #eaeaea' }}>TIME OUT</th>
                      <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#666', borderBottom: '1px solid #eaeaea' }}>STATUS</th>
                      <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#666', borderBottom: '1px solid #eaeaea' }}>REMARKS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceLogs.length > 0 ? (
                      attendanceLogs.map((log: any) => {
                        const formatTime = (isoString: string) => isoString ? new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--';
                        return (
                          <tr key={log.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                            <td style={{ padding: '12px 16px', fontWeight: 600, color: '#111' }}>{log.date}</td>
                            <td style={{ padding: '12px 16px', color: '#444' }}>{formatTime(log.timeIn)}</td>
                            <td style={{ padding: '12px 16px', color: '#444' }}>{formatTime(log.timeOut)}</td>
                            <td style={{ padding: '12px 16px' }}>{getStatusBadge(log.status)}</td>
                            <td style={{ padding: '12px 16px', color: '#666', fontStyle: log.remarks ? 'normal' : 'italic' }}>
                              {log.remarks || 'No remarks'}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={5} style={{ padding: '32px', textAlign: 'center', color: '#999', fontSize: '13px' }}>
                          No attendance records found for this student.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        }
      />
    </div>
  );
}
