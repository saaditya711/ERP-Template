import React, { useState, useCallback } from 'react';
import { AuthStore } from './lib/auth';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import StudentManagement from './pages/StudentManagement';
import LeadManagement from './pages/LeadManagement';
import ChartsPage from './pages/ChartsPage';
import FormControlsDemo from './pages/FormControlsDemo';
import PlaceholderPage from './pages/PlaceholderPage';
import './styles/global.css';

export const NAV = [
  {
    section: 'Overview',
    items: [{ id: 'dashboard', label: 'Dashboard', icon: '🏠' }],
  },
  {
    section: 'Academics',
    items: [
      { id: 'students',   label: 'Students',      icon: '🎓' },
      { id: 'classes',    label: 'Classes',        icon: '📚' },
      { id: 'exams',      label: 'Examinations',   icon: '📝' },
    ],
  },
  {
    section: 'CRM',
    items: [
      { id: 'leads',      label: 'Leads & Enquiries', icon: '📋' },
      { id: 'admissions', label: 'Admissions',         icon: '📌' },
    ],
  },
  {
    section: 'HRMS',
    items: [
      { id: 'employees',  label: 'Employees',   icon: '👥' },
      { id: 'payroll',    label: 'Payroll',      icon: '💰' },
      { id: 'attendance', label: 'Attendance',   icon: '📅' },
    ],
  },
  {
    section: 'Reports',
    items: [
      { id: 'charts',  label: 'Charts & Analytics', icon: '📊' },
      { id: 'reports', label: 'Reports',             icon: '📄' },
    ],
  },
  {
    section: 'Dev Tools',
    items: [{ id: 'controls', label: 'UI Controls Demo', icon: '🧩' }],
  },
];

export const PAGE_TITLES = {
  dashboard:  'Dashboard',
  students:   'Student Management',
  leads:      'Lead Management',
  charts:     'Charts & Analytics',
  controls:   'Form Controls Demo',
  classes:    'Classes',
  exams:      'Examinations',
  admissions: 'Admissions',
  employees:  'Employees',
  payroll:    'Payroll',
  attendance: 'Attendance',
  reports:    'Reports',
};

function renderPage(page) {
  switch (page) {
    case 'dashboard': return <Dashboard />;
    case 'students':  return <StudentManagement />;
    case 'leads':     return <LeadManagement />;
    case 'charts':    return <ChartsPage />;
    case 'controls':  return <FormControlsDemo />;
    default:          return <PlaceholderPage page={page} title={PAGE_TITLES[page]} />;
  }
}

export default function App() {
  const [page, setPage]         = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = useCallback(() => setSidebarOpen(o => !o), []);
  const closeSidebar  = useCallback(() => setSidebarOpen(false),   []);

  const handleNavigate = useCallback((id) => {
    setPage(id);
    closeSidebar();
    // Scroll to top on page change (important on mobile)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [closeSidebar]);

  return (
    <div className="erp-root">
      <Sidebar
        activePage={page}
        onNavigate={handleNavigate}
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      <main className="main">
        <Header
          title={PAGE_TITLES[page] || page}
          onMenuToggle={toggleSidebar}
        />
        <div className="content">
          {renderPage(page)}
        </div>
      </main>
    </div>
  );
}
