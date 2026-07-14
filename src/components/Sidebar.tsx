"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Sidebar.module.css";
import { logout } from "@/app/actions/auth";

export interface NavItem {
  label: string;
  href: string;
}

interface SidebarProps {
  roleTitle: string;
  userName: string;
  userInitials: string;
  navItems: NavItem[];
}

export default function Sidebar({ roleTitle, userName, userInitials, navItems }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <div className={styles.logoBadge}>DLL</div>
        <div className={styles.brandText}>
          <span className={styles.brandName}>Ledger</span>
          <span className={styles.brandSub}>DAILY LESSON LOG</span>
        </div>
      </div>
      
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href} className={styles.navItemWrapper}>
                <Link 
                  href={item.href} 
                  className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.footer}>
        <div className={styles.avatar}>{userInitials}</div>
        <div className={styles.userInfo}>
          <span className={styles.userName}>{userName}</span>
          <span className={styles.userRole}>{roleTitle}</span>
        </div>
        <form action={logout}>
          <button type="submit" className={styles.logoutBtn} title="Log out">
            &rarr;
          </button>
        </form>
      </div>
    </aside>
  );
}
