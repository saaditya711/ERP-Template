import React from 'react';
import { BarChart, DonutChart, LineChart } from '../components/Charts';
import { CHART_MONTHLY, ENQ_BY_COURSE } from '../lib/sampleData';

const STATS = [
  { label: 'Total Students',   value: '2,847', icon: '🎓', change: '+12%', up: true,  bg: '#e8f0fe' },
  { label: 'Active Enquiries', value: '183',   icon: '📋', change: '+8%',  up: true,  bg: '#ecfdf5' },
  { label: 'Fee Collection',   value: '₹48.2L',icon: '💰', change: '+23%', up: true,  bg: '#fffbeb' },
  { label: 'Staff Members',    value: '124',   icon: '👥', change: '-2%',  up: false, bg: '#fef2f2' },
];

const FEE_DEPT = [
  { label: 'B.Tech', value: 18.4 },
  { label: 'MBA',    value: 12.1 },
  { label: 'B.Com',  value: 8.7  },
  { label: 'BCA',    value: 5.2  },
  { label: 'M.Tech', value: 3.8  },
  { label: 'Others', value: 2.1  },
];

export default function Dashboard() {
  return (
    <div>
      {/* Stat cards */}
      <div className="stat-grid" style={{ marginBottom: 20 }}>
        {STATS.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: s.bg }}>{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className={`stat-change ${s.up ? 'stat-up' : 'stat-down'}`}>
              {s.up ? '↑' : '↓'} {s.change} vs last month
            </div>
          </div>
        ))}
      </div>

      {/* Charts — stacks to single column on tablet/mobile via dash-chart-grid class */}
      <div
        className="dash-chart-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: 16,
          marginBottom: 16,
        }}
      >
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">📈 Admission Trend</div>
              <div className="card-subtitle">Monthly admissions this year</div>
            </div>
          </div>
          <LineChart data={CHART_MONTHLY} height={200} />
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">🎯 Enquiries by Course</div>
              <div className="card-subtitle">Current intake</div>
            </div>
          </div>
          <DonutChart data={ENQ_BY_COURSE} />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">📊 Dept-wise Fee Collection (₹ Lakhs)</div>
        </div>
        <BarChart data={FEE_DEPT} height={180} />
      </div>
    </div>
  );
}
