import styles from "./Badge.module.css";

export type BadgeVariant = "approved" | "draft" | "rejected" | "submitted";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export default function Badge({ variant, children, style }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`} style={style}>
      {children}
    </span>
  );
}
