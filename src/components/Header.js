import React from 'react';

export default function Header({ title, onMenuToggle }) {
  return (
    <header className="header">
      <div className="header-left">
        {/* Hamburger — visible only on tablet/mobile via CSS */}
        <button
          className="hamburger"
          onClick={onMenuToggle}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>

        <div>
          <div className="page-title">{title}</div>
          <div className="breadcrumb">
            <span>Home</span>
            <span>›</span>
            <span>{title}</span>
          </div>
        </div>
      </div>

      <div className="header-right">
        <button className="btn btn-sm btn-ghost avatar-btn" title="Notifications">🔔</button>
        <button className="btn btn-sm btn-ghost avatar-btn" title="Search">🔍</button>
        <div className="avatar">AS</div>
      </div>
    </header>
  );
}
