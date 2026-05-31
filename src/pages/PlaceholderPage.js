import React from 'react';

export default function PlaceholderPage({ title, page }) {
  return (
    <div className="card" style={{ textAlign: 'center', padding: 60 }}>
      <div style={{ fontSize: 44, marginBottom: 16 }}>🚧</div>
      <h2 style={{ fontSize: 18, marginBottom: 8 }}>{title}</h2>
      <p style={{ color: 'var(--text-3)', marginBottom: 20 }}>
        This module is ready to be wired up to your .NET Core API.
      </p>
      <div style={{
        padding: '14px 20px', background: 'var(--surface-2)',
        border: '1px solid var(--border)', borderRadius: 8,
        display: 'inline-block', textAlign: 'left',
      }}>
        <code style={{ fontSize: 12, color: 'var(--text-2)', fontFamily: 'monospace', lineHeight: 1.8 }}>
          GET  /api/{page}<br />
          POST /api/{page}<br />
          Authorization: Bearer {'{'} jwt {'}'}<br />
          Content-Type: application/json
        </code>
      </div>
    </div>
  );
}
