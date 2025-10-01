import { useMemo, useState } from 'react'
import './App.css'

const ROLES = ['manager', 'engineer', 'client', 'vendor']

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects', roles: ROLES },
  { id: 'documents', label: 'Documents / Drawings', roles: ROLES },
  { id: 'finance', label: 'Finance / Procurement', roles: ['manager', 'client', 'vendor'] },
  { id: 'ai', label: 'AI / Risk Alerts', roles: ['manager', 'client'] },
  { id: 'reports', label: 'Reports', roles: ROLES },
  { id: 'messages', label: 'Messages / Chat', roles: ROLES },
  { id: 'settings', label: 'Settings', roles: ROLES },
]

function roleCanSee(itemId, role) {
  const item = NAV_ITEMS.find(i => i.id === itemId)
  if (!item) return false
  return item.roles.includes(role)
}

function Header({ role, onRoleChange }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo">P</div>
        <span>Projexa</span>
      </div>
      <div className="header-actions">
        <button className="icon-btn" title="Notifications">🔔</button>
        <select value={role} onChange={(e) => onRoleChange(e.target.value)} aria-label="Role">
          {ROLES.map(r => (<option key={r} value={r}>{r}</option>))}
        </select>
        <button className="icon-btn" title="Settings">⚙️</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 999, background: '#fff', color: '#035096', display: 'grid', placeItems: 'center', fontWeight: 700 }}>U</div>
          <span style={{ fontSize: 12, opacity: .9 }}>{role}</span>
        </div>
      </div>
    </header>
  )
}

function Sidebar({ role }) {
  const visible = useMemo(() => NAV_ITEMS.filter(i => i.roles.includes(role)), [role])
  return (
    <aside className="sidebar">
      <div className="nav-section">Navigation</div>
      <nav className="nav">
        {visible.map(item => (
          <a key={item.id} className="nav-item" href="#">
            <span>•</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </aside>
  )
}

function Panel({ title, children }) { return (
  <section className="panel">
    <h3>{title}</h3>
    {children}
  </section>
) }

function ProjectOverview() {
  return (
    <Panel title="Project Overview">
      <div className="kpi">
        <span className="badge">On Track</span>
        <div style={{ flex: 1 }} />
        <div>Milestones: 3/3</div>
        <div style={{ width: 12 }} />
        <div>Due in 7 days</div>
      </div>
      <div style={{ height: 10 }} />
      <div style={{ height: 10, background: '#e2e8f0', borderRadius: 999 }}>
        <div style={{ width: '72%', height: '100%', background: 'var(--color-primary)', borderRadius: 999 }} />
      </div>
    </Panel>
  )
}

function TasksMilestones() {
  return (
    <Panel title="Tasks / Milestones">
      <div className="cards">
        <div>Design HVAC system — Jun 12</div>
        <div>Procure equipment — Jul 1</div>
        <div>Install ductwork — Jul 20</div>
      </div>
    </Panel>
  )
}

function ProgressUpload() {
  return (
    <Panel title="Progress Upload / Site Updates">
      <input type="file" multiple />
      <div style={{ height: 8 }} />
      <textarea placeholder="Update notes..." style={{ width: '100%', minHeight: 80 }} />
      <div style={{ height: 8 }} />
      <button style={{ background: 'var(--color-primary)', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: 8 }}>Upload</button>
    </Panel>
  )
}

function FinancialSnapshot() {
  return (
    <Panel title="Financial Snapshot">
      <div className="row">
        <div>
          <div style={{ height: 120, display: 'flex', alignItems: 'end', gap: 16 }}>
            <div style={{ width: 36, height: 100, background: 'var(--color-primary)', borderRadius: 6 }} />
            <div style={{ width: 36, height: 72, background: '#57a0d9', borderRadius: 6 }} />
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>Budget vs Actual</div>
        </div>
        <div>
          <div>Expenses to date</div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>$900K</div>
        </div>
      </div>
    </Panel>
  )
}

function ProcurementRequests() {
  return (
    <Panel title="Procurement / Vendor Requests">
      <div className="cards">
        <div>AHU order #124 awaiting approval</div>
        <div>Duct material PO sent to Vendor X</div>
      </div>
    </Panel>
  )
}

function AIRiskAlerts() {
  return (
    <Panel title="AI Risk Alerts">
      <div className="cards">
        <div>Delay prediction: Possible 2-week delay</div>
        <div>Resource shortage: Skilled labor</div>
      </div>
    </Panel>
  )
}

function RecentActivity() {
  return (
    <Panel title="Recent Activity / Notifications">
      <div className="cards">
        <div>Blueprints progress report uploaded</div>
        <div>Task assigned: Install ductwork</div>
        <div>Approval requested: Vendor invoice</div>
        <div>New message from client</div>
      </div>
    </Panel>
  )
}

function DocumentsPanel() {
  return (
    <Panel title="Documents / File Management">
      <div className="cards">
        <div>Blueprints</div>
        <div>Contract</div>
        <div>Permits</div>
      </div>
    </Panel>
  )
}

function MessagesPanel() {
  return (
    <Panel title="Messages / Chat Panel">
      <div className="cards">
        <div>Sure, I'll send them over shortly</div>
      </div>
    </Panel>
  )
}

function QuickActions() {
  return (
    <Panel title="Quick Actions / Shortcuts">
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button style={{ border: '1px solid var(--color-border)', padding: '8px 12px', borderRadius: 8 }}>Add Task</button>
        <button style={{ border: '1px solid var(--color-border)', padding: '8px 12px', borderRadius: 8 }}>Upload Report</button>
        <button style={{ border: '1px solid var(--color-border)', padding: '8px 12px', borderRadius: 8 }}>Approve Invoice</button>
      </div>
    </Panel>
  )
}

function Footer() {
  return (
    <div className="footer">v0.1.0 · © 2025 Projexa · Support</div>
  )
}

function App() {
  const [role, setRole] = useState('manager')

  const can = (panel) => {
    const rules = {
      ProjectOverview: ['manager', 'engineer', 'client', 'vendor'],
      TasksMilestones: ['manager', 'engineer'],
      ProgressUpload: ['engineer'],
      FinancialSnapshot: ['manager', 'client'],
      ProcurementRequests: ['manager', 'vendor'],
      AIRiskAlerts: ['manager', 'client'],
      RecentActivity: ['manager', 'engineer', 'client', 'vendor'],
      DocumentsPanel: ['manager', 'engineer', 'client', 'vendor'],
      MessagesPanel: ['manager', 'engineer', 'client', 'vendor'],
      QuickActions: ['manager', 'engineer']
    }
    return rules[panel]?.includes(role)
  }

  return (
    <div className="app-shell">
      <Header role={role} onRoleChange={setRole} />
      <Sidebar role={role} />
      <main className="main">
        <div className="grid">
          <div className="cards">
            <ProjectOverview />
            {can('AIRiskAlerts') && <AIRiskAlerts />}
            {can('DocumentsPanel') && <DocumentsPanel />}
          </div>
          <div className="cards">
            {can('TasksMilestones') && <TasksMilestones />}
            {can('RecentActivity') && <RecentActivity />}
            {can('QuickActions') && <QuickActions />}
          </div>
          <div className="cards">
            {can('FinancialSnapshot') && <FinancialSnapshot />}
            {can('ProcurementRequests') && <ProcurementRequests />}
            {can('ProgressUpload') && <ProgressUpload />}
            {can('MessagesPanel') && <MessagesPanel />}
          </div>
        </div>
        <Footer />
      </main>
    </div>
  )
}

export default App
