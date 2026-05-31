import React from 'react';
import { DataTable } from '../components/FormControls';
import { sampleStudents } from '../lib/sampleData';

const COLUMNS = [
  { key: 'rollNo',   title: 'Roll No',      width: 100 },
  { key: 'name',     title: 'Student Name'              },
  { key: 'class',    title: 'Class',        width: 80  },
  { key: 'joinDate', title: 'Joined',       width: 110 },
  {
    key: 'score', title: 'Score', width: 80,
    render: v => <strong>{v}%</strong>,
  },
  {
    key: 'fee', title: 'Fee Status', width: 120,
    render: v => (
      <span className={`badge badge-${v === 'Paid' ? 'success' : 'danger'}`}>{v}</span>
    ),
  },
  {
    key: 'status', title: 'Status', width: 100,
    render: v => (
      <span className={`badge badge-${v === 'Active' ? 'info' : 'neutral'}`}>{v}</span>
    ),
  },
];

export default function StudentManagement() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">🎓 Student Records</div>
          <div className="card-subtitle">All enrolled students</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-sm btn-outline">⬇ Export</button>
          <button className="btn btn-sm btn-primary">+ Add Student</button>
        </div>
      </div>

      <DataTable
        columns={COLUMNS}
        data={sampleStudents}
        caption
        pageSize={8}
        actions={row => (
          <>
            <button className="btn btn-sm btn-ghost" title="Edit">✏</button>
            <button className="btn btn-sm btn-ghost" title="Delete" style={{ color: 'var(--danger)' }}>🗑</button>
          </>
        )}
      />
    </div>
  );
}
