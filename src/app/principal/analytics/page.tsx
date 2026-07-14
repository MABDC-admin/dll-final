import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import styles from "./Analytics.module.css";

export default function AnalyticsPage() {
  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal="INSIGHTS"
        title="Analytics"
        subtitle="Understand submission cadence, subject spread, and approval health across your faculty."
      />
      
      <div className={styles.content}>
        <div className={styles.chartsRow}>
          <div className={styles.chartSection}>
            <h3 className={styles.chartTitle}>Logs by subject</h3>
            <div className={styles.chartPlaceholder}>
              <div className={styles.barChart}>
                <div className={styles.bar} style={{ height: "60%" }}></div>
                <div className={styles.barLabel}>Science</div>
              </div>
            </div>
          </div>
          <div className={styles.chartSection}>
            <h3 className={styles.chartTitle}>Status distribution</h3>
            <div className={styles.chartPlaceholder}>
              <div className={styles.donutChart}></div>
              <div className={styles.legend}>
                <span className={styles.legendItem}><span className={styles.legendColor} style={{ backgroundColor: "var(--color-accent)"}}></span> Approved</span>
                <span className={styles.legendItem}><span className={styles.legendColor} style={{ backgroundColor: "var(--color-primary)"}}></span> Drafts</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.statsRow}>
          <StatCard label="APPROVAL RATE" value="50%" />
          <StatCard label="DRAFTS OPEN" value={1} />
          <StatCard label="IN REVIEW" value={0} />
          <StatCard label="NEEDS REVISION" value={0} />
        </div>
      </div>
    </div>
  );
}
