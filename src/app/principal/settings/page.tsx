import PageHeader from "@/components/PageHeader";
import { requireRole } from "@/lib/auth";

export default async function SettingsPage() {
  await requireRole("PRINCIPAL");

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <PageHeader 
        portal="ADMINISTRATION"
        title="Settings & Billing"
        subtitle="Manage your school's academic year and view your software subscription status."
      />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* School Year Card */}
        <div style={{ background: '#fff', border: '1px solid #eaeaea', borderRadius: '12px', padding: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111', marginBottom: '8px' }}>Active School Year</h3>
          <p style={{ fontSize: '13px', color: '#666', marginBottom: '16px' }}>This is the default academic year for all new records and enrollments.</p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <select disabled style={{ padding: '10px 16px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', background: '#f5f5f5', color: '#111', fontWeight: 500 }}>
              <option>SY 2026 - 2027</option>
            </select>
            <span style={{ fontSize: '12px', color: '#888' }}>Contact Support to archive and roll over to a new school year.</span>
          </div>
        </div>

        {/* Subscription Card */}
        <div style={{ background: '#fff', border: '1px solid #eaeaea', borderRadius: '12px', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111', marginBottom: '8px' }}>Plan Details</h3>
              <p style={{ fontSize: '13px', color: '#666' }}>You are currently on the Ledger Pro tier for Educational Institutions.</p>
            </div>
            <div style={{ background: '#e8f5e9', color: '#1b5e20', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, border: '1px solid #c8e6c9' }}>
              ACTIVE SUBSCRIPTION
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', padding: '16px', background: '#f9f9f9', borderRadius: '8px', border: '1px solid #eee' }}>
            <div>
              <div style={{ fontSize: '12px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Renewal Date</div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#111' }}>August 1, 2027</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Included Licenses</div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#111' }}>Unlimited Faculty</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
