"use client";

import { useState, useTransition } from "react";
import DataTable from "@/components/DataTable";
import Badge from "@/components/Badge";
import { overrideAttendance } from "@/app/actions/attendance";

export default function AttendanceClient({ 
  records, 
  selectedDate 
}: { 
  records: any[], 
  selectedDate: string 
}) {
  const [selectedRecord, setSelectedRecord] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();

  const formatTime = (isoString: string) => {
    if (!isoString) return <span style={{color: '#999'}}>—</span>;
    return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getStatusBadge = (status: string | null) => {
    if (!status) return <Badge variant="draft">NO RECORD</Badge>;
    if (status === "PRESENT") return <Badge variant="approved">PRESENT</Badge>;
    if (status === "LATE") return <Badge variant="rejected" style={{ backgroundColor: '#fff3e0', color: '#e65100', border: '1px solid #ffe0b2' }}>LATE</Badge>;
    if (status === "ABSENT") return <Badge variant="rejected">ABSENT</Badge>;
    if (status === "ONLINE") return <Badge variant="submitted" style={{ backgroundColor: '#e3f2fd', color: '#0d47a1', border: '1px solid #90caf9' }}>ONLINE</Badge>;
    return <Badge variant="draft">{status}</Badge>;
  };

  const columns = [
    { header: "STUDENT NAME", accessor: "studentName" as const },
    { header: "CLASS", accessor: (row: any) => `${row.gradeLevel} - ${row.section}` },
    { 
      header: "STATUS", 
      accessor: (row: any) => getStatusBadge(row.status)
    },
    { header: "TIME IN", accessor: (row: any) => formatTime(row.timeIn) },
    { header: "TIME OUT", accessor: (row: any) => formatTime(row.timeOut) },
    { header: "REMARKS", accessor: (row: any) => row.remarks || <span style={{color: '#ccc'}}>-</span> },
    { 
      header: "", 
      accessor: (row: any) => (
        <button 
          onClick={() => setSelectedRecord(row)}
          style={{ background: 'none', border: 'none', color: '#111', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
        >
          EDIT
        </button>
      ),
      align: "right" as const
    }
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await overrideAttendance(formData);
      setSelectedRecord(null);
    });
  };

  return (
    <>
      <DataTable 
        data={records} 
        columns={columns} 
        keyExtractor={(row) => row.studentId} 
      />

      {selectedRecord && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
        }}>
          <div style={{
            background: '#fff', borderRadius: '12px', padding: '32px',
            width: '100%', maxWidth: '400px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            position: 'relative'
          }}>
            <button 
              onClick={() => setSelectedRecord(null)}
              style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '20px', color: '#666', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              &times;
            </button>
            
            <h2 style={{ marginBottom: '4px', fontSize: '20px', fontWeight: 600, color: '#111' }}>
              Override Attendance
            </h2>
            <p style={{ marginBottom: '24px', fontSize: '13px', color: '#666' }}>
              {selectedRecord.studentName} ({selectedRecord.gradeLevel} - {selectedRecord.section})
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input type="hidden" name="studentId" value={selectedRecord.studentId} />
              <input type="hidden" name="date" value={selectedDate} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#111' }}>Status</label>
                <select name="status" defaultValue={selectedRecord.status || "ABSENT"} style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', backgroundColor: '#fff' }} disabled={isPending}>
                  <option value="PRESENT">Present (Green)</option>
                  <option value="LATE">Late (Yellow)</option>
                  <option value="ABSENT">Absent (Red)</option>
                  <option value="ONLINE">Online Learner (Blue)</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#111' }}>Remarks</label>
                <textarea 
                  name="remarks" 
                  defaultValue={selectedRecord.remarks || ''}
                  placeholder="e.g. Excused, internet issues, left early..." 
                  rows={3}
                  style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', resize: 'none' }} 
                  disabled={isPending}
                />
              </div>

              <button type="submit" style={{ marginTop: '8px', padding: '10px', background: '#111', color: 'white', border: 'none', borderRadius: '6px', fontSize: '14px', fontWeight: 500, cursor: 'pointer', opacity: isPending ? 0.7 : 1 }} disabled={isPending}>
                {isPending ? 'Saving...' : 'Save Override'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
