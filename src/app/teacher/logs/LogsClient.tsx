"use client";

import { useState } from "react";
import DataTable from "@/components/DataTable";
import Badge from "@/components/Badge";
import styles from "./Logs.module.css";
import Link from "next/link";

export default function LogsClient({ logs }: { logs: any[] }) {
  const [activeTab, setActiveTab] = useState("ALL");

  const tabs = ["ALL", "DRAFT", "SUBMITTED", "APPROVED", "REJECTED"];

  const filteredLogs = activeTab === "ALL" 
    ? logs 
    : logs.filter(log => log.status === activeTab);

  const columns = [
    { header: "DATE", accessor: "date" as const },
    { header: "SUBJECT", accessor: "subject" as const },
    { header: "TOPIC", accessor: (row: any) => row.topic || <span style={{color: '#999'}}>Draft...</span> },
    { 
      header: "STATUS", 
      accessor: (row: any) => (
        <Badge variant={row.status.toLowerCase()}>{row.status}</Badge>
      ) 
    },
    { header: "FEEDBACK", accessor: (row: any) => row.feedback || <span style={{color: '#999'}}>—</span> },
    { 
      header: "ACTION", 
      accessor: (row: any) => (
        <Link href={`/teacher/editor/${row.id}`} className={styles.actionBtn}>
          OPEN &rarr;
        </Link>
      ),
      align: "right" as const
    }
  ];

  return (
    <div className={styles.content}>
      <div className={styles.tabs}>
        {tabs.map(tab => (
          <button 
            key={tab}
            className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      
      <DataTable 
        data={filteredLogs} 
        columns={columns} 
        keyExtractor={(row) => row.id} 
      />
    </div>
  );
}
