"use client";

import { useState } from "react";

export default function StudentProfileTabsClient({
  gradesNode,
  attendanceNode
}: {
  gradesNode: React.ReactNode;
  attendanceNode: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<"GRADES" | "ATTENDANCE">("GRADES");

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Tab Navigation */}
      <div style={{ display: 'flex', borderBottom: '1px solid #eaeaea', gap: '32px', marginTop: '16px' }}>
        <button 
          onClick={() => setActiveTab("GRADES")}
          style={{ 
            background: 'none', border: 'none', padding: '0 0 16px 0', fontSize: '15px', fontWeight: 600, cursor: 'pointer',
            color: activeTab === "GRADES" ? '#111' : '#666',
            borderBottom: activeTab === "GRADES" ? '2px solid #111' : '2px solid transparent',
            marginBottom: '-1px'
          }}
        >
          Academic Grades
        </button>
        <button 
          onClick={() => setActiveTab("ATTENDANCE")}
          style={{ 
            background: 'none', border: 'none', padding: '0 0 16px 0', fontSize: '15px', fontWeight: 600, cursor: 'pointer',
            color: activeTab === "ATTENDANCE" ? '#111' : '#666',
            borderBottom: activeTab === "ATTENDANCE" ? '2px solid #111' : '2px solid transparent',
            marginBottom: '-1px'
          }}
        >
          Attendance Analytics
        </button>
      </div>

      {/* Tab Content */}
      <div style={{ minHeight: '400px' }}>
        {activeTab === "GRADES" && gradesNode}
        {activeTab === "ATTENDANCE" && attendanceNode}
      </div>

    </div>
  );
}
