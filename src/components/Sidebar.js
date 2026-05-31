import React, { useEffect } from 'react';
import { NAV } from '../App';
import { AuthStore } from '../lib/auth';

export default function Sidebar({ activePage, onNavigate, isOpen, onClose }) {
  // Close sidebar on ESC key
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleNav = (id) => {
    onNavigate(id);
    onClose(); // auto-close on mobile after navigation
  };

  return (
    <>
      {/* Dark overlay — only visible on mobile when sidebar is open */}
      <div
        className={`sidebar-overlay${isOpen ? ' visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`sidebar${isOpen ? ' open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-logo">
          <h1>EduERP Pro</h1>
          <span>Education Management System</span>
        </div>

        <nav className="sidebar-nav">
          {NAV.map(section => (
            <div key={section.section}>
              <div className="nav-section">{section.section}</div>
              {section.items.map(item => (
                <div
                  key={item.id}
                  className={`nav-item${activePage === item.id ? ' active' : ''}`}
                  onClick={() => handleNav(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && handleNav(item.id)}
                >
                  <span className="icon">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="avatar">AS</div>
            <div className="user-info">
              <p>Admin Sharma</p>
              <span>Super Admin</span>
            </div>
          </div>
          <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
            <button className="btn btn-sm btn-ghost" style={{ flex: 1, fontSize: 11 }}>
              ⚙ Settings
            </button>
            <button
              className="btn btn-sm btn-ghost"
              style={{ flex: 1, fontSize: 11 }}
              onClick={() => { AuthStore.clearToken(); window.location.reload(); }}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
