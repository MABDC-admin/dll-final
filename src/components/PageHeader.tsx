import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  portal: string;
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}

export default function PageHeader({ portal, title, subtitle, action }: PageHeaderProps) {
  return (
    <div className={styles.headerContainer}>
      <div className={styles.titleSection}>
        <span className={styles.portal}>{portal}</span>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
      {action && <div className={styles.actionSection}>{action}</div>}
    </div>
  );
}
