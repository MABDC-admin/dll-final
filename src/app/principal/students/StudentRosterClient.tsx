"use client";

import { useState } from "react";
import DataTable from "@/components/DataTable";
import Link from "next/link";

export default function StudentRosterClient({ students, gradeSections }: { students: any[], gradeSections: any[] }) {
  const [filterClass, setFilterClass] = useState<string>("ALL");

  const filteredStudents = filterClass === "ALL" 
    ? students 
    : students.filter(s => s.gradeSectionId === filterClass);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const columns = [
    { 
      header: "STUDENT", 
      accessor: (row: any) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%', 
            background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '13px', fontWeight: 600, color: '#333', border: '1px solid #d0dbe8'
          }}>
            {getInitials(row.name)}
          </div>
          <span style={{ fontWeight: 600, color: '#111' }}>{row.name}</span>
        </div>
      )
    },
    { header: "LRN", accessor: (row: any) => row.lrn || <span style={{color: '#999'}}>N/A</span> },
    { header: "CLASS", accessor: (row: any) => `${row.gradeLevel} - Sec ${row.section}` },
    { 
      header: "", 
      accessor: (row: any) => (
        <Link href={`/principal/students/${row.id}`} style={{ textDecoration: 'none' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#0d47a1', padding: '6px 12px', background: '#e3f2fd', borderRadius: '30px' }}>
            VIEW PROFILE &rarr;
          </span>
        </Link>
      ),
      align: "right" as const
    }
  ];

  return (
    <div style={{ background: '#fff', border: '1px solid #eaeaea', borderRadius: '12px', overflow: 'hidden' }}>
      <div style={{ padding: '16px 24px', borderBottom: '1px solid #eaeaea', background: '#fafafa', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <label style={{ fontSize: '13px', fontWeight: 600, color: '#111' }}>Filter by Class:</label>
        <select 
          value={filterClass} 
          onChange={(e) => setFilterClass(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '13px', backgroundColor: '#fff', minWidth: '200px', cursor: 'pointer' }}
        >
          <option value="ALL">All Enrolled Students</option>
          {gradeSections.map(g => (
            <option key={g.id} value={g.id}>{g.gradeLevel} - Section {g.section}</option>
          ))}
        </select>
      </div>

      <DataTable 
        data={filteredStudents} 
        columns={columns} 
        keyExtractor={(row) => row.id} 
      />
    </div>
  );
}
