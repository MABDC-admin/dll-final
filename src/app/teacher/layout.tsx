import Sidebar from "@/components/Sidebar";

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems = [
    { label: "Dashboard", href: "/teacher/dashboard" },
    { label: "My Schedule", href: "/teacher/schedule" },
    { label: "My DLLs", href: "/teacher/logs" },
    { label: "Attendance", href: "/teacher/attendance" },
    { label: "Calendar", href: "/teacher/calendar" },
  ];

  return (
    <div className="ledger-container">
      <Sidebar 
        roleTitle="TEACHER" 
        userName="Maria Santos" 
        userInitials="MS"
        navItems={navItems} 
      />
      <main className="ledger-main">
        {children}
      </main>
    </div>
  );
}
