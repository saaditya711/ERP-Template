import React from 'react';
import { DataTable } from '../components/FormControls';
import { sampleLeads } from '../lib/sampleData';

const STATUS_COLOR = {
  new: 'info', contacted: 'warning', qualified: 'success', converted: 'success', lost: 'danger',
};

const COLUMNS = [
  { key: 'name',   title: 'Prospect Name'              },
  { key: 'phone',  title: 'Phone',   width: 150        },
  { key: 'course', title: 'Course',  width: 90         },
  { key: 'source', title: 'Source',  width: 120        },
  { key: 'date',   title: 'Date',    width: 110        },
  {
    key: 'status', title: 'Status', width: 120,
    render: v => (
      <span className={`badge badge-${STATUS_COLOR[v] || 'neutral'}`}>
        {v.charAt(0).toUpperCase() + v.slice(1)}
      </span>
    ),
  },
];

export default function LeadManagement() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">📋 Lead & Enquiry Management</div>
          <div className="card-subtitle">Track prospective admissions</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-sm btn-outline">⬇ Export</button>
          <button className="btn btn-sm btn-primary">+ New Lead</button>
        </div>
      </div>

      <DataTable
        columns={COLUMNS}
        data={sampleLeads}
        caption
        pageSize={8}
        actions={row => (
          <>
            <button className="btn btn-sm btn-ghost" title="View">👁</button>
            <button className="btn btn-sm btn-ghost" title="Edit">✏</button>
          </>
        )}
      />
    </div>
  );
}
