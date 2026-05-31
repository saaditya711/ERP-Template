import React from 'react';
import { BarChart, DonutChart, LineChart } from '../components/Charts';
import { CHART_MONTHLY, ENQ_BY_COURSE } from '../lib/sampleData';

const FEE_TREND = [
  { label: 'Jan', value: 420000 }, { label: 'Feb', value: 380000 },
  { label: 'Mar', value: 510000 }, { label: 'Apr', value: 460000 },
  { label: 'May', value: 590000 }, { label: 'Jun', value: 620000 },
];

const DEPT_STAFF = [
  { label: 'Academics', value: 48 },
  { label: 'Admin',     value: 22 },
  { label: 'Finance',   value: 14 },
  { label: 'IT',        value: 10 },
  { label: 'Security',  value: 18 },
  { label: 'Housekeep', value: 12 },
];

const GENDER = [
  { label: 'Male',   value: 1540, color: '#1a56db' },
  { label: 'Female', value: 1207, color: '#db2777' },
  { label: 'Other',  value: 100,  color: '#7c3aed' },
];

export default function ChartsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">📊 Monthly Admissions</div>
          </div>
          <BarChart data={CHART_MONTHLY.slice(0, 8)} height={200} />
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">🍩 Enquiries by Course</div>
          </div>
          <DonutChart data={ENQ_BY_COURSE} />
        </div>
      </div>

      {/* Row 2 */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">📈 Fee Collection Trend (₹)</div>
        </div>
        <LineChart data={FEE_TREND} height={220} color="#059669" />
      </div>

      {/* Row 3 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">👥 Staff by Department</div>
          </div>
          <BarChart data={DEPT_STAFF} height={180} color="#7c3aed" />
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">⚧ Student Gender Distribution</div>
          </div>
          <DonutChart data={GENDER} />
        </div>
      </div>
    </div>
  );
}
