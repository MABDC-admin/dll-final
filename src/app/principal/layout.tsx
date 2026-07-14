import Sidebar from "@/components/Sidebar";

export default function PrincipalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems = [
    { label: "Overview", href: "/principal/overview" },
    { label: "Review Queue", href: "/principal/queue" },
    { label: "Grade Levels", href: "/principal/grades" },
    { label: "Subjects", href: "/principal/subjects" },
    { label: "Students", href: "/principal/students" },
    { label: "Analytics", href: "/principal/analytics" },
    { label: "Teachers", href: "/principal/teachers" },
    { label: "Settings", href: "/principal/settings" },
  ];

  return (
    <div className="ledger-container">
      <Sidebar 
        roleTitle="PRINCIPAL" 
        userName="Principal Admin" 
        userInitials="PA"
        navItems={navItems} 
      />
      <main className="ledger-main">
        {children}
      </main>
    </div>
  );
}
