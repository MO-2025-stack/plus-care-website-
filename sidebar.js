// sidebar.js — inject the sidebar into every page
function loadSidebar(activePage) {
  const user = localStorage.getItem('pcUser') || 'User';

  const nav = [
    { href: 'dashboard.html',    label: 'Dashboard',     page: 'dashboard',    icon: dashIcon() },
    { href: 'medications.html',  label: 'Medications',   page: 'medications',  icon: pillIcon() },
    { href: 'appointments.html', label: 'Appointments',  page: 'appointments', icon: calIcon() },
    { href: 'tracking.html',     label: 'Health Tracking',page: 'tracking',    icon: heartIcon() },
    { href: 'reports.html',      label: 'Reports',       page: 'reports',      icon: reportIcon() },
  ];

  const links = nav.map(n => `
    <a href="${n.href}" class="${activePage === n.page ? 'active' : ''}">
      ${n.icon} ${n.label}
    </a>
  `).join('');

  const html = `
    <aside class="sidebar">
      <div class="sidebar-logo">
        <h2>💗 Pulse Care</h2>
        <span>Healthcare Management</span>
      </div>
      <nav class="sidebar-nav">${links}</nav>
      <div class="sidebar-user">
        <div class="user-name">${user}</div>
        <div class="user-role">Patient Account</div>
        <a href="index.html" onclick="localStorage.removeItem('pcUser')">Sign out →</a>
      </div>
    </aside>
  `;

  document.body.insertAdjacentHTML('afterbegin', html);
}

function dashIcon() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`;
}
function pillIcon() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.5 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H20a2 2 0 0 1 2 2v3"/><circle cx="18" cy="18" r="4"/><path d="M15.5 18h5"/></svg>`;
}
function calIcon() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;
}
function heartIcon() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
}
function reportIcon() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`;
}