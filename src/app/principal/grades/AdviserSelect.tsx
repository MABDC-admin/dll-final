"use client";

import { useTransition } from "react";
import { assignAdviser } from "@/app/actions/grades";
import { useRouter } from "next/navigation";

export default function AdviserSelect({ 
  gradeSectionId, 
  currentAdviserId, 
  teachers 
}: { 
  gradeSectionId: string, 
  currentAdviserId: string | null,
  teachers: any[]
}) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value === "UNASSIGNED" ? null : e.target.value;
    startTransition(async () => {
      await assignAdviser(gradeSectionId, value);
      router.refresh();
    });
  };

  return (
    <select 
      value={currentAdviserId || "UNASSIGNED"} 
      onChange={handleChange}
      disabled={isPending}
      style={{
        padding: '6px 12px',
        borderRadius: '6px',
        border: '1px solid #ddd',
        fontSize: '13px',
        background: '#fff',
        opacity: isPending ? 0.5 : 1
      }}
    >
      <option value="UNASSIGNED">-- Select Teacher --</option>
      {teachers.map(t => (
        <option key={t.id} value={t.id}>{t.name}</option>
      ))}
    </select>
  );
}
