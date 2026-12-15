(function () {
  const D = window.FitmateData;
  if (!D) return;

  const esc = D.escapeHtml;

  const initialSysCfg = D.getSystemConfig();

  const state = {
    theme: D.applyTheme(D.getTheme()),
    session: D.getSession(),
    sidebarExpanded: true,
    mobileMenuOpen: false,
    mastersOpen: true,
    transactionsOpen: false,
    hrOpen: false,
    crmOpen: false,
    reportsOpen: false,
    adminOpen: false,
    activeNav: 'home',
    branchId: 'wukair',
    dateRange: '01–31 Dec 2026',
    customerFilter: 'All',
    searchQuery: '',
    hoveredPointIdx: null,
    hoveredPackage: null,
    attendanceMode: 'all',
    hoveredHeatCell: null,
    expiryView: 'month',
    expiryProduct: 'All Products',
    selectedDay: 17,
    systemConfig: initialSysCfg,
    defaultCurrency: initialSysCfg.defaultCurrency || 'QAR',
    autoRenewalAlert: initialSysCfg.autoRenewalAlert !== false,
    compactTables: !!initialSysCfg.compactTables,
    activeModal: null,
    drilldown: null,
    drillSearch: '',
    drillFromDate: '2026-12-01',
    drillToDate: '2026-12-31',
    drillPage: 1,
    drillPageSize: 10,
    tablePage: 1,
    tablePageSize: 10,
    masterSearch: '',
    masters: D.getMastersData(),
    masterModal: null,
    customers: D.getCustomersData(),
    customerTab: 'ALL',
    customerSearch: '',
    customerProfile: null,
    cameraStream: null,
    cameraFacingMode: 'user',
    invoices: D.getInvoicesData(),
    invoiceModal: null,
    pettyCash: D.getPettyCashData(),
    pettyFromDate: '2026-01-01',
    pettyToDate: '2026-12-31',
    pettyModal: null,
    bankTx: D.getBankTxData(),
    bankModal: null,
    invoiceReturns: D.getInvoiceReturnsData(),
    returnFromDate: '2026-01-01',
    returnToDate: '2026-12-31',
    journals: D.getJournalsData(),
    journalFromDate: '2026-01-01',
    journalToDate: '2026-12-31',
    journalModal: null,
    employees: D.getEmployeesData(),
    staffAttendance: D.getStaffAttendanceData(),
    hrPayrollMonth: 'DEC/2026',
    hrSummaryDept: 'ALL',
    hrDetailsEmpCode: 'ALL',
    hrEmployeeModal: null,
    hrAttendanceModal: null,
    enquiries: D.getEnquiriesData(),
    campaigns: D.getCampaignsData(),
    enqTab: 'ALL',
    enqModal: null,
    msgSegment: 'EXPIRING',
    msgChannel: 'WhatsApp',
    msgTitle: 'December Membership Renewal Reminder',
    msgTemplateId: 'tpl-renewal',
    msgBody: D.MESSAGE_TEMPLATES && D.MESSAGE_TEMPLATES[0] ? D.MESSAGE_TEMPLATES[0].text : '',
    msgSearch: '',
    msgSelectedIds: null,
    tenantConfigs: D.getTenantConfigs(),
    selectedTenantId: (D.getTenantConfigs()[0] && D.getTenantConfigs()[0].id) || 'tenant-eagle-fitness',
    addingTenant: false,
    showEmailSecret: false,
    txListModal: null,
    freezingModal: null,
    invoiceReturnModal: null,
    reportConfigs: {},
    reportActivePrivateId: {},
    reportSearch: {},
    reportCustomView: null,
    reportBuilderState: null,
  };

  state.branchId = state.session.branchId || 'wukair';

  const EDIT_ICON_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';

  const els = {
    headerBranchSelect: document.getElementById('header-branch-select'),
    globalSearchInput: document.getElementById('global-search-input'),
    notificationsBtn: document.getElementById('notifications-btn'),
    notificationsDropdown: document.getElementById('notifications-dropdown'),
    profileMenuBtn: document.getElementById('profile-menu-btn'),
    profileDropdown: document.getElementById('profile-dropdown'),
    headerAvatarSlot: document.getElementById('header-avatar-slot'),
    headerUserName: document.getElementById('header-user-name'),
    dropdownAvatarSlot: document.getElementById('dropdown-avatar-slot'),
    dropdownUserName: document.getElementById('dropdown-user-name'),
    dropdownUserEmail: document.getElementById('dropdown-user-email'),
    dropdownBranchLabel: document.getElementById('dropdown-branch-label'),
    menuProfileBtn: document.getElementById('menu-profile-btn'),
    menuAdminBtn: document.getElementById('menu-admin-btn'),
    menuSignoutBtn: document.getElementById('menu-signout-btn'),
    sidebar: document.getElementById('app-sidebar'),
    sidebarBackdrop: document.getElementById('sidebar-backdrop'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileCloseBtn: document.getElementById('mobile-close-btn'),
    sidebarCollapseBtn: document.getElementById('sidebar-collapse-btn'),
    sidebarCollapseIcon: document.getElementById('sidebar-collapse-icon'),
    sidebarNavTree: document.getElementById('sidebar-nav-tree'),
    sidebarSignoutBtn: document.getElementById('sidebar-signout-btn'),
    brandHomeLink: document.getElementById('brand-home-link'),
    mainViewport: document.getElementById('main-viewport'),
    actionModal: document.getElementById('action-modal'),
    drilldownModal: document.getElementById('drilldown-modal'),
    secondaryModal: document.getElementById('secondary-modal'),
    reportBuilderModal: document.getElementById('report-builder-modal'),
    printModal: document.getElementById('print-modal'),
    reportPopoverLayer: document.getElementById('report-popover-layer'),
    toastBox: document.getElementById('toast-box'),
  };

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toastBox) return;
    els.toastBox.textContent = msg;
    els.toastBox.classList.remove('hidden');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      els.toastBox.classList.add('hidden');
    }, 2600);
  }

  function getBranch() {
    return D.FITMATE_BRANCHES.find((b) => b.id === state.branchId) || D.FITMATE_BRANCHES[0];
  }

  function getSelectedAdminTenant() {
    const list = Array.isArray(state.tenantConfigs) ? state.tenantConfigs : [];
    return list.find((t) => t.id === state.selectedTenantId) || list[0] || null;
  }

  function getActiveTenantConfig(companyName) {
    const list = Array.isArray(state.tenantConfigs) ? state.tenantConfigs : [];
    const target = String(companyName || (getBranch() && getBranch().company) || '').trim().toLowerCase();
    return list.find((t) => String(t.companyName || '').trim().toLowerCase() === target) || list[0] || null;
  }

  function getSnapshot() {
    const base = D.BRANCH_SNAPSHOTS[state.branchId] || D.BRANCH_SNAPSHOTS.wukair;
    const adjusted =
      state.dateRange === '01–30 Nov 2026'
        ? Object.assign({}, base, {
            totalCollection: Math.round(base.totalCollection * 0.91),
            profit: Math.round(base.profit * 0.9),
            newCustomers: Math.max(12, base.newCustomers - 5),
          })
        : Object.assign({}, base);

    const masterTrainers = state.masters && Array.isArray(state.masters.trainers) ? state.masters.trainers : [];
    const baseNames = new Set();
    const mergedTrainers = base.trainers.map((bt) => {
      const m = masterTrainers.find((mt) => mt.name.toUpperCase() === bt.name.toUpperCase());
      baseNames.add(bt.name.toUpperCase());
      return m
        ? Object.assign({}, bt, {
            name: m.name,
            avatar: m.avatar || bt.avatar,
            specialty: m.specialty || bt.specialty,
            shift: m.shift || bt.shift,
            active: m.active !== false,
          })
        : bt;
    }).filter((t) => t.active !== false);

    masterTrainers.forEach((mt) => {
      if (!baseNames.has(mt.name.toUpperCase()) && mt.active !== false) {
        mergedTrainers.push(mt);
      }
    });

    adjusted.trainers = mergedTrainers;
    return adjusted;
  }

  function renderAvatarHtml(avatar, name, sizeClass) {
    const cls = sizeClass ? ' ' + sizeClass : '';
    if (avatar) {
      return '<img src="' + esc(avatar) + '" alt="' + esc(name) + '" referrerpolicy="no-referrer" class="avatar-img' + cls + '" />';
    }
    return '<span class="avatar-fallback' + cls + '">' + esc((name || 'U').slice(0, 1).toUpperCase()) + '</span>';
  }

  function syncTopbarUser() {
    const branch = getBranch();
    if (els.headerAvatarSlot) els.headerAvatarSlot.innerHTML = renderAvatarHtml(state.session.avatar, state.session.name, '');
    if (els.headerUserName) els.headerUserName.textContent = state.session.name;
    if (els.dropdownAvatarSlot) els.dropdownAvatarSlot.innerHTML = renderAvatarHtml(state.session.avatar, state.session.name, 'md');
    if (els.dropdownUserName) els.dropdownUserName.textContent = state.session.name;
    if (els.dropdownUserEmail) els.dropdownUserEmail.textContent = state.session.email;
    if (els.dropdownBranchLabel) els.dropdownBranchLabel.textContent = branch.company + ' · ' + branch.branch;

    if (els.headerBranchSelect) {
      els.headerBranchSelect.innerHTML = D.FITMATE_BRANCHES.map(
        (b) => '<option value="' + esc(b.id) + '"' + (b.id === state.branchId ? ' selected' : '') + '>' + esc(b.company) + ' / ' + esc(b.branch) + '</option>'
      ).join('');
    }
  }

  function renderNotifications() {
    if (!els.notificationsDropdown) return;
    const snap = getSnapshot();
    els.notificationsDropdown.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:8px;border-bottom:1px solid var(--border-soft);">' +
      '  <span style="font-weight:600;color:var(--text-primary);">Branch Alerts</span>' +
      '  <button type="button" id="close-notif-btn" style="border:0;background:transparent;color:var(--text-muted);font-size:14px;">✕</button>' +
      '</div>' +
      '<div style="margin-top:6px;display:flex;flex-direction:column;gap:4px;">' +
      '  <button type="button" id="notif-expiring-btn" class="dropdown-item" style="flex-direction:column;align-items:flex-start;gap:2px;">' +
      '    <span style="font-weight:600;color:var(--text-primary);">' + snap.expiringCount + ' memberships expiring</span>' +
      '    <span style="font-size:11px;color:var(--text-muted);">Review December renewal schedule</span>' +
      '  </button>' +
      '  <button type="button" id="notif-enquiry-btn" class="dropdown-item" style="flex-direction:column;align-items:flex-start;gap:2px;">' +
      '    <span style="font-weight:600;color:var(--text-primary);">' + computeEnquiryStats().openCount + ' pending walk-in enquiries</span>' +
      '    <span style="font-size:11px;color:var(--text-muted);">Open Enquiry List for follow-up</span>' +
      '  </button>' +
      '</div>';

    const closeBtn = document.getElementById('close-notif-btn');
    if (closeBtn) closeBtn.onclick = () => els.notificationsDropdown.classList.add('hidden');
    const expBtn = document.getElementById('notif-expiring-btn');
    if (expBtn) {
      expBtn.onclick = () => {
        els.notificationsDropdown.classList.add('hidden');
        openDrilldown({ type: 'customers', filter: 'EXPIRING' });
      };
    }
    const enqBtn = document.getElementById('notif-enquiry-btn');
    if (enqBtn) {
      enqBtn.onclick = () => {
        els.notificationsDropdown.classList.add('hidden');
        state.activeNav = 'crm-enquiries';
        state.crmOpen = true;
        renderAll();
      };
    }
  }

  const MASTERS_MENU = [
    { id: 'masters-main-category', label: 'Main Category' },
    { id: 'masters-sub-category', label: 'Sub Category' },
    { id: 'masters-packages', label: 'Packages/Items List' },
    { id: 'masters-trainer', label: 'Trainer' },
  ];

  const TRANSACTIONS_MENU = [
    { id: 'tx-customers', label: 'Customers' },
    { id: 'tx-receipt', label: 'Cash/Bank Receipt' },
    { id: 'tx-petty-cash', label: 'Petty Cash' },
    { id: 'tx-bank', label: 'Bank Transactions' },
    { id: 'tx-invoice-return', label: 'Invoice Return' },
    { id: 'tx-journal', label: 'Journal' },
  ];

  const REPORTS_MENU = [
    { id: 'rep-soa', label: 'Statement of Accounts' },
    { id: 'rep-pt', label: 'Personal Training Report' },
    { id: 'rep-package-summary', label: 'Package wise summary Report' },
    { id: 'rep-pnl', label: 'Profit & Loss Report' },
    { id: 'rep-absent', label: 'Absent Report' },
    { id: 'rep-pt-allocation', label: 'Personal Training Allocation' },
  ];

  const HR_MENU = [
    { id: 'hr-employees', label: 'Employee List' },
    { id: 'hr-att-summary', label: 'Attendance Summary' },
    { id: 'hr-att-details', label: 'Attendance Details' },
  ];

  const CRM_MENU = [
    { id: 'crm-enquiries', label: 'Enquiry List' },
    { id: 'crm-messaging', label: 'Bulk WhatsApp' },
  ];

  const ADMIN_MENU = [
    { id: 'admin-profile', label: 'Profile' },
    { id: 'admin-system-config', label: 'System Configuration' },
  ];

  function chevronSvg(open) {
    return open
      ? '<svg class="nav-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'
      : '<svg class="nav-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
  }

  function renderSidebar() {
    if (!els.sidebarNavTree || !els.sidebar) return;
    els.sidebar.classList.toggle('collapsed', !state.sidebarExpanded);
    els.sidebar.classList.toggle('mobile-open', state.mobileMenuOpen);
    if (els.sidebarBackdrop) els.sidebarBackdrop.classList.toggle('hidden', !state.mobileMenuOpen);

    if (els.sidebarCollapseIcon) {
      els.sidebarCollapseIcon.innerHTML = state.sidebarExpanded
        ? '<path d="m15 18-6-6 6-6"/>'
        : '<path d="m9 18 6-6-6-6"/>';
    }

    const isMastersActive = state.activeNav.startsWith('masters-');
    const isTxActive = state.activeNav.startsWith('tx-');
    const isHrActive = state.activeNav.startsWith('hr-');
    const isCrmActive = state.activeNav.startsWith('crm-');
    const isReportsActive = state.activeNav.startsWith('rep-');
    const isAdminActive = state.activeNav.startsWith('admin-');

    function subList(items) {
      return (
        '<div class="nav-submenu">' +
        items
          .map(
            (item) =>
              '<button type="button" class="nav-sub-btn' +
              (state.activeNav === item.id ? ' active' : '') +
              '" data-nav="' +
              esc(item.id) +
              '">' +
              esc(item.label) +
              '</button>'
          )
          .join('') +
        '</div>'
      );
    }

    els.sidebarNavTree.innerHTML =
      '<button type="button" class="nav-btn' +
      (state.activeNav === 'home' ? ' active' : '') +
      '" data-nav="home" title="Home">' +
      '  <span class="nav-btn-left"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg><span class="nav-label">Home</span></span>' +
      '</button>' +
      '<button type="button" class="nav-btn' +
      (isMastersActive ? ' group-active' : '') +
      '" data-group="masters" title="Masters">' +
      '  <span class="nav-btn-left"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg><span class="nav-label">Masters</span></span>' +
      chevronSvg(state.mastersOpen) +
      '</button>' +
      (state.mastersOpen ? subList(MASTERS_MENU) : '') +
      '<button type="button" class="nav-btn' +
      (isTxActive ? ' group-active' : '') +
      '" data-group="tx" title="Transactions">' +
      '  <span class="nav-btn-left"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg><span class="nav-label">Transactions</span></span>' +
      chevronSvg(state.transactionsOpen) +
      '</button>' +
      (state.transactionsOpen ? subList(TRANSACTIONS_MENU) : '') +
      '<button type="button" class="nav-btn' +
      (isHrActive ? ' group-active' : '') +
      '" data-group="hr" title="HR & Staff Attendance">' +
      '  <span class="nav-btn-left"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span class="nav-label">Staff & Attendance</span></span>' +
      chevronSvg(state.hrOpen) +
      '</button>' +
      (state.hrOpen ? subList(HR_MENU) : '') +
      '<button type="button" class="nav-btn' +
      (isCrmActive ? ' group-active' : '') +
      '" data-group="crm" title="Enquiries & CRM">' +
      '  <span class="nav-btn-left"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span class="nav-label">Enquiries & CRM</span></span>' +
      chevronSvg(state.crmOpen) +
      '</button>' +
      (state.crmOpen ? subList(CRM_MENU) : '') +
      '<button type="button" class="nav-btn' +
      (isReportsActive ? ' group-active' : '') +
      '" data-group="reports" title="Reports">' +
      '  <span class="nav-btn-left"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg><span class="nav-label">Reports</span></span>' +
      chevronSvg(state.reportsOpen) +
      '</button>' +
      (state.reportsOpen ? subList(REPORTS_MENU) : '') +
      '<button type="button" class="nav-btn' +
      (isAdminActive ? ' group-active' : '') +
      '" data-group="admin" title="Administration">' +
      '  <span class="nav-btn-left"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg><span class="nav-label">Administration</span></span>' +
      chevronSvg(state.adminOpen) +
      '</button>' +
      (state.adminOpen ? subList(ADMIN_MENU) : '');

    els.sidebarNavTree.querySelectorAll('[data-nav]').forEach(function (btn) {
      btn.onclick = function () {
        state.activeNav = btn.getAttribute('data-nav');
        if (state.activeNav.startsWith('hr-')) state.hrOpen = true;
        if (state.activeNav.startsWith('crm-')) state.crmOpen = true;
        if (state.activeNav.startsWith('admin-')) state.adminOpen = true;
        state.reportCustomView = null;
        state.tablePage = 1;
        state.masterSearch = '';
        state.mobileMenuOpen = false;
        renderAll();
      };
    });

    els.sidebarNavTree.querySelectorAll('[data-group]').forEach(function (btn) {
      btn.onclick = function () {
        if (!state.sidebarExpanded) state.sidebarExpanded = true;
        const g = btn.getAttribute('data-group');
        if (g === 'masters') state.mastersOpen = !state.mastersOpen;
        if (g === 'tx') state.transactionsOpen = !state.transactionsOpen;
        if (g === 'hr') state.hrOpen = !state.hrOpen;
        if (g === 'crm') state.crmOpen = !state.crmOpen;
        if (g === 'reports') state.reportsOpen = !state.reportsOpen;
        if (g === 'admin') state.adminOpen = !state.adminOpen;
        renderSidebar();
      };
    });
  }

  function exportSummaryCsv() {
    const branch = getBranch();
    const snap = getSnapshot();
    const cur = state.defaultCurrency;
    const rows = [
      ['Metric', 'Value'],
      ['Branch', branch.company + ' / ' + branch.branch],
      ['Period', state.dateRange],
      ['Total Collection', cur + ' ' + snap.totalCollection],
      ['Profit', cur + ' ' + snap.profit],
      ['Active Customers', snap.activeCustomers],
      ['New Customers', snap.newCustomers],
      ['Personal Training', cur + ' ' + snap.personalTraining],
      ['Cash in Hand', cur + ' ' + snap.cashInHand],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fitmate-' + branch.id + '-operations.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Operations report exported as CSV.');
  }

  function buildSalesChartSvg(snap) {
    const W = 480;
    const H = 165;
    const padL = 40;
    const padR = 14;
    const padT = 12;
    const padB = 24;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const maxVal = 12000;
    const pts = snap.salesSeries;

    function pt(i, val) {
      const x = padL + (i / (pts.length - 1)) * innerW;
      const y = padT + innerH - (val / maxVal) * innerH;
      return { x: x, y: y };
    }

    const rPath = pts.map((p, i) => (i === 0 ? 'M' : 'L') + ' ' + pt(i, p.renewals).x + ' ' + pt(i, p.renewals).y).join(' ');
    const nPath = pts.map((p, i) => (i === 0 ? 'M' : 'L') + ' ' + pt(i, p.newSales).x + ' ' + pt(i, p.newSales).y).join(' ');
    const rArea = rPath + ' L ' + pt(pts.length - 1, 0).x + ' ' + (padT + innerH) + ' L ' + pt(0, 0).x + ' ' + (padT + innerH) + ' Z';

    const ticks = [0, 3000, 6000, 9000, 12000]
      .map((t) => {
        const y = padT + innerH - (t / maxVal) * innerH;
        return (
          '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="var(--border-soft)" />' +
          '<text x="' + (padL - 6) + '" y="' + (y + 3) + '" text-anchor="end" fill="var(--text-muted)" font-size="9" font-family="var(--font-mono)">' + t.toLocaleString() + '</text>'
        );
      })
      .join('');

    const markers = pts
      .map((p, i) => {
        const rp = pt(i, p.renewals);
        const np = pt(i, p.newSales);
        const hov = state.hoveredPointIdx === i;
        return (
          (i % 2 === 0
            ? '<text x="' + rp.x + '" y="' + (H - 4) + '" text-anchor="middle" fill="var(--text-muted)" font-size="9" font-family="var(--font-mono)">' + esc(p.label) + '</text>'
            : '') +
          '<circle cx="' + rp.x + '" cy="' + rp.y + '" r="' + (hov ? 4.5 : 2.8) + '" fill="#6366F1" />' +
          '<circle cx="' + np.x + '" cy="' + np.y + '" r="' + (hov ? 4.5 : 2.8) + '" fill="#0D9488" />' +
          '<rect x="' + (rp.x - 16) + '" y="' + padT + '" width="32" height="' + innerH + '" fill="transparent" class="sales-hitbox" data-idx="' + i + '" style="cursor:pointer;" />'
        );
      })
      .join('');

    return (
      '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:190px;overflow:visible;">' +
      '  <defs><linearGradient id="renGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6366F1" stop-opacity="0.16"/><stop offset="100%" stop-color="#6366F1" stop-opacity="0"/></linearGradient></defs>' +
      ticks +
      '<path d="' + rArea + '" fill="url(#renGrad)" />' +
      '<path d="' + rPath + '" fill="none" stroke="#6366F1" stroke-width="2.2" />' +
      '<path d="' + nPath + '" fill="none" stroke="#0D9488" stroke-width="2.2" />' +
      markers +
      '</svg>'
    );
  }

  function buildDonutSvg(snap) {
    const radius = 50;
    const circ = 2 * Math.PI * radius;
    let cum = 0;
    const circles = snap.packages
      .map((pkg) => {
        const dash = ((pkg.pct / 100) * circ).toFixed(2) + ' ' + circ.toFixed(2);
        const offset = (-((cum / 100) * circ)).toFixed(2);
        cum += pkg.pct;
        const dimmed = state.hoveredPackage && state.hoveredPackage !== pkg.name;
        const pkgFilter = pkg.name === 'Other' ? '' : pkg.name.toUpperCase();
        return (
          '<circle cx="66" cy="66" r="' + radius + '" fill="transparent" stroke="' + pkg.color + '" stroke-width="18" stroke-dasharray="' + dash + '" stroke-dashoffset="' + offset + '"' +
          ' class="pkg-slice" data-pkg="' + esc(pkg.name) + '" data-pkg-filter="' + esc(pkgFilter) + '" style="cursor:pointer;transition:opacity 0.15s;opacity:' + (dimmed ? '0.35' : '1') + ';" />'
        );
      })
      .join('');

    return (
      '<div style="position:relative;width:144px;height:144px;flex-shrink:0;">' +
      '  <svg viewBox="0 0 132 132" style="width:100%;height:100%;transform:rotate(-90deg);">' + circles + '</svg>' +
      '  <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none;">' +
      '    <span class="font-display tabular-nums" style="font-size:20px;font-weight:700;color:var(--text-primary);">' + snap.activeCustomers + '</span>' +
      '    <span style="font-size:11px;color:var(--text-muted);">Customers</span>' +
      '  </div>' +
      '</div>'
    );
  }

  function paginateRows(rows, page, pageSize) {
    const totalItems = rows.length;
    const size = Math.max(1, Number(pageSize) || 10);
    const totalPages = Math.max(1, Math.ceil(totalItems / size));
    const safePage = Math.min(Math.max(1, Number(page) || 1), totalPages);
    const startIdx = (safePage - 1) * size;
    const endIdx = Math.min(startIdx + size, totalItems);
    return {
      totalItems: totalItems,
      totalPages: totalPages,
      safePage: safePage,
      startIdx: startIdx,
      endIdx: endIdx,
      pageRows: rows.slice(startIdx, endIdx),
    };
  }

  function renderPaginationBar(meta, pageSize, scope) {
    const fromNum = meta.totalItems === 0 ? 0 : meta.startIdx + 1;
    const toNum = meta.endIdx;
    const sizes = [5, 8, 10, 15, 25, 50];

    let startP = Math.max(1, meta.safePage - 2);
    let endP = Math.min(meta.totalPages, startP + 4);
    if (endP - startP < 4) {
      startP = Math.max(1, endP - 4);
    }

    let pageButtons = '';
    for (let p = startP; p <= endP; p++) {
      pageButtons +=
        '<button type="button" class="page-btn' +
        (p === meta.safePage ? ' active' : '') +
        '" data-page-btn="' + esc(scope) + '" data-page-num="' + p + '">' + p + '</button>';
    }

    return (
      '<div class="modal-pagination">' +
      '  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;">' +
      '    <span class="font-mono tabular-nums" style="color:var(--text-muted);">Showing <strong style="color:var(--text-primary);">' + fromNum + '–' + toNum + '</strong> of <strong style="color:var(--text-primary);">' + meta.totalItems + '</strong> entries</span>' +
      '    <label style="display:inline-flex;align-items:center;gap:6px;color:var(--text-muted);">' +
      '      <span>Rows:</span>' +
      '      <select data-page-size-select="' + esc(scope) + '" class="filter-select font-mono" style="height:28px;font-size:11px;padding:0 24px 0 8px;">' +
      sizes.map((s) => '<option value="' + s + '"' + (Number(pageSize) === s ? ' selected' : '') + '>' + s + '</option>').join('') +
      '      </select>' +
      '    </label>' +
      '  </div>' +
      '  <div class="pagination-controls">' +
      '    <button type="button" class="page-btn" data-page-btn="' + esc(scope) + '" data-page-num="1"' + (meta.safePage <= 1 ? ' disabled' : '') + ' title="First page">«</button>' +
      '    <button type="button" class="page-btn" data-page-btn="' + esc(scope) + '" data-page-num="' + (meta.safePage - 1) + '"' + (meta.safePage <= 1 ? ' disabled' : '') + ' title="Previous page">‹</button>' +
      pageButtons +
      '    <button type="button" class="page-btn" data-page-btn="' + esc(scope) + '" data-page-num="' + (meta.safePage + 1) + '"' + (meta.safePage >= meta.totalPages ? ' disabled' : '') + ' title="Next page">›</button>' +
      '    <button type="button" class="page-btn" data-page-btn="' + esc(scope) + '" data-page-num="' + meta.totalPages + '"' + (meta.safePage >= meta.totalPages ? ' disabled' : '') + ' title="Last page">»</button>' +
      '  </div>' +
      '</div>'
    );
  }

  function bindPaginationControls(container, scope, onPageChange, onPageSizeChange) {
    if (!container) return;
    container.querySelectorAll('[data-page-btn="' + scope + '"]').forEach((btn) => {
      btn.onclick = function () {
        const nextPage = Number(btn.getAttribute('data-page-num'));
        if (!Number.isNaN(nextPage)) onPageChange(nextPage);
      };
    });
    const sizeSelect = container.querySelector('[data-page-size-select="' + scope + '"]');
    if (sizeSelect) {
      sizeSelect.onchange = function () {
        const nextSize = Number(sizeSelect.value);
        if (!Number.isNaN(nextSize)) onPageSizeChange(nextSize);
      };
    }
  }

  function isNumericColumn(colName) {
    return /amount|amt|price|debit|credit|balance|refund|share|units|clients|completed|remaining|rate|items|revenue|%/i.test(String(colName || ''));
  }

  const MONTHS_UPPER = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  function toIsoDate(str) {
    if (!str || str === 'N/A') return '';
    const s = String(str).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const m = /^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/.exec(s);
    if (!m) return '';
    const mIdx = MONTHS_UPPER.indexOf(m[2].toUpperCase());
    if (mIdx < 0) return '';
    return m[3] + '-' + String(mIdx + 1).padStart(2, '0') + '-' + String(Number(m[1])).padStart(2, '0');
  }

  function toDisplayDate(iso) {
    if (!iso) return '';
    const s = String(iso).trim();
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return s.toUpperCase();
    const mIdx = Math.max(0, Math.min(11, Number(m[2]) - 1));
    return m[3] + '-' + MONTHS_UPPER[mIdx] + '-' + m[1];
  }

  function addDaysToDisplayDate(displayStr, days) {
    const iso = toIsoDate(displayStr) || '2026-12-13';
    const parts = iso.split('-').map(Number);
    const d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    d.setUTCDate(d.getUTCDate() + Number(days || 0));
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    return toDisplayDate(y + '-' + m + '-' + day);
  }

  function stopCameraStream() {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach(function (t) {
        t.stop();
      });
      state.cameraStream = null;
    }
    const vid = document.getElementById('cp-camera-video');
    if (vid instanceof HTMLVideoElement) {
      vid.srcObject = null;
    }
  }

  function commitCustomers(nextCustomers) {
    state.customers = D.saveCustomersData(nextCustomers);
    renderMainViewport();
    if (state.drilldown) {
      renderDrilldownModal();
    }
  }

  function filterCustomers(filterKey, searchText) {
    const q = (searchText || '').trim().toLowerCase();
    return (state.customers || []).filter(function (c) {
      if (filterKey === 'ACTIVE' && c.status !== 'ACTIVE') return false;
      if (filterKey === 'INACTIVE' && c.status !== 'INACTIVE') return false;
      if (filterKey === 'NEW' && !c.isNew) return false;
      if (filterKey === 'BALANCE' && Number(c.balance || 0) <= 0 && Number(c.ptBalance || 0) <= 0) return false;
      if (filterKey === 'PT' && (!c.trainer || c.trainer === 'N/A')) return false;
      if (filterKey === 'EXPIRING' && !c.isExpiring) return false;
      if (!q) return true;
      return (
        String(c.name || '').toLowerCase().includes(q) ||
        String(c.code || '').toLowerCase().includes(q) ||
        String(c.mobile || '').toLowerCase().includes(q) ||
        String(c.trainer || '').toLowerCase().includes(q) ||
        String(c.qid || '').toLowerCase().includes(q)
      );
    });
  }

  function renderCustomerPhotoCell(c) {
    if (c.avatar) {
      return '<img src="' + esc(c.avatar) + '" alt="' + esc(c.name) + '" referrerpolicy="no-referrer" style="width:28px;height:28px;border-radius:9999px;object-fit:cover;object-position:top;margin:0 auto;display:block;border:1px solid var(--border);" />';
    }
    const initials = (c.name || 'CU').trim().split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
    return '<span class="avatar-fallback" style="width:28px;height:28px;font-size:10px;margin:0 auto;">' + esc(initials || 'CU') + '</span>';
  }

  function renderCustomersTableHtml(pageRows, compactCls, fontSizePx) {
    const fz = fontSizePx || 11;
    return (
      '<table class="data-table' + compactCls + '" style="font-size:' + fz + 'px;">' +
      '  <thead><tr>' +
      '    <th style="width:44px;text-align:center;">Edit</th>' +
      '    <th style="text-align:left;">Registration</th>' +
      '    <th style="text-align:left;">Finger ID</th>' +
      '    <th style="text-align:center;">Photo</th>' +
      '    <th style="text-align:left;">Code#</th>' +
      '    <th style="text-align:left;">Name</th>' +
      '    <th style="text-align:left;">Mobile</th>' +
      '    <th style="text-align:left;">Gender</th>' +
      '    <th style="text-align:right;">Package Amount</th>' +
      '    <th style="text-align:right;">Paid Amount</th>' +
      '    <th style="text-align:right;">Balance</th>' +
      '    <th style="text-align:left;">PT Join</th>' +
      '    <th style="text-align:left;">Trainer</th>' +
      '    <th style="text-align:left;">PT Expiry</th>' +
      '    <th style="text-align:left;">PT Invoice No</th>' +
      '    <th style="text-align:right;">PT Amount</th>' +
      '    <th style="text-align:right;">PT Balance</th>' +
      '    <th style="text-align:left;">Expiry Date</th>' +
      '    <th style="text-align:center;">Status</th>' +
      '  </tr></thead>' +
      '  <tbody>' +
      (pageRows.length === 0
        ? '<tr><td colspan="19" style="text-align:center;padding:28px;color:var(--text-muted);">No matching customers for current filter.</td></tr>'
        : pageRows
            .map(function (c) {
              const statusCls = c.status === 'ACTIVE' ? 'active' : 'inactive';
              return (
                '<tr class="clickable-row" data-open-customer="' + esc(c.id) + '" tabindex="0">' +
                '  <td style="text-align:center;"><button type="button" class="row-edit-btn" title="Open Customer Profile">' + EDIT_ICON_SVG + '</button></td>' +
                '  <td class="font-mono tabular-nums" style="text-align:left;">' + esc(c.registration || '—') + '</td>' +
                '  <td class="font-mono" style="text-align:left;color:var(--text-muted);">' + esc(c.fingerId || '—') + '</td>' +
                '  <td style="text-align:center;">' + renderCustomerPhotoCell(c) + '</td>' +
                '  <td class="font-mono" style="text-align:left;font-weight:600;color:var(--accent);">' + esc(c.code) + '</td>' +
                '  <td style="text-align:left;font-weight:600;">' + esc(c.name) + '</td>' +
                '  <td class="font-mono tabular-nums" style="text-align:left;">' + esc(c.mobile) + '</td>' +
                '  <td style="text-align:left;">' + esc(c.gender || '—') + '</td>' +
                '  <td class="font-mono tabular-nums" style="text-align:right;">' + Number(c.packageAmount || 0).toFixed(2) + '</td>' +
                '  <td class="font-mono tabular-nums" style="text-align:right;">' + Number(c.paidAmount || 0).toFixed(2) + '</td>' +
                '  <td class="font-mono tabular-nums" style="text-align:right;font-weight:600;color:' + (Number(c.balance || 0) > 0 ? 'var(--amber)' : 'inherit') + ';">' + Number(c.balance || 0).toFixed(2) + '</td>' +
                '  <td class="font-mono" style="text-align:left;color:var(--text-muted);">' + esc(c.ptJoin || 'N/A') + '</td>' +
                '  <td style="text-align:left;font-weight:500;">' + esc(c.trainer || 'N/A') + '</td>' +
                '  <td class="font-mono" style="text-align:left;color:var(--text-muted);">' + esc(c.ptExpiry || 'N/A') + '</td>' +
                '  <td class="font-mono" style="text-align:left;color:var(--text-muted);">' + esc(c.ptInvoiceNo || 'N/A') + '</td>' +
                '  <td class="font-mono tabular-nums" style="text-align:right;">' + Number(c.ptAmount || 0).toFixed(2) + '</td>' +
                '  <td class="font-mono tabular-nums" style="text-align:right;">' + Number(c.ptBalance || 0).toFixed(2) + '</td>' +
                '  <td class="font-mono tabular-nums" style="text-align:left;">' + esc(c.expiryDate || '—') + '</td>' +
                '  <td style="text-align:center;white-space:nowrap;">' +
                '    <span class="status-badge ' + statusCls + '">' + esc(c.status || 'ACTIVE') + '</span>' +
                (c.biometricBlocked ? '<span class="status-badge blocked" style="margin-left:4px;">BLOCKED</span>' : '') +
                (Number(c.frozenDays || 0) > 0 ? '<span class="status-badge" style="margin-left:4px;background:rgba(245,158,11,0.14);color:#b45309;">FROZEN</span>' : '') +
                '  </td>' +
                '</tr>'
              );
            })
            .join('')) +
      '  </tbody>' +
      '</table>'
    );
  }

  function exportCustomersCsv(rows, filename) {
    const header = ['Code#', 'Name', 'Mobile', 'Gender', 'Registration', 'Expiry Date', 'Package Amount', 'Paid Amount', 'Balance', 'Trainer', 'Status'];
    const csvRows = [header.join(',')].concat(
      rows.map(function (c) {
        return [
          c.code,
          '"' + String(c.name || '').replace(/"/g, '""') + '"',
          c.mobile,
          c.gender || '',
          c.registration || '',
          c.expiryDate || '',
          Number(c.packageAmount || 0).toFixed(2),
          Number(c.paidAmount || 0).toFixed(2),
          Number(c.balance || 0).toFixed(2),
          c.trainer || 'N/A',
          c.status || 'ACTIVE',
        ].join(',');
      })
    );
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'fitmate-customers.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Customers directory exported as CSV.');
  }

  function renderMainViewport() {
    if (!els.mainViewport) return;
    const branch = getBranch();
    const snap = getSnapshot();
    const cur = state.defaultCurrency;
    const q = state.searchQuery.trim().toLowerCase();
    const filteredTrainers = !q
      ? snap.trainers
      : snap.trainers.filter((t) => t.name.toLowerCase().includes(q) || t.specialty.toLowerCase().includes(q));

    const pageHeading =
      state.activeNav === 'home'
        ? 'Gym Operations'
        : state.activeNav === 'masters-trainer'
        ? 'Trainers'
        : state.activeNav === 'tx-customers'
        ? 'Customers'
        : state.activeNav === 'crm-enquiries'
        ? 'Enquiry List'
        : state.activeNav === 'crm-messaging'
        ? 'Bulk WhatsApp'
        : state.activeNav === 'admin-profile'
        ? 'Profile'
        : state.activeNav === 'admin-system-config'
        ? 'System Configuration'
        : state.activeNav === 'rep-custom' && state.reportCustomView
        ? state.reportCustomView.title
        : (D.SECTION_DATA[state.activeNav] ? D.SECTION_DATA[state.activeNav].title : 'Report');

    let html =
      '<section class="card ops-banner">' +
      '  <div class="ops-banner-art" aria-hidden="true">' +
      '    <img src="/assets/images/fitmate_gym_hero_bg_1797169021371.jpg" alt="" referrerpolicy="no-referrer" />' +
      '    <div class="ops-banner-brand">' +
      '      <div class="font-display" style="font-size:12px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--text-primary);">' + esc(branch.company) + '</div>' +
      '      <div style="font-size:10px;color:var(--text-muted);">' + esc(branch.branch) + '</div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="ops-header-row">' +
      '    <h1 class="page-title">' + esc(pageHeading) + '</h1>' +
      '    <div class="dropdown-anchor">' +
      '      <button type="button" id="quick-actions-btn" class="btn-chip">' +
      '        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>' +
      '        <span>Quick actions</span>' +
      '        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>' +
      '      </button>' +
      '      <div id="quick-actions-menu" class="dropdown-panel left hidden">' +
      '        <button type="button" class="dropdown-item" data-quick="customer">Register New Customer</button>' +
      '        <button type="button" class="dropdown-item" data-quick="enquiry">Log Walk-in Enquiry</button>' +
      '        <button type="button" class="dropdown-item" data-quick="enquiries">View Enquiry List</button>' +
      '        <button type="button" class="dropdown-item" data-quick="messaging">Bulk WhatsApp</button>' +
      '        <button type="button" class="dropdown-item" data-quick="transfer">Record Bank Transfer</button>' +
      '        <button type="button" class="dropdown-item" data-quick="theme">Theme Style Selection</button>' +
      '      </div>' +
      '    </div>' +
      '    <button type="button" id="export-csv-btn" class="btn-chip">' +
      '      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>' +
      '      <span>Export</span>' +
      '    </button>' +
      '  </div>';

    if (state.activeNav === 'home') {
      html +=
        '  <div class="ops-filter-row">' +
        '    <select id="ops-date-select" class="filter-select font-mono" aria-label="Date range">' +
        '      <option value="01–31 Dec 2026"' + (state.dateRange === '01–31 Dec 2026' ? ' selected' : '') + '>01–31 Dec 2026</option>' +
        '      <option value="01–30 Nov 2026"' + (state.dateRange === '01–30 Nov 2026' ? ' selected' : '') + '>01–30 Nov 2026</option>' +
        '    </select>' +
        '    <span class="filter-badge">Company: ' + esc(branch.company) + '</span>' +
        '    <select id="ops-branch-select" class="filter-select" aria-label="Filter by branch">' +
        D.FITMATE_BRANCHES.map((b) => '<option value="' + esc(b.id) + '"' + (b.id === state.branchId ? ' selected' : '') + '>Branch: ' + esc(b.branch) + '</option>').join('') +
        '    </select>' +
        '    <select id="ops-customer-select" class="filter-select" aria-label="Customer status">' +
        ['All', 'Active', 'Expiring', 'Inactive'].map((v) => '<option value="' + v + '"' + (state.customerFilter === v ? ' selected' : '') + '>Customer: ' + v + '</option>').join('') +
        '    </select>' +
        '    <button type="button" class="btn-chip" data-action="customer" style="border-color:transparent;background:transparent;">' +
        '      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>' +
        '      <span>Customer</span>' +
        '    </button>' +
        '    <button type="button" class="btn-chip" data-action="enquiry" style="border-color:transparent;background:transparent;">' +
        '      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
        '      <span>Enquiry</span>' +
        '    </button>' +
        '  </div>';
    }
    html += '</section>';

    if (state.activeNav === 'home') {
      // 2-Tier Clickable KPI Card
      const kpis = [
        { label: 'Total Collection', val: cur + ' ' + snap.totalCollection.toLocaleString(), drill: 'invoice:ALL' },
        { label: 'Profit', val: cur + ' ' + snap.profit.toLocaleString(), drill: 'pnl:DETAILED:ALL' },
        { label: 'Active Customers', val: snap.activeCustomers.toLocaleString(), drill: 'customers:ACTIVE' },
        { label: 'New Customers', val: snap.newCustomers.toLocaleString(), drill: 'customers:NEW' },
        { label: 'Personal Training', val: cur + ' ' + snap.personalTraining.toLocaleString(), drill: 'customers:PT' },
      ];
      const subs = [
        { label: 'New Sales', val: snap.newSales.toLocaleString(), drill: 'invoice:NEW' },
        { label: 'Renewals', val: snap.renewals.toLocaleString(), drill: 'invoice:RENEWAL' },
        { label: 'Expenses', val: snap.expenses.toLocaleString(), drill: 'pnl:SUMMARY:EXPENSE' },
        { label: 'Refunds', val: snap.refunds.toLocaleString(), drill: 'invoice:REFUND' },
        { label: 'Balance Due', val: snap.balanceDue.toLocaleString(), drill: 'customers:BALANCE' },
        { label: 'Inactive', val: snap.inactive.toLocaleString(), drill: 'customers:INACTIVE' },
      ];

      html +=
        '<section class="card">' +
        '  <div class="kpi-grid">' +
        kpis
          .map(
            (k) =>
              '<button type="button" class="kpi-btn" data-drill="' + k.drill + '">' +
              '  <div class="kpi-top"><span>' + esc(k.label) + '</span><span class="kpi-arrow">↗</span></div>' +
              '  <div class="kpi-val tabular-nums">' + esc(k.val) + '</div>' +
              '</button>'
          )
          .join('') +
        '  </div>' +
        '  <div class="kpi-substrip">' +
        subs
          .map(
            (s) =>
              '<button type="button" class="submetric-btn" data-drill="' + s.drill + '">' +
              '  <span class="submetric-label">' + esc(s.label) + '</span>' +
              '  <span class="submetric-val tabular-nums">' + esc(s.val) + '</span>' +
              '</button>'
          )
          .join('') +
        '  </div>' +
        '</section>';

      // Middle Row: Sales Performance + Package Mix + Action Center
      html +=
        '<div class="grid-12">' +
        '  <section class="card card-pad col-span-5" style="display:flex;flex-direction:column;">' +
        '    <div class="section-header-row">' +
        '      <button type="button" class="section-title-btn" data-drill="invoice:ALL"><span>Sales Performance</span><span style="font-size:13px;color:var(--text-muted);">↗</span></button>' +
        '      <div style="display:flex;align-items:center;gap:14px;">' +
        '        <button type="button" class="legend-btn" data-drill="invoice:NEW"><span class="dot" style="background:var(--accent);"></span><span>New Sales</span></button>' +
        '        <button type="button" class="legend-btn" data-drill="invoice:RENEWAL"><span class="dot" style="background:#6366F1;"></span><span>Renewals</span></button>' +
        '      </div>' +
        '    </div>' +
        '    <div id="sales-chart-container">' + buildSalesChartSvg(snap) + '</div>' +
        '    <div id="sales-hover-bar" class="' + (state.hoveredPointIdx === null ? 'hidden' : '') + '" style="margin-top:6px;padding:6px 10px;border-radius:8px;background:var(--bg-subtle);border:1px solid var(--border);display:flex;justify-content:space-between;font-size:11px;font-family:var(--font-mono);">' +
        (state.hoveredPointIdx !== null
          ? '<span>' + esc(snap.salesSeries[state.hoveredPointIdx].label) + '</span><span style="color:var(--accent);">New: ' + cur + ' ' + snap.salesSeries[state.hoveredPointIdx].newSales.toLocaleString() + '</span><span style="color:#6366F1;">Renewals: ' + cur + ' ' + snap.salesSeries[state.hoveredPointIdx].renewals.toLocaleString() + '</span>'
          : '') +
        '    </div>' +
        '  </section>' +
        '  <section class="card card-pad col-span-4" style="display:flex;flex-direction:column;justify-content:space-between;">' +
        '    <div class="section-header-row">' +
        '      <button type="button" class="section-title-btn" data-drill="invoice:ALL"><span>Package Mix</span><span style="font-size:13px;color:var(--text-muted);">↗</span></button>' +
        '      <button type="button" id="pkg-active-link" class="btn-link" style="color:var(--text-muted);text-decoration:underline;text-underline-offset:4px;" data-drill="customers:ACTIVE">' + (state.hoveredPackage ? esc(state.hoveredPackage) + ' share' : snap.activeCustomers + ' active') + '</button>' +
        '    </div>' +
        '    <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:8px 0;">' +
        buildDonutSvg(snap) +
        '      <div style="flex:1;display:flex;flex-direction:column;gap:8px;font-size:12px;">' +
        snap.packages
          .map((pkg) => {
            const pf = pkg.name === 'Other' ? '' : pkg.name.toUpperCase();
            return (
              '<button type="button" class="pkg-row" data-pkg="' + esc(pkg.name) + '" data-pkg-filter="' + esc(pf) + '" style="border:0;background:transparent;padding:4px 6px;border-radius:7px;display:flex;align-items:center;justify-content:space-between;width:100%;color:var(--text-primary);">' +
              '  <span style="display:inline-flex;align-items:center;gap:8px;font-weight:500;"><span style="width:10px;height:10px;border-radius:3px;background:' + pkg.color + ';"></span>' + esc(pkg.name) + '</span>' +
              '  <span class="font-mono tabular-nums" style="font-weight:600;">' + pkg.pct + '%</span>' +
              '</button>'
            );
          })
          .join('') +
        '      </div>' +
        '    </div>' +
        '    <div style="padding-top:12px;border-top:1px solid var(--border-soft);display:flex;justify-content:flex-end;">' +
        '      <button type="button" class="btn-link" data-nav-jump="rep-package-summary">View packages →</button>' +
        '    </div>' +
        '  </section>' +
        '  <section class="card card-pad col-span-3" style="display:flex;flex-direction:column;justify-content:space-between;">' +
        '    <div>' +
        '      <h2 class="section-title" style="margin-bottom:12px;">Action Center</h2>' +
        '      <div class="action-list">' +
        '        <button type="button" class="action-row-btn" data-drill="customers:EXPIRING"><span>Expiring memberships</span><span class="font-mono tabular-nums" style="color:var(--text-muted);">' + snap.expiringCount + ' ›</span></button>' +
        '        <button type="button" class="action-row-btn" data-drill="customers:BALANCE"><span>Outstanding balances</span><span class="font-mono tabular-nums" style="color:var(--text-muted);">' + snap.balanceDue.toLocaleString() + ' ›</span></button>' +
        '        <button type="button" class="action-row-btn" data-nav-jump="crm-enquiries"><span>Pending enquiries</span><span class="font-mono tabular-nums" style="color:var(--text-muted);">' + computeEnquiryStats().openCount + ' ›</span></button>' +
        '        <button type="button" class="action-row-btn" data-open-bulk-msg="EXPIRING"><span>Bulk WhatsApp</span><span class="font-mono tabular-nums" style="color:var(--accent);">Engage ›</span></button>' +
        '      </div>' +
        '    </div>' +
        '    <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border-soft);">' +
        '      <button type="button" class="cash-card-btn" data-action="statement">' +
        '        <span style="font-size:12px;font-weight:500;color:var(--text-muted);">Cash in Hand</span>' +
        '        <span class="font-display tabular-nums" style="font-size:18px;font-weight:700;color:var(--accent);">' + cur + ' ' + snap.cashInHand.toLocaleString() + '</span>' +
        '      </button>' +
        '      <div class="btn-grid-2">' +
        '        <button type="button" class="btn-outline" data-action="transfer">Bank Transfer</button>' +
        '        <button type="button" class="btn-outline" data-action="statement">Statement</button>' +
        '      </div>' +
        '    </div>' +
        '  </section>' +
        '</div>';

      // Bottom Row: Trainer Performance + Attendance Heatmap + Expiry Management
      const heatGrid = state.attendanceMode === 'all' ? D.HEATMAP_ALL : D.HEATMAP_INACTIVE;
      html +=
        '<div class="grid-12">' +
        '  <section class="card card-pad col-span-4">' +
        '    <div class="section-header-row">' +
        '      <h2 class="section-title">Trainer Performance</h2>' +
        '      <button type="button" class="btn-link" data-nav-jump="masters-trainer">All coaches</button>' +
        '    </div>' +
        '    <div class="trainer-head"><span>Trainer</span><span style="text-align:right;">Sales (' + cur + ')</span><span style="text-align:right;">Contribution</span></div>' +
        '    <div>' +
        filteredTrainers
          .map(
            (t) =>
              '<button type="button" class="trainer-row-btn" data-trainer="' + esc(t.name) + '">' +
              '  <span style="display:flex;align-items:center;gap:10px;min-width:0;">' +
              '    <img src="' + esc(t.avatar) + '" alt="' + esc(t.name) + '" referrerpolicy="no-referrer" class="avatar-img" />' +
              '    <span style="font-weight:600;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(t.name) + '</span>' +
              '  </span>' +
              '  <span class="font-mono tabular-nums" style="text-align:right;color:var(--text-secondary);">' + t.sales.toLocaleString() + '</span>' +
              '  <span style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding-left:8px;">' +
              '    <span class="trainer-bar-track"><span class="trainer-bar-fill" style="width:' + Math.min(100, t.pct * 4) + '%;"></span></span>' +
              '    <span class="font-mono tabular-nums" style="font-size:11px;color:var(--text-muted);width:28px;text-align:right;">' + t.pct + '%</span>' +
              '  </span>' +
              '</button>'
          )
          .join('') +
        '    </div>' +
        '  </section>' +
        '  <section class="card card-pad col-span-4" style="display:flex;flex-direction:column;justify-content:space-between;">' +
        '    <div>' +
        '      <div class="section-header-row">' +
        '        <h2 class="section-title">Attendance & Access</h2>' +
        '        <div class="seg-group">' +
        '          <button type="button" class="seg-btn' + (state.attendanceMode === 'all' ? ' active' : '') + '" data-att-mode="all">All</button>' +
        '          <button type="button" class="seg-btn' + (state.attendanceMode === 'inactive' ? ' active' : '') + '" data-att-mode="inactive">Inactive</button>' +
        '        </div>' +
        '      </div>' +
        '      <div class="heat-grid-head" style="margin-bottom:6px;font-size:9px;color:var(--text-muted);font-family:var(--font-mono);"><span></span>' +
        D.TIME_SLOTS.map((s) => '<span style="text-align:center;">' + esc(s.replace(' AM', 'a').replace(' PM', 'p')) + '</span>').join('') +
        '      </div>' +
        '      <div style="display:flex;flex-direction:column;gap:4px;">' +
        D.DAYS.map((day, dIdx) => {
          return (
            '<div class="heat-grid-row"><span style="font-size:10px;font-weight:500;color:var(--text-muted);">' + day + '</span>' +
            heatGrid[dIdx]
              .map((lv, sIdx) => {
                const count = lv * 14 + 4;
                return '<button type="button" class="heat-cell heat-lv-' + lv + '" data-day="' + day + '" data-slot="' + esc(D.TIME_SLOTS[sIdx]) + '" data-count="' + count + '" aria-label="' + day + ' ' + esc(D.TIME_SLOTS[sIdx]) + '"></button>';
              })
              .join('') +
            '</div>'
          );
        }).join('') +
        '      </div>' +
        '    </div>' +
        '    <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-soft);display:flex;align-items:center;justify-content:space-between;font-size:11px;">' +
        '      <span id="heat-status-text" style="color:var(--text-muted);">' +
        (state.hoveredHeatCell
          ? esc(state.hoveredHeatCell.day + ' ' + state.hoveredHeatCell.slot + ': ' + state.hoveredHeatCell.count + ' check-ins')
          : 'Lower — Higher') +
        '      </span>' +
        '      <button type="button" class="btn-link" data-action="unauthorized">Unauthorized access →</button>' +
        '    </div>' +
        '  </section>' +
        '  <section class="card card-pad col-span-4" style="display:flex;flex-direction:column;justify-content:space-between;">' +
        '    <div>' +
        '      <div class="section-header-row" style="flex-wrap:wrap;">' +
        '        <h2 class="section-title">Expiry Management</h2>' +
        '        <div style="display:flex;align-items:center;gap:6px;">' +
        '          <select id="expiry-prod-select" class="filter-select" style="height:28px;font-size:11px;">' +
        ['All Products', 'PT Plans', 'Memberships'].map((p) => '<option value="' + p + '"' + (state.expiryProduct === p ? ' selected' : '') + '>' + (p === 'All Products' ? 'Products' : p) + '</option>').join('') +
        '          </select>' +
        '          <div class="seg-group">' +
        '            <button type="button" class="seg-btn' + (state.expiryView === 'month' ? ' active' : '') + '" data-exp-view="month">Month</button>' +
        '            <button type="button" class="seg-btn' + (state.expiryView === 'list' ? ' active' : '') + '" data-exp-view="list">List</button>' +
        '          </div>' +
        '        </div>' +
        '      </div>' +
        (state.expiryView === 'month'
          ? '<div style="display:grid;grid-template-columns:7fr 5fr;gap:12px;align-items:start;">' +
            '  <div>' +
            '    <div style="font-size:12px;font-weight:600;text-align:center;color:var(--text-primary);margin-bottom:8px;">December 2026</div>' +
            '    <div class="cal-grid" style="font-size:10px;color:var(--text-muted);margin-bottom:4px;"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>' +
            '    <div class="cal-grid"><span></span>' +
            Array.from({ length: 31 }, (_, i) => {
              const d = i + 1;
              const cls = d === 17 ? ' renewal' : d === 10 || d === 25 ? ' expiring' : state.selectedDay === d ? ' selected' : '';
              return '<button type="button" class="cal-day-btn' + cls + '" data-cal-day="' + d + '">' + d + '</button>';
            }).join('') +
            '    </div>' +
            '  </div>' +
            '  <div style="display:flex;flex-direction:column;gap:8px;font-size:11px;padding-top:22px;">' +
            '    <button type="button" class="legend-btn" data-drill="invoice:RENEWAL" style="font-size:11px;"><span class="dot" style="border:2px solid var(--accent);background:transparent;"></span><span>Renewals (17 Dec)</span></button>' +
            '    <button type="button" class="legend-btn" data-drill="customers:EXPIRING" style="font-size:11px;"><span class="dot" style="background:#f59e0b;"></span><span>Expiring (10, 25 Dec)</span></button>' +
            '    <div style="padding-top:8px;border-top:1px solid var(--border-soft);font-size:10px;">' +
            (D.EXPIRY_EVENTS[state.selectedDay]
              ? '<button type="button" class="btn-link" style="font-size:11px;" data-drill="' + (state.selectedDay === 17 ? 'invoice:RENEWAL' : 'customers:EXPIRING') + '">' + D.EXPIRY_EVENTS[state.selectedDay].length + ' accounts on ' + state.selectedDay + ' Dec →</button>'
              : '<span style="color:var(--text-muted);">No scheduled expiries on ' + state.selectedDay + ' Dec</span>') +
            '    </div>' +
            '  </div>' +
            '</div>'
          : '<div style="display:flex;flex-direction:column;gap:8px;max-height:175px;overflow-y:auto;">' +
            [10, 17, 25]
              .flatMap((d) =>
                D.EXPIRY_EVENTS[d].map(
                  (ev) =>
                    '<button type="button" class="action-row-btn" data-drill="' + (ev.type === 'renewal' ? 'invoice:RENEWAL' : 'customers:EXPIRING') + '">' +
                    '  <div style="text-align:left;"><div style="font-weight:600;">' + esc(ev.member) + '</div><div style="font-size:11px;color:var(--text-muted);">' + d + ' Dec · ' + esc(ev.plan) + '</div></div>' +
                    '  <span class="font-mono tabular-nums" style="font-weight:600;color:var(--accent);">' + esc(ev.due) + '</span>' +
                    '</button>'
                )
              )
              .join('') +
            '</div>') +
        '    </div>' +
        '    <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-soft);display:flex;justify-content:flex-end;">' +
        '      <button type="button" class="btn-link" data-action="reminders">Renewal reminders →</button>' +
        '    </div>' +
        '  </section>' +
        '</div>';

      // Dashboard Enquiry Analysis Region
      const enqStats = computeEnquiryStats();
      const maxStatusCount = Math.max(1, ...enqStats.byStatus.map((s) => s.count));
      const maxSourceCount = Math.max(1, ...enqStats.bySource.map((s) => s.count));
      html +=
        '<section class="card" style="overflow:hidden;">' +
        '  <div class="section-header-row" style="padding:14px 18px;margin-bottom:0;">' +
        '    <div>' +
        '      <h2 class="section-title">Enquiry Analysis</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">Lead conversion funnel, acquisition sources, and pending follow-ups for ' + esc(branch.branch) + '</p>' +
        '    </div>' +
        '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
        '      <button type="button" class="btn-outline" style="height:32px;padding:0 12px;font-size:11.5px;" data-open-bulk-msg="ENQUIRIES">Bulk WhatsApp</button>' +
        '      <button type="button" class="btn-outline" style="height:32px;padding:0 12px;font-size:11.5px;" data-action="enquiry">+ Log Enquiry</button>' +
        '      <button type="button" class="btn-link" data-nav-jump="crm-enquiries">View Enquiry List →</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="enq-analysis-kpis">' +
        '    <button type="button" class="enq-kpi-cell" data-enq-jump-tab="ALL">' +
        '      <div style="font-size:11px;font-weight:600;color:var(--text-muted);">Total Enquiries</div>' +
        '      <div class="font-display tabular-nums" style="font-size:20px;font-weight:700;color:var(--text-primary);margin-top:4px;">' + enqStats.total + '</div>' +
        '      <div class="font-mono tabular-nums" style="font-size:11px;color:var(--text-muted);margin-top:2px;">' + enqStats.openCount + ' active leads</div>' +
        '    </button>' +
        '    <button type="button" class="enq-kpi-cell" data-enq-jump-tab="CONVERTED">' +
        '      <div style="font-size:11px;font-weight:600;color:var(--text-muted);">Conversion Rate</div>' +
        '      <div class="font-display tabular-nums" style="font-size:20px;font-weight:700;color:var(--accent);margin-top:4px;">' + enqStats.conversionRate + '%</div>' +
        '      <div class="font-mono tabular-nums" style="font-size:11px;color:var(--text-muted);margin-top:2px;">' + enqStats.convertedCount + ' converted members</div>' +
        '    </button>' +
        '    <button type="button" class="enq-kpi-cell" data-enq-jump-tab="FOLLOW-UP">' +
        '      <div style="font-size:11px;font-weight:600;color:var(--text-muted);">Follow-ups &amp; Trials</div>' +
        '      <div class="font-display tabular-nums" style="font-size:20px;font-weight:700;color:var(--amber);margin-top:4px;">' + enqStats.followUpCount + '</div>' +
        '      <div class="font-mono tabular-nums" style="font-size:11px;color:var(--text-muted);margin-top:2px;">' + enqStats.trialCount + ' trial passes booked</div>' +
        '    </button>' +
        '    <button type="button" class="enq-kpi-cell" data-enq-jump-tab="NEW">' +
        '      <div style="font-size:11px;font-weight:600;color:var(--text-muted);">Open Pipeline Value</div>' +
        '      <div class="font-display tabular-nums" style="font-size:20px;font-weight:700;color:var(--text-primary);margin-top:4px;">' + cur + ' ' + enqStats.openPipeline.toLocaleString() + '</div>' +
        '      <div class="font-mono tabular-nums" style="font-size:11px;color:var(--text-muted);margin-top:2px;">Est. active package value</div>' +
        '    </button>' +
        '  </div>' +
        '  <div class="enq-analysis-cols">' +
        '    <div class="enq-analysis-pane">' +
        '      <div class="enq-pane-title"><span>Conversion Funnel</span><span class="font-mono tabular-nums" style="font-size:11px;color:var(--text-muted);">Click stage</span></div>' +
        '      <div style="display:flex;flex-direction:column;gap:4px;">' +
        enqStats.byStatus
          .map((st) => {
            const wPct = Math.round((st.count / maxStatusCount) * 100);
            const barColor =
              st.status === 'CONVERTED'
                ? '#10b981'
                : st.status === 'TRIAL BOOKED'
                ? '#0284c7'
                : st.status === 'FOLLOW-UP'
                ? '#f59e0b'
                : st.status === 'LOST'
                ? '#94a3b8'
                : 'var(--accent)';
            return (
              '<button type="button" class="enq-bar-btn" data-enq-jump-tab="' + esc(st.status) + '">' +
              '  <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;">' +
              '    <span style="font-weight:600;color:var(--text-primary);">' + esc(st.label) + '</span>' +
              '    <span class="font-mono tabular-nums" style="color:var(--text-muted);">' + st.count + ' (' + st.pct + '%)</span>' +
              '  </div>' +
              '  <div class="enq-bar-track"><div class="enq-bar-fill" style="width:' + wPct + '%;background:' + barColor + ';"></div></div>' +
              '</button>'
            );
          })
          .join('') +
        '      </div>' +
        '    </div>' +
        '    <div class="enq-analysis-pane">' +
        '      <div class="enq-pane-title"><span>Lead Sources</span><span class="font-mono tabular-nums" style="font-size:11px;color:var(--text-muted);">Share</span></div>' +
        '      <div style="display:flex;flex-direction:column;gap:4px;">' +
        enqStats.bySource
          .map((src) => {
            const wPct = Math.round((src.count / maxSourceCount) * 100);
            return (
              '<button type="button" class="enq-bar-btn" data-enq-jump-src="' + esc(src.source) + '">' +
              '  <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;">' +
              '    <span style="font-weight:600;color:var(--text-primary);">' + esc(src.source) + '</span>' +
              '    <span class="font-mono tabular-nums" style="color:var(--text-muted);">' + src.count + ' · ' + src.pct + '%</span>' +
              '  </div>' +
              '  <div class="enq-bar-track"><div class="enq-bar-fill" style="width:' + wPct + '%;"></div></div>' +
              '</button>'
            );
          })
          .join('') +
        '      </div>' +
        '    </div>' +
        '    <div class="enq-analysis-pane">' +
        '      <div class="enq-pane-title"><span>Pending Follow-Ups</span><button type="button" class="btn-link" style="font-size:11px;" data-open-bulk-msg="ENQUIRIES">Message all →</button></div>' +
        '      <div style="display:flex;flex-direction:column;gap:4px;">' +
        (enqStats.pendingLeads.length === 0
          ? '<div style="padding:18px 8px;font-size:12px;color:var(--text-muted);text-align:center;">All active enquiries have been closed.</div>'
          : enqStats.pendingLeads
              .slice(0, 5)
              .map((lead) => {
                const waUrl = buildWaUrl(lead.mobile, 'Hi ' + lead.name + ', following up on your ' + (lead.interestedPackage || 'membership') + ' enquiry at Eagle Fitness.');
                const stColor = lead.status === 'TRIAL BOOKED' ? '#0284c7' : lead.status === 'FOLLOW-UP' ? 'var(--amber)' : 'var(--accent)';
                return (
                  '<div class="enq-lead-row" data-open-enq="' + esc(lead.id) + '" role="button" tabindex="0">' +
                  '  <div style="min-width:0;flex:1;">' +
                  '    <div style="display:flex;align-items:center;gap:6px;">' +
                  '      <span style="font-size:12px;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(lead.name) + '</span>' +
                  '      <span class="font-mono tabular-nums" style="font-size:10px;font-weight:600;color:' + stColor + ';">' + esc(lead.status) + '</span>' +
                  '    </div>' +
                  '    <div class="font-mono tabular-nums" style="font-size:10.5px;color:var(--text-muted);margin-top:2px;">' + esc(lead.source) + ' · Follow-up ' + esc(lead.followUpDate || lead.date) + ' · ' + cur + ' ' + Number(lead.estimatedValue || 0).toLocaleString() + '</div>' +
                  '  </div>' +
                  '  <a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="wa-quick-link" data-stop-prop="1" title="Open WhatsApp chat">WhatsApp</a>' +
                  '</div>'
                );
              })
              .join('')) +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</section>';

      // Active Trainers Photo Strip
      html +=
        '<section class="card card-pad">' +
        '  <div class="section-header-row">' +
        '    <div>' +
        '      <h2 class="section-title">Trainers</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">Active coaches and shift allocations in ' + esc(branch.branch) + '</p>' +
        '    </div>' +
        '    <button type="button" class="btn-link" data-nav-jump="masters-trainer">Manage trainers →</button>' +
        '  </div>' +
        '  <div class="trainers-strip-grid">' +
        filteredTrainers
          .map(
            (t) =>
              '<button type="button" class="trainer-card" data-trainer="' + esc(t.name) + '">' +
              '  <div class="trainer-card-photo"><img src="' + esc(t.avatar) + '" alt="' + esc(t.name) + '" referrerpolicy="no-referrer" /></div>' +
              '  <div style="padding:12px;">' +
              '    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
              '      <span class="font-display" style="font-size:14px;font-weight:600;color:var(--text-primary);">' + esc(t.name) + '</span>' +
              '      <span class="font-mono tabular-nums" style="font-size:11px;font-weight:600;color:var(--accent);">' + t.clients + ' PT</span>' +
              '    </div>' +
              '    <div style="font-size:11px;color:var(--text-muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(t.specialty) + '</div>' +
              '    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-soft);display:flex;justify-content:space-between;font-size:11px;font-family:var(--font-mono);">' +
              '      <span style="color:var(--text-muted);">' + esc(t.shift) + '</span>' +
              '      <span style="font-weight:600;color:var(--text-primary);">' + cur + ' ' + t.sales.toLocaleString() + '</span>' +
              '    </div>' +
              '  </div>' +
              '</button>'
          )
          .join('') +
        '  </div>' +
        '</section>';
    } else if (state.activeNav === 'masters-trainer') {
      const mq = (state.masterSearch || q).trim().toLowerCase();
      const trainerList = (state.masters.trainers || []).filter((t) => {
        if (!mq) return true;
        return (
          t.name.toLowerCase().includes(mq) ||
          (t.specialty || '').toLowerCase().includes(mq) ||
          (t.branch || '').toLowerCase().includes(mq) ||
          (t.mobile || '').toLowerCase().includes(mq)
        );
      });
      const tMeta = paginateRows(trainerList, state.tablePage, state.tablePageSize);
      state.tablePage = tMeta.safePage;

      html +=
        '<section class="card">' +
        '  <div class="master-toolbar-bar">' +
        '    <div>' +
        '      <h2 class="section-title">Trainer Directory</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">Click any trainer card to edit saved record or create a new coach profile</p>' +
        '    </div>' +
        '    <div class="master-toolbar-actions">' +
        '      <input type="search" id="master-search-input" class="search-input" style="width:220px;padding-left:12px;" value="' + esc(state.masterSearch) + '" placeholder="Search trainer, specialty..." />' +
        '      <button type="button" id="master-create-btn" data-master-create="trainer" class="btn-primary" style="width:auto;height:34px;padding:0 14px;font-size:12px;">+ Create</button>' +
        '      <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="card-pad">' +
        (tMeta.pageRows.length === 0
          ? '<div style="text-align:center;padding:32px;color:var(--text-muted);font-size:13px;">No matching trainer records found.</div>'
          : '<div class="trainer-directory-grid">' +
            tMeta.pageRows
              .map(
                (t) =>
                  '<div class="trainer-dir-card" data-master-edit-type="trainer" data-master-edit-id="' + esc(t.id) + '" role="button" tabindex="0">' +
                  '  <img src="' + esc(t.avatar || D.DEFAULT_USER_AVATAR) + '" alt="' + esc(t.name) + '" referrerpolicy="no-referrer" style="width:76px;height:76px;border-radius:12px;object-fit:cover;object-position:top;flex-shrink:0;border:1px solid var(--border);" />' +
                  '  <div style="flex:1;min-width:0;text-align:left;">' +
                  '    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
                  '      <span class="font-display" style="font-size:16px;font-weight:600;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(t.name) + '</span>' +
                  '      <span class="row-edit-btn" title="Edit Trainer">' + EDIT_ICON_SVG + '</span>' +
                  '    </div>' +
                  '    <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">' + esc(t.specialty || 'Personal Training') + ' · ' + esc(t.branch || branch.branch) + '</div>' +
                  '    <div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--border-soft);display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;">' +
                  '      <span style="color:var(--text-muted);">' + esc(t.shift || 'Full Shift') + '</span>' +
                  '      <span style="font-weight:600;color:' + (t.active !== false ? 'var(--accent)' : 'var(--text-muted)') + ';">' + (t.active !== false ? t.clients + ' PT · Active' : 'Inactive') + '</span>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
              )
              .join('') +
            '</div>') +
        '  </div>' +
        renderPaginationBar(tMeta, state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'admin-profile') {
      const av = state.session.avatar || '';
      const profDept = state.session.department || 'Operations & Management';
      const profBranch = state.session.primaryBranch || branch.location || 'Al Wukair Branch';
      const profLang = state.session.language || 'English';
      const profTz = state.session.timezone || 'Asia/Qatar (GMT+3)';
      const profAltPhone = state.session.altPhone || '';
      const profBio = state.session.bio || '';
      const twoFaOn = state.session.twoFactorEnabled !== false;
      const loginAlertsOn = state.session.loginAlerts !== false;
      const showShortcuts = state.session.showShortcutBadges !== false;
      const lastPwdDate = state.session.lastPasswordChange || '01-DEC-2026';

      const deptOptions = ['Operations & Management', 'Finance & Accounts', 'Sales & CRM', 'Training & Coaching', 'HR & Administration'];
      const branchLocOptions = ['All Branches'].concat(D.FITMATE_BRANCHES.map((b) => b.location || b.branch));
      const langOptions = ['English', 'Arabic'];
      const tzOptions = ['Asia/Qatar (GMT+3)', 'Asia/Dubai (GMT+4)', 'Asia/Riyadh (GMT+3)', 'UTC'];

      const profileCardHtml =
        '<section class="card" style="display:flex;flex-direction:column;height:100%;">' +
        '  <div class="admin-card-head">' +
        '    <div>' +
        '      <h3 class="admin-card-title">Personal &amp; Account Profile</h3>' +
        '      <p class="admin-card-sub">Update your display identity, contact numbers, branch assignment, and regional settings</p>' +
        '    </div>' +
        '    <button type="button" class="btn-outline" data-nav-jump="admin-system-config" style="height:32px;padding:0 12px;font-size:11.5px;">System Configuration →</button>' +
        '  </div>' +
        '  <form id="admin-profile-form" class="admin-card-body" style="display:flex;flex-direction:column;gap:18px;font-size:12px;flex:1;">' +
        '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;">' +
        renderAvatarHtml(av, state.session.name, 'lg') +
        '      <div style="min-width:0;flex:1;">' +
        '        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">' +
        '          <span style="font-size:15px;font-weight:600;color:var(--text-primary);">' + esc(state.session.name) + '</span>' +
        '          <span class="status-badge active">ACTIVE</span>' +
        '        </div>' +
        '        <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">' + esc(state.session.email) + ' · ' + esc(branch.company) + '</div>' +
        '        <div style="display:flex;align-items:center;gap:10px;margin-top:10px;">' +
        '          <label class="btn-outline" style="height:30px;padding:0 12px;font-size:11.5px;cursor:pointer;"><span>Upload Photo</span><input type="file" id="admin-avatar-file" accept="image/*" class="sr-only" /></label>' +
        (av ? '<button type="button" id="admin-remove-avatar" class="btn-link" style="color:var(--text-muted);">Remove</button>' : '') +
        '        </div>' +
        '      </div>' +
        '    </div>' +
        '    <div style="padding-top:14px;border-top:1px solid var(--border-soft);">' +
        '      <div style="font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:10px;">Quick Select Portrait</div>' +
        '      <div style="display:flex;flex-wrap:wrap;gap:10px;">' +
        D.USER_AVATAR_PRESETS.map((p) => '<button type="button" class="preset-avatar-btn' + (av === p.src ? ' selected' : '') + '" data-preset-src="' + esc(p.src) + '" title="' + esc(p.label) + '"><img src="' + esc(p.src) + '" alt="' + esc(p.label) + '" referrerpolicy="no-referrer" /></button>').join('') +
        '      </div>' +
        '    </div>' +
        '    <div class="tenant-form-grid" style="padding-top:14px;border-top:1px solid var(--border-soft);">' +
        '      <div><label class="field-label" for="admin-prof-name">Display Name<span class="required-mark">*</span></label><input id="admin-prof-name" required type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(state.session.name) + '" /></div>' +
        '      <div><label class="field-label" for="admin-prof-role">Role / Title</label><input id="admin-prof-role" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(state.session.role) + '" /></div>' +
        '      <div><label class="field-label" for="admin-prof-phone">Primary Contact Number</label><input id="admin-prof-phone" type="text" class="form-input font-mono tabular-nums" style="height:38px;font-size:12px;" value="' + esc(state.session.phone || '') + '" placeholder="+974 5512 8840" /></div>' +
        '      <div><label class="field-label" for="admin-prof-alt-phone">Alternate / Emergency Mobile</label><input id="admin-prof-alt-phone" type="text" class="form-input font-mono tabular-nums" style="height:38px;font-size:12px;" value="' + esc(profAltPhone) + '" placeholder="+974 5500 0000" /></div>' +
        '      <div><label class="field-label" for="admin-prof-dept">Department</label><select id="admin-prof-dept" class="form-input" style="height:38px;font-size:12px;">' +
        deptOptions.map((dOpt) => '<option value="' + esc(dOpt) + '"' + (profDept === dOpt ? ' selected' : '') + '>' + esc(dOpt) + '</option>').join('') +
        '      </select></div>' +
        '      <div><label class="field-label" for="admin-prof-branch">Primary Assigned Branch</label><select id="admin-prof-branch" class="form-input" style="height:38px;font-size:12px;">' +
        branchLocOptions.map((bOpt) => '<option value="' + esc(bOpt) + '"' + (profBranch === bOpt ? ' selected' : '') + '>' + esc(bOpt) + '</option>').join('') +
        '      </select></div>' +
        '      <div><label class="field-label" for="admin-prof-lang">Preferred Language</label><select id="admin-prof-lang" class="form-input" style="height:38px;font-size:12px;">' +
        langOptions.map((lOpt) => '<option value="' + esc(lOpt) + '"' + (profLang === lOpt ? ' selected' : '') + '>' + esc(lOpt) + '</option>').join('') +
        '      </select></div>' +
        '      <div><label class="field-label" for="admin-prof-tz">Timezone</label><select id="admin-prof-tz" class="form-input" style="height:38px;font-size:12px;">' +
        tzOptions.map((tOpt) => '<option value="' + esc(tOpt) + '"' + (profTz === tOpt ? ' selected' : '') + '>' + esc(tOpt) + '</option>').join('') +
        '      </select></div>' +
        '    </div>' +
        '    <div>' +
        '      <label class="field-label" for="admin-prof-bio">Responsibilities &amp; Bio</label>' +
        '      <textarea id="admin-prof-bio" rows="2" class="form-input" style="height:auto;padding:10px 12px;font-size:12px;resize:vertical;" placeholder="Brief summary of branch responsibilities">' + esc(profBio) + '</textarea>' +
        '    </div>' +
        '    <div style="margin-top:auto;padding-top:14px;border-top:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '      <span style="font-size:11.5px;color:var(--text-muted);">Login ID: <span class="font-mono">' + esc(state.session.email) + '</span></span>' +
        '      <button type="submit" class="btn-primary" style="width:auto;height:38px;padding:0 20px;font-size:12px;">Save Profile</button>' +
        '    </div>' +
        '  </form>' +
        '</section>';

      const securityCardHtml =
        '<section class="card" style="display:flex;flex-direction:column;height:100%;">' +
        '  <div class="admin-card-head">' +
        '    <div>' +
        '      <h3 class="admin-card-title">Security &amp; Credentials</h3>' +
        '      <p class="admin-card-sub">Manage sign-in password, two-factor verification, and session alerts</p>' +
        '    </div>' +
        '  </div>' +
        '  <form id="admin-security-form" class="admin-card-body" style="display:flex;flex-direction:column;gap:16px;font-size:12px;flex:1;">' +
        '    <div>' +
        '      <label class="field-label" for="admin-sec-cur">Current Password</label>' +
        '      <input id="admin-sec-cur" type="password" class="form-input font-mono" style="height:38px;font-size:12px;" placeholder="Enter current password" />' +
        '    </div>' +
        '    <div class="tenant-form-grid">' +
        '      <div>' +
        '        <label class="field-label" for="admin-sec-new">New Password</label>' +
        '        <input id="admin-sec-new" type="password" class="form-input font-mono" style="height:38px;font-size:12px;" placeholder="Min 6 characters" />' +
        '      </div>' +
        '      <div>' +
        '        <label class="field-label" for="admin-sec-confirm">Confirm New Password</label>' +
        '        <input id="admin-sec-confirm" type="password" class="form-input font-mono" style="height:38px;font-size:12px;" placeholder="Re-enter password" />' +
        '      </div>' +
        '    </div>' +
        '    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
        '      <span class="font-mono" style="font-size:11px;color:var(--text-muted);">Last changed: ' + esc(lastPwdDate) + '</span>' +
        '      <button type="submit" class="btn-outline" style="height:34px;padding:0 14px;font-size:12px;">Update Password</button>' +
        '    </div>' +
        '    <div style="border-top:1px solid var(--border-soft);padding-top:6px;">' +
        '      <label class="admin-inline-row" style="cursor:pointer;">' +
        '        <div><div style="font-size:12.5px;font-weight:600;color:var(--text-primary);">Two-Factor Verification (2FA)</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Require verification code when signing in from new browsers</div></div>' +
        '        <input type="checkbox" id="admin-sec-2fa"' + (twoFaOn ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;flex-shrink:0;" />' +
        '      </label>' +
        '      <label class="admin-inline-row" style="cursor:pointer;">' +
        '        <div><div style="font-size:12.5px;font-weight:600;color:var(--text-primary);">Sign-In Alert Notifications</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Send an email alert when your administrator account signs in</div></div>' +
        '        <input type="checkbox" id="admin-sec-alerts"' + (loginAlertsOn ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;flex-shrink:0;" />' +
        '      </label>' +
        '    </div>' +
        '    <div style="margin-top:auto;padding-top:14px;border-top:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;color:var(--text-muted);">' +
        '      <span>Active Session · Web Console</span>' +
        '      <span class="font-mono" style="color:var(--accent);font-weight:600;">Doha, Qatar</span>' +
        '    </div>' +
        '  </form>' +
        '</section>';

      const appearanceCardHtml =
        '<section class="card" style="display:flex;flex-direction:column;height:100%;">' +
        '  <div class="admin-card-head">' +
        '    <div>' +
        '      <h3 class="admin-card-title">Appearance &amp; Workspace Preferences</h3>' +
        '      <p class="admin-card-sub">Personal visual theme, table row density, and workspace display options</p>' +
        '    </div>' +
        '  </div>' +
        '  <div class="admin-card-body" style="display:flex;flex-direction:column;gap:18px;flex:1;">' +
        '    <div>' +
        '      <div style="font-size:12.5px;font-weight:600;color:var(--text-primary);margin-bottom:4px;">Theme Style Selection</div>' +
        '      <p style="margin:0 0 12px;font-size:11.5px;color:var(--text-muted);">Apply Light or Dark mode across login and operational workspaces</p>' +
        '      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;">' +
        '        <button type="button" id="select-light-theme" class="theme-choice-card' + (state.theme === 'light' ? ' selected' : '') + '">' +
        '          <div style="border-radius:10px;border:1px solid #e2e8f0;background:#f4f7fb;padding:12px;margin-bottom:10px;">' +
        '            <div style="height:10px;width:64px;border-radius:4px;background:#041b33;margin-bottom:8px;"></div>' +
        '            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;"><div style="height:24px;border-radius:4px;background:#fff;border:1px solid #e2e8f0;"></div><div style="height:24px;border-radius:4px;background:#fff;border:1px solid #e2e8f0;"></div><div style="height:24px;border-radius:4px;background:rgba(13,148,136,0.18);border:1px solid rgba(13,148,136,0.35);"></div></div>' +
        '          </div>' +
        '          <div style="display:flex;justify-content:space-between;align-items:center;"><span class="font-display" style="font-weight:600;color:var(--text-primary);">Light Theme</span><span style="font-size:11px;font-weight:600;color:var(--accent);">' + (state.theme === 'light' ? 'Selected' : 'Select') + '</span></div>' +
        '        </button>' +
        '        <button type="button" id="select-dark-theme" class="theme-choice-card' + (state.theme === 'dark' ? ' selected' : '') + '">' +
        '          <div style="border-radius:10px;border:1px solid #334155;background:#07111e;padding:12px;margin-bottom:10px;">' +
        '            <div style="height:10px;width:64px;border-radius:4px;background:#fff;margin-bottom:8px;"></div>' +
        '            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;"><div style="height:24px;border-radius:4px;background:#0d1b2e;border:1px solid #334155;"></div><div style="height:24px;border-radius:4px;background:#0d1b2e;border:1px solid #334155;"></div><div style="height:24px;border-radius:4px;background:rgba(45,212,191,0.2);border:1px solid rgba(45,212,191,0.4);"></div></div>' +
        '          </div>' +
        '          <div style="display:flex;justify-content:space-between;align-items:center;"><span class="font-display" style="font-weight:600;color:var(--text-primary);">Dark Theme</span><span style="font-size:11px;font-weight:600;color:var(--accent);">' + (state.theme === 'dark' ? 'Selected' : 'Select') + '</span></div>' +
        '        </button>' +
        '      </div>' +
        '    </div>' +
        '    <div style="border-top:1px solid var(--border-soft);padding-top:6px;">' +
        '      <label class="admin-inline-row" style="cursor:pointer;">' +
        '        <div><div style="font-size:12.5px;font-weight:600;color:var(--text-primary);">Compact Table Density</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Reduce vertical padding on ledger and report grids</div></div>' +
        '        <input type="checkbox" id="admin-compact-chk"' + (state.compactTables ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;flex-shrink:0;" />' +
        '      </label>' +
        '      <label class="admin-inline-row" style="cursor:pointer;">' +
        '        <div><div style="font-size:12.5px;font-weight:600;color:var(--text-primary);">Show Quick Action Counts &amp; Badges</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Display live pending counts across CRM and expiry tabs</div></div>' +
        '        <input type="checkbox" id="admin-shortcut-chk"' + (showShortcuts ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;flex-shrink:0;" />' +
        '      </label>' +
        '    </div>' +
        '  </div>' +
        '</section>';

      const myPermissionsCardHtml =
        '<section class="card" style="display:flex;flex-direction:column;height:100%;">' +
        '  <div class="admin-card-head">' +
        '    <div>' +
        '      <h3 class="admin-card-title">My Role &amp; Access Permissions</h3>' +
        '      <p class="admin-card-sub">Current privilege scope for <span style="font-weight:600;color:var(--text-primary);">' + esc(state.session.role) + '</span></p>' +
        '    </div>' +
        '  </div>' +
        '  <div style="font-size:12.5px;flex:1;">' +
        [
          ['Masters & Pricing Catalog', 'Create, update, and archive categories, packages, and trainers', 'Full Access'],
          ['Transactions, Petty Cash & Journals', 'Post receipts, bank contra entries, returns, and accounting journals', 'Full Access'],
          ['Staff Attendance & Payroll Month', 'Manage employee profiles, gate logs, and monthly attendance sheets', 'Full Access'],
          ['Enquiries & Bulk WhatsApp', 'Log enquiries, manage follow-ups, and dispatch WhatsApp campaigns', 'Full Access'],
          ['Multi-Tenant System Configuration', 'Configure company WhatsApp numbers, SMTP gateways, and system defaults', 'Full Access'],
        ]
          .map(
            (p) =>
              '<div style="padding:13px 24px;border-bottom:1px solid var(--border-soft);display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
              '  <div><div style="font-weight:600;color:var(--text-primary);">' + p[0] + '</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">' + p[1] + '</div></div>' +
              '  <span class="font-mono" style="font-size:11.5px;font-weight:600;color:var(--accent);white-space:nowrap;">' + p[2] + '</span>' +
              '</div>'
          )
          .join('') +
        '  </div>' +
        '  <div style="padding:14px 24px;background:var(--bg-subtle);border-top:1px solid var(--border-soft);display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:11.5px;color:var(--text-muted);">' +
        '    <span>Workspace Role Allocation:</span>' +
        '    <span class="font-mono tabular-nums" style="color:var(--text-primary);">Administrator: 2 · Contributor: 6 · Reader: 4</span>' +
        '  </div>' +
        '</section>';

      html +=
        '<div class="grid-12" style="gap:20px;align-items:stretch;">' +
        '  <div class="col-span-7" style="display:flex;flex-direction:column;">' + profileCardHtml + '</div>' +
        '  <div class="col-span-5" style="display:flex;flex-direction:column;">' + securityCardHtml + '</div>' +
        '</div>' +
        '<div class="grid-12" style="gap:20px;align-items:stretch;">' +
        '  <div class="col-span-6" style="display:flex;flex-direction:column;">' + appearanceCardHtml + '</div>' +
        '  <div class="col-span-6" style="display:flex;flex-direction:column;">' + myPermissionsCardHtml + '</div>' +
        '</div>';
    } else if (state.activeNav === 'admin-system-config') {
      const sysCfg = state.systemConfig || D.getSystemConfig();
      const tenants = Array.isArray(state.tenantConfigs) ? state.tenantConfigs : [];
      const curTenant = getSelectedAdminTenant() || tenants[0];
      const waCfg = (curTenant && curTenant.whatsapp) || { enabled: true, businessNumber: '+974 5512 8840', displayName: '', provider: 'WhatsApp Cloud API', businessAccountId: '', autoGreeting: true };
      const emCfg = (curTenant && curTenant.email) || { enabled: true, provider: 'Application SMTP', fromName: '', fromAddress: '', replyTo: '', smtpHost: '', smtpPort: 587, smtpUser: '', smtpSecret: '', encryption: 'STARTTLS', sendReceipts: true, sendExpiryAlerts: true };
      const waCleanDigits = String(waCfg.businessNumber || '').replace(/[^\d]/g, '');
      const waVerifyHref = waCleanDigits ? 'https://wa.me/' + waCleanDigits : '#';

      html +=
        '<section class="card">' +
        '  <div class="admin-card-head">' +
        '    <div>' +
        '      <h3 class="admin-card-title">System &amp; Operations Defaults</h3>' +
        '      <p class="admin-card-sub">Configure global accounting currency, fiscal calendar, tax rate, session security, and operational automation</p>' +
        '    </div>' +
        '    <button type="button" class="btn-outline" data-nav-jump="admin-profile" style="height:32px;padding:0 12px;font-size:11.5px;">My Profile →</button>' +
        '  </div>' +
        '  <form id="admin-sys-config-form" class="admin-card-body" style="display:flex;flex-direction:column;gap:18px;">' +
        '    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;">' +
        '      <div>' +
        '        <label for="admin-currency-select" class="field-label">Display Currency</label>' +
        '        <select id="admin-currency-select" class="form-input" style="height:38px;font-size:12px;">' +
        '          <option value="QAR"' + (cur === 'QAR' ? ' selected' : '') + '>QAR — Qatari Riyal</option>' +
        '          <option value="AED"' + (cur === 'AED' ? ' selected' : '') + '>AED — UAE Dirham</option>' +
        '          <option value="USD"' + (cur === 'USD' ? ' selected' : '') + '>USD — US Dollar</option>' +
        '        </select>' +
        '      </div>' +
        '      <div>' +
        '        <label for="admin-sys-fiscal" class="field-label">Fiscal Year Period</label>' +
        '        <select id="admin-sys-fiscal" class="form-input font-mono" style="height:38px;font-size:12px;">' +
        ['JAN–DEC 2026', 'APR 2026–MAR 2027', 'JUL 2026–JUN 2027']
          .map((fy) => '<option value="' + esc(fy) + '"' + (sysCfg.fiscalYear === fy ? ' selected' : '') + '>' + esc(fy) + '</option>')
          .join('') +
        '        </select>' +
        '      </div>' +
        '      <div>' +
        '        <label for="admin-sys-datefmt" class="field-label">Display Date Format</label>' +
        '        <select id="admin-sys-datefmt" class="form-input font-mono" style="height:38px;font-size:12px;">' +
        ['DD-MMM-YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD']
          .map((df) => '<option value="' + esc(df) + '"' + (sysCfg.dateFormat === df ? ' selected' : '') + '>' + esc(df) + '</option>')
          .join('') +
        '        </select>' +
        '      </div>' +
        '      <div>' +
        '        <label for="admin-sys-vat" class="field-label">Default Tax / VAT (%)</label>' +
        '        <input id="admin-sys-vat" type="number" min="0" max="30" step="0.5" class="form-input font-mono tabular-nums" style="height:38px;font-size:12px;" value="' + Number(sysCfg.vatRate || 0) + '" />' +
        '      </div>' +
        '      <div>' +
        '        <label for="admin-sys-timeout" class="field-label">Session Idle Timeout</label>' +
        '        <select id="admin-sys-timeout" class="form-input font-mono" style="height:38px;font-size:12px;">' +
        [
          [30, '30 Minutes'],
          [60, '60 Minutes'],
          [120, '120 Minutes'],
          [480, '8 Hours'],
        ]
          .map((opt) => '<option value="' + opt[0] + '"' + (Number(sysCfg.sessionTimeoutMins || 60) === opt[0] ? ' selected' : '') + '>' + opt[1] + '</option>')
          .join('') +
        '        </select>' +
        '      </div>' +
        '      <div>' +
        '        <label for="admin-sys-sla" class="field-label">Enquiry Follow-Up SLA</label>' +
        '        <select id="admin-sys-sla" class="form-input font-mono" style="height:38px;font-size:12px;">' +
        [
          [12, '12 Hours'],
          [24, '24 Hours'],
          [48, '48 Hours'],
        ]
          .map((opt) => '<option value="' + opt[0] + '"' + (Number(sysCfg.leadSlaHours || 24) === opt[0] ? ' selected' : '') + '>' + opt[1] + '</option>')
          .join('') +
        '        </select>' +
        '      </div>' +
        '    </div>' +
        '    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:0 28px;border-top:1px solid var(--border-soft);padding-top:6px;">' +
        '      <label class="admin-inline-row" style="cursor:pointer;">' +
        '        <div><div style="font-size:12.5px;font-weight:600;color:var(--text-primary);">Renewal Reminder Alerts</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Flag memberships expiring within 7 days</div></div>' +
        '        <input type="checkbox" id="admin-renewal-chk"' + (state.autoRenewalAlert ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;flex-shrink:0;" />' +
        '      </label>' +
        '      <label class="admin-inline-row" style="cursor:pointer;">' +
        '        <div><div style="font-size:12.5px;font-weight:600;color:var(--text-primary);">Auto-Open Receipt Print Preview</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Launch printable voucher view right after saving a receipt</div></div>' +
        '        <input type="checkbox" id="admin-autoprint-chk"' + (sysCfg.autoPrintReceipt ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;flex-shrink:0;" />' +
        '      </label>' +
        '      <label class="admin-inline-row" style="cursor:pointer;border-bottom:none;">' +
        '        <div><div style="font-size:12.5px;font-weight:600;color:var(--text-primary);">Biometric Turnstile Auto-Sync</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Sync staff and member gate punches every 5 minutes</div></div>' +
        '        <input type="checkbox" id="admin-biosync-chk"' + (sysCfg.biometricAutoSync !== false ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;flex-shrink:0;" />' +
        '      </label>' +
        '      <label class="admin-inline-row" style="cursor:pointer;border-bottom:none;">' +
        '        <div><div style="font-size:12.5px;font-weight:600;color:var(--text-primary);">Enforce Company-Wise Channels</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Lock outbound WhatsApp &amp; SMTP identities to selected tenant</div></div>' +
        '        <input type="checkbox" id="admin-tenant-tpl-chk"' + (sysCfg.enforceTenantTemplates !== false ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;flex-shrink:0;" />' +
        '      </label>' +
        '    </div>' +
        '    <div style="padding-top:14px;border-top:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '      <span class="font-mono" style="font-size:11.5px;color:var(--text-muted);">Active Workspace: ' + esc(branch.company) + ' / ' + esc(branch.branch) + ' · ' + esc(cur) + '</span>' +
        '      <button type="submit" class="btn-primary" style="width:auto;height:38px;padding:0 20px;font-size:12px;">Save System Config</button>' +
        '    </div>' +
        '  </form>' +
        '</section>';

      html +=
        '<section class="card" id="admin-tenants-card">' +
        '  <div class="admin-card-head">' +
        '    <div>' +
        '      <h3 class="admin-card-title">Multi-Tenant Communications (WhatsApp &amp; Email)</h3>' +
        '      <p class="admin-card-sub">Configure dedicated WhatsApp numbers and application SMTP email settings per company</p>' +
        '    </div>' +
        '    <div style="display:flex;align-items:center;gap:12px;">' +
        '      <span class="font-mono tabular-nums" style="font-size:12px;color:var(--text-muted);">' + tenants.length + ' Compan' + (tenants.length === 1 ? 'y' : 'ies') + '</span>' +
        '      <button type="button" id="admin-add-tenant-btn" class="btn-outline" style="height:34px;padding:0 14px;font-size:12px;">' + (state.addingTenant ? 'Close Form' : '+ Add Company') + '</button>' +
        '    </div>' +
        '  </div>' +
        (state.addingTenant
          ? '  <form id="admin-create-tenant-form" class="tenant-add-box">' +
            '    <div style="font-size:13px;font-weight:600;color:var(--text-primary);margin-bottom:12px;">Register New Company Tenant</div>' +
            '    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;align-items:end;">' +
            '      <div><label class="field-label" for="new-ten-name">Company Name<span class="required-mark">*</span></label><input id="new-ten-name" required type="text" class="form-input" style="height:38px;font-size:12px;" placeholder="e.g. Apex Fitness Doha" /></div>' +
            '      <div><label class="field-label" for="new-ten-wa">WhatsApp Business Number<span class="required-mark">*</span></label><input id="new-ten-wa" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" placeholder="+974 5500 2233" /></div>' +
            '      <div><label class="field-label" for="new-ten-email">Application From Email<span class="required-mark">*</span></label><input id="new-ten-email" required type="email" class="form-input" style="height:38px;font-size:12px;" placeholder="noreply@apexfitness.qa" /></div>' +
            '      <div><label class="field-label" for="new-ten-smtp">SMTP Host</label><input id="new-ten-smtp" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" placeholder="smtp.apexfitness.qa" /></div>' +
            '      <div><label class="field-label" for="new-ten-branches">Branches</label><input id="new-ten-branches" type="number" min="1" value="1" class="form-input font-mono" style="height:38px;font-size:12px;" /></div>' +
            '      <div style="display:flex;gap:8px;">' +
            '        <button type="submit" class="btn-primary" style="width:auto;height:38px;padding:0 16px;font-size:12px;">Create Company</button>' +
            '        <button type="button" id="admin-cancel-add-tenant" class="btn-outline" style="height:38px;padding:0 14px;font-size:12px;">Cancel</button>' +
            '      </div>' +
            '    </div>' +
            '  </form>'
          : '') +
        (curTenant
          ? '  <div class="tenant-toolbar">' +
            '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;flex:1;min-width:260px;">' +
            '      <div style="min-width:260px;flex:0 1 320px;">' +
            '        <label class="field-label" for="admin-tenant-select" style="margin-bottom:4px;">Selected Company Tenant</label>' +
            '        <select id="admin-tenant-select" class="form-input" style="height:38px;font-size:12px;font-weight:600;">' +
            tenants
              .map(
                (t) =>
                  '<option value="' + esc(t.id) + '"' + (t.id === curTenant.id ? ' selected' : '') + '>' +
                  esc(t.companyName) + ' (' + esc(t.tenantCode) + ')' +
                  '</option>'
              )
              .join('') +
            '        </select>' +
            '      </div>' +
            '      <div class="font-mono tabular-nums" style="font-size:12px;color:var(--text-muted);padding-top:18px;">' +
            esc(curTenant.tenantCode) + ' · ' + Number(curTenant.branchesCount || 1) + ' Branch' + (Number(curTenant.branchesCount || 1) > 1 ? 'es' : '') + ' · ' +
            '<span style="font-weight:600;color:' + (curTenant.active !== false ? 'var(--accent)' : 'var(--text-muted)') + ';">' + (curTenant.active !== false ? 'Active' : 'Paused') + '</span>' +
            '      </div>' +
            '    </div>' +
            '    <label class="toggle-control" style="padding-top:14px;">' +
            '      <span class="field-label" style="margin:0;">Tenant Active</span>' +
            '      <span class="toggle-switch"><input id="admin-tenant-active-chk" type="checkbox"' + (curTenant.active !== false ? ' checked' : '') + ' /><span class="toggle-slider"></span></span>' +
            '    </label>' +
            '  </div>' +
            '  <div class="tenant-config-grid">' +
            '    <div class="tenant-pane">' +
            '      <div class="tenant-pane-head">' +
            '        <div>' +
            '          <div style="font-size:14px;font-weight:600;color:var(--text-primary);">WhatsApp Business Gateway</div>' +
            '          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Dedicated WhatsApp sender for ' + esc(curTenant.companyName) + '</div>' +
            '        </div>' +
            '        <label class="toggle-control" style="gap:8px;">' +
            '          <span style="font-size:12px;font-weight:600;color:' + (waCfg.enabled !== false ? 'var(--accent)' : 'var(--text-muted)') + ';">' + (waCfg.enabled !== false ? 'Enabled' : 'Disabled') + '</span>' +
            '          <span class="toggle-switch"><input id="admin-wa-enabled" type="checkbox"' + (waCfg.enabled !== false ? ' checked' : '') + ' aria-label="Enable company WhatsApp" /><span class="toggle-slider"></span></span>' +
            '        </label>' +
            '      </div>' +
            '      <form id="admin-wa-form" style="display:flex;flex-direction:column;gap:14px;flex:1;">' +
            '        <div class="tenant-form-grid">' +
            '          <div>' +
            '            <label class="field-label" for="admin-wa-number">WhatsApp Business Number<span class="required-mark">*</span></label>' +
            '            <input id="admin-wa-number" required type="text" class="form-input font-mono tabular-nums" style="height:38px;font-size:12px;" value="' + esc(waCfg.businessNumber || '') + '" placeholder="+974 5512 8840" />' +
            '          </div>' +
            '          <div>' +
            '            <label class="field-label" for="admin-wa-display">Sender Display Name</label>' +
            '            <input id="admin-wa-display" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(waCfg.displayName || '') + '" placeholder="Company Concierge" />' +
            '          </div>' +
            '          <div>' +
            '            <label class="field-label" for="admin-wa-provider">Gateway Provider</label>' +
            '            <select id="admin-wa-provider" class="form-input" style="height:38px;font-size:12px;">' +
            ['WhatsApp Cloud API', 'Meta BSP Relay', 'Twilio WhatsApp Business', '360dialog API']
              .map((p) => '<option value="' + esc(p) + '"' + (waCfg.provider === p ? ' selected' : '') + '>' + esc(p) + '</option>')
              .join('') +
            '            </select>' +
            '          </div>' +
            '          <div>' +
            '            <label class="field-label" for="admin-wa-account-id">Business Account / Phone ID</label>' +
            '            <input id="admin-wa-account-id" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(waCfg.businessAccountId || '') + '" placeholder="WABA-974-..." />' +
            '          </div>' +
            '        </div>' +
            '        <label class="admin-inline-row" style="border-top:1px solid var(--border-soft);border-bottom:none;padding:14px 0 0;cursor:pointer;">' +
            '          <div><div style="font-size:12.5px;font-weight:600;color:var(--text-primary);">Auto-Send WhatsApp Welcome &amp; Enquiry Ack</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Send automatic WhatsApp greeting when a new member or enquiry is created</div></div>' +
            '          <input type="checkbox" id="admin-wa-greeting"' + (waCfg.autoGreeting !== false ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;flex-shrink:0;" />' +
            '        </label>' +
            '        <div style="margin-top:auto;padding-top:14px;border-top:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
            (waCleanDigits
              ? '          <a href="' + esc(waVerifyHref) + '" target="_blank" rel="noopener noreferrer" class="wa-quick-link" style="height:34px;padding:0 12px;font-size:12px;">Verify in WhatsApp ↗</a>'
              : '          <span style="font-size:11.5px;color:var(--text-muted);">Include country code (e.g. +974)</span>') +
            '          <button type="submit" class="btn-primary" style="width:auto;height:38px;padding:0 18px;font-size:12px;">Save WhatsApp Config</button>' +
            '        </div>' +
            '      </form>' +
            '    </div>' +
            '    <div class="tenant-pane">' +
            '      <div class="tenant-pane-head">' +
            '        <div>' +
            '          <div style="font-size:14px;font-weight:600;color:var(--text-primary);">Application Email (SMTP)</div>' +
            '          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Company-level outbound email identity for ' + esc(curTenant.companyName) + '</div>' +
            '        </div>' +
            '        <label class="toggle-control" style="gap:8px;">' +
            '          <span style="font-size:12px;font-weight:600;color:' + (emCfg.enabled !== false ? 'var(--accent)' : 'var(--text-muted)') + ';">' + (emCfg.enabled !== false ? 'Enabled' : 'Disabled') + '</span>' +
            '          <span class="toggle-switch"><input id="admin-email-enabled" type="checkbox"' + (emCfg.enabled !== false ? ' checked' : '') + ' aria-label="Enable company email" /><span class="toggle-slider"></span></span>' +
            '        </label>' +
            '      </div>' +
            '      <form id="admin-email-form" style="display:flex;flex-direction:column;gap:14px;flex:1;">' +
            '        <div class="tenant-form-grid">' +
            '          <div>' +
            '            <label class="field-label" for="admin-email-from-name">From Display Name</label>' +
            '            <input id="admin-email-from-name" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(emCfg.fromName || '') + '" placeholder="Company Notifications" />' +
            '          </div>' +
            '          <div>' +
            '            <label class="field-label" for="admin-email-from-addr">From Email Address<span class="required-mark">*</span></label>' +
            '            <input id="admin-email-from-addr" required type="email" class="form-input" style="height:38px;font-size:12px;" value="' + esc(emCfg.fromAddress || '') + '" placeholder="noreply@company.com" />' +
            '          </div>' +
            '          <div>' +
            '            <label class="field-label" for="admin-email-provider">Mail Provider</label>' +
            '            <select id="admin-email-provider" class="form-input" style="height:38px;font-size:12px;">' +
            ['Application SMTP', 'SendGrid Relay', 'Microsoft 365 / Graph', 'Amazon SES', 'Google Workspace Relay']
              .map((p) => '<option value="' + esc(p) + '"' + (emCfg.provider === p ? ' selected' : '') + '>' + esc(p) + '</option>')
              .join('') +
            '            </select>' +
            '          </div>' +
            '          <div>' +
            '            <label class="field-label" for="admin-email-reply-to">Reply-To Email</label>' +
            '            <input id="admin-email-reply-to" type="email" class="form-input" style="height:38px;font-size:12px;" value="' + esc(emCfg.replyTo || '') + '" placeholder="support@company.com" />' +
            '          </div>' +
            '        </div>' +
            '        <div class="tenant-smtp-row">' +
            '          <div>' +
            '            <label class="field-label" for="admin-email-host">SMTP Host<span class="required-mark">*</span></label>' +
            '            <input id="admin-email-host" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(emCfg.smtpHost || '') + '" placeholder="smtp.company.com" />' +
            '          </div>' +
            '          <div>' +
            '            <label class="field-label" for="admin-email-port">Port</label>' +
            '            <input id="admin-email-port" type="number" min="1" max="65535" class="form-input font-mono tabular-nums" style="height:38px;font-size:12px;" value="' + Number(emCfg.smtpPort || 587) + '" />' +
            '          </div>' +
            '          <div>' +
            '            <label class="field-label" for="admin-email-encryption">Encryption</label>' +
            '            <select id="admin-email-encryption" class="form-input" style="height:38px;font-size:12px;">' +
            ['STARTTLS', 'SSL/TLS', 'None']
              .map((enc) => '<option value="' + esc(enc) + '"' + (emCfg.encryption === enc ? ' selected' : '') + '>' + esc(enc) + '</option>')
              .join('') +
            '            </select>' +
            '          </div>' +
            '        </div>' +
            '        <div class="tenant-form-grid">' +
            '          <div>' +
            '            <label class="field-label" for="admin-email-user">SMTP Username</label>' +
            '            <input id="admin-email-user" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(emCfg.smtpUser || '') + '" placeholder="mailer@company.com" />' +
            '          </div>' +
            '          <div>' +
            '            <label class="field-label" for="admin-email-secret">SMTP Password / API Key</label>' +
            '            <div style="display:flex;gap:8px;">' +
            '              <input id="admin-email-secret" type="' + (state.showEmailSecret ? 'text' : 'password') + '" class="form-input font-mono" style="height:38px;font-size:12px;flex:1;min-width:0;" value="' + esc(emCfg.smtpSecret || '') + '" placeholder="App password or token" />' +
            '              <button type="button" id="admin-toggle-email-secret" class="btn-outline" style="height:38px;padding:0 12px;font-size:11px;flex-shrink:0;">' + (state.showEmailSecret ? 'Hide' : 'Show') + '</button>' +
            '            </div>' +
            '          </div>' +
            '        </div>' +
            '        <div style="display:flex;flex-wrap:wrap;gap:24px;padding-top:12px;border-top:1px solid var(--border-soft);">' +
            '          <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:12px;">' +
            '            <input type="checkbox" id="admin-email-receipts"' + (emCfg.sendReceipts !== false ? ' checked' : '') + ' style="accent-color:#0d9488;width:15px;height:15px;" />' +
            '            <span style="font-weight:500;color:var(--text-primary);">Auto-email payment receipts</span>' +
            '          </label>' +
            '          <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:12px;">' +
            '            <input type="checkbox" id="admin-email-expiry"' + (emCfg.sendExpiryAlerts !== false ? ' checked' : '') + ' style="accent-color:#0d9488;width:15px;height:15px;" />' +
            '            <span style="font-weight:500;color:var(--text-primary);">Expiry reminder emails</span>' +
            '          </label>' +
            '        </div>' +
            '        <div style="margin-top:auto;padding-top:14px;border-top:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
            '          <button type="button" id="admin-test-email-btn" class="btn-outline" style="height:36px;padding:0 14px;font-size:12px;">Send Test Email</button>' +
            '          <button type="submit" class="btn-primary" style="width:auto;height:38px;padding:0 18px;font-size:12px;">Save Email Config</button>' +
            '        </div>' +
            '      </form>' +
            '    </div>' +
            '  </div>'
          : '') +
        '</section>';

      html +=
        '<section class="card">' +
        '  <div class="admin-card-head">' +
        '    <div>' +
        '      <h3 class="admin-card-title">Configured Companies Directory</h3>' +
        '      <p class="admin-card-sub">Select any company row to edit its WhatsApp sender or application SMTP email settings</p>' +
        '    </div>' +
        '  </div>' +
        '  <div class="data-table-wrap" style="overflow-x:auto;">' +
        '    <table class="data-table' + (state.compactTables ? ' compact' : '') + '">' +
        '      <thead><tr>' +
        '        <th>Company &amp; Code</th>' +
        '        <th class="num">Branches</th>' +
        '        <th>WhatsApp Number</th>' +
        '        <th>Application From Email</th>' +
        '        <th>SMTP Server</th>' +
        '        <th style="text-align:center;">Status</th>' +
        '        <th style="text-align:center;">Action</th>' +
        '      </tr></thead>' +
        '      <tbody>' +
        tenants
          .map((t) => {
            const isSel = curTenant && t.id === curTenant.id;
            const tWa = t.whatsapp || {};
            const tEm = t.email || {};
            return (
              '<tr style="' + (isSel ? 'background:var(--accent-soft);' : '') + '">' +
              '  <td><div class="bold" style="color:var(--text-primary);">' + esc(t.companyName) + '</div><div class="mono" style="font-size:11px;color:var(--text-muted);">' + esc(t.tenantCode) + '</div></td>' +
              '  <td class="num mono">' + Number(t.branchesCount || 1) + '</td>' +
              '  <td><div class="mono" style="color:var(--text-primary);">' + esc(tWa.businessNumber || 'Not set') + '</div><div style="font-size:11px;color:var(--text-muted);">' + esc(tWa.provider || 'WhatsApp Cloud API') + (tWa.enabled === false ? ' · Disabled' : '') + '</div></td>' +
              '  <td><div style="color:var(--text-primary);">' + esc(tEm.fromAddress || 'Not set') + '</div><div style="font-size:11px;color:var(--text-muted);">' + esc(tEm.provider || 'Application SMTP') + (tEm.enabled === false ? ' · Disabled' : '') + '</div></td>' +
              '  <td class="mono">' + esc((tEm.smtpHost || '-') + ':' + (tEm.smtpPort || 587)) + '</td>' +
              '  <td style="text-align:center;"><span class="status-badge ' + (t.active !== false ? 'active' : 'inactive') + '">' + (t.active !== false ? 'ACTIVE' : 'PAUSED') + '</span></td>' +
              '  <td style="text-align:center;"><button type="button" class="btn-outline" data-select-tenant="' + esc(t.id) + '" style="height:28px;padding:0 12px;font-size:11px;">' + (isSel ? 'Editing' : 'Configure') + '</button></td>' +
              '</tr>'
            );
          })
          .join('') +
        '      </tbody>' +
        '    </table>' +
        '  </div>' +
        '</section>';

      const activeTenantCount = tenants.filter((t) => t.active !== false).length;
      const waReadyCount = tenants.filter((t) => t.whatsapp && t.whatsapp.enabled !== false).length;
      const smtpReadyCount = tenants.filter((t) => t.email && t.email.enabled !== false).length;

      const activityReportsCard =
        '<section class="card" style="display:flex;flex-direction:column;height:100%;">' +
        '  <div class="admin-card-head">' +
        '    <div>' +
        '      <h3 class="admin-card-title">System Activity &amp; Audit Reports</h3>' +
        '      <p class="admin-card-sub">Inspect application metrics, user access logs, errors, and automation dispatches</p>' +
        '    </div>' +
        '  </div>' +
        '  <div style="font-size:12.5px;flex:1;">' +
        [
          ['Dashboard Activity Metrics', 'View application usage and branch throughput'],
          ['Top Active Users', 'Report of page views aggregated by staff user'],
          ['Application Error Log', 'Inspect API, SMTP relay, and webhook errors'],
          ['Page Performance Audit', 'Latency and response breakdown by module'],
          ['Automations & Broadcast Log', 'Execution history for WhatsApp and email triggers'],
        ]
          .map(
            (r) =>
              '<button type="button" class="dropdown-item" data-toast="Opened ' + esc(r[0]) + '." style="padding:13px 24px;border-radius:0;border-bottom:1px solid var(--border-soft);justify-content:space-between;">' +
              '  <div><div style="font-weight:600;color:var(--accent);">' + esc(r[0]) + '</div><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">' + esc(r[1]) + '</div></div>' +
              '  <span style="color:var(--text-muted);font-size:14px;">›</span>' +
              '</button>'
          )
          .join('') +
        '  </div>' +
        '</section>';

      const envAccessCard =
        '<section class="card" style="display:flex;flex-direction:column;height:100%;">' +
        '  <div class="admin-card-head">' +
        '    <div>' +
        '      <h3 class="admin-card-title">Workspace Roles &amp; System Health</h3>' +
        '      <p class="admin-card-sub">Role distribution and live gateway readiness across configured tenants</p>' +
        '    </div>' +
        '  </div>' +
        '  <div style="font-size:12.5px;flex:1;">' +
        [
          ['Active Company Tenants', activeTenantCount + ' of ' + tenants.length + ' enabled'],
          ['WhatsApp Gateways Ready', waReadyCount + ' of ' + tenants.length + ' connected'],
          ['SMTP Mail Servers Ready', smtpReadyCount + ' of ' + tenants.length + ' active'],
          ['Administrator Accounts', '2 users · Full system access'],
          ['Contributor & Reader Accounts', '6 contributors · 4 readers'],
        ]
          .map(
            (row) =>
              '<div style="padding:13px 24px;border-bottom:1px solid var(--border-soft);display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
              '  <span style="font-weight:600;color:var(--text-primary);">' + esc(row[0]) + '</span>' +
              '  <span class="font-mono tabular-nums" style="font-size:12px;font-weight:600;color:var(--accent);">' + esc(row[1]) + '</span>' +
              '</div>'
          )
          .join('') +
        '  </div>' +
        '</section>';

      html +=
        '<div class="grid-12" style="gap:20px;align-items:stretch;">' +
        '  <div class="col-span-7" style="display:flex;flex-direction:column;">' + activityReportsCard + '</div>' +
        '  <div class="col-span-5" style="display:flex;flex-direction:column;">' + envAccessCard + '</div>' +
        '</div>';
    } else if (state.activeNav === 'masters-main-category' || state.activeNav === 'masters-sub-category' || state.activeNav === 'masters-packages') {
      const mq = (state.masterSearch || q).trim().toLowerCase();
      let masterType = 'main-category';
      let secTitle = 'Main Category';
      let secSub = 'Create and manage top-level membership, PT, and retail categories';
      let createLabel = '+ Create';
      let headersHtml = '';
      let filtered = [];
      let rowsHtml = '';
      let colCount = 7;

      if (state.activeNav === 'masters-main-category') {
        masterType = 'main-category';
        secTitle = 'Main Category';
        secSub = 'Click any saved record or pencil icon to edit, or create a new main category';
        filtered = (state.masters.mainCategories || []).filter((m) =>
          !mq ? true : m.code.toLowerCase().includes(mq) || m.name.toLowerCase().includes(mq) || (m.description || '').toLowerCase().includes(mq)
        );
        colCount = 7;
        headersHtml =
          '<th style="width:48px;text-align:center;">Edit</th>' +
          '<th style="text-align:left;">Code</th>' +
          '<th style="text-align:left;">Category Name</th>' +
          '<th style="text-align:right;">Tax Rate</th>' +
          '<th style="text-align:right;">Sub Categories</th>' +
          '<th style="text-align:left;">Description</th>' +
          '<th style="text-align:center;">Active</th>';
      } else if (state.activeNav === 'masters-sub-category') {
        masterType = 'sub-category';
        secTitle = 'Sub Category';
        secSub = 'Click any saved record or pencil icon to edit, or create a new sub category';
        filtered = (state.masters.subCategories || []).filter((s) =>
          !mq ? true : s.code.toLowerCase().includes(mq) || s.name.toLowerCase().includes(mq) || s.mainCategory.toLowerCase().includes(mq)
        );
        colCount = 7;
        headersHtml =
          '<th style="width:48px;text-align:center;">Edit</th>' +
          '<th style="text-align:left;">Code</th>' +
          '<th style="text-align:left;">Sub Category</th>' +
          '<th style="text-align:left;">Main Category</th>' +
          '<th style="text-align:left;">Duration Rule</th>' +
          '<th style="text-align:right;">Packages</th>' +
          '<th style="text-align:center;">Active</th>';
      } else {
        masterType = 'package';
        secTitle = 'Packages List';
        secSub = 'Click any saved package or pencil icon to edit, or create a new package / item';
        filtered = (state.masters.packages || []).filter((p) =>
          !mq ? true : p.itemDescription.toLowerCase().includes(mq) || (p.detailDescription || '').toLowerCase().includes(mq) || p.subCategory.toLowerCase().includes(mq) || p.unit.toLowerCase().includes(mq)
        );
        colCount = 9;
        headersHtml =
          '<th style="width:48px;text-align:center;">Edit</th>' +
          '<th style="text-align:left;">Item Description</th>' +
          '<th style="text-align:left;">Detail Description</th>' +
          '<th style="text-align:left;">Sub Category</th>' +
          '<th style="text-align:left;">Unit#</th>' +
          '<th style="text-align:right;">Rate</th>' +
          '<th style="text-align:right;">Period</th>' +
          '<th style="text-align:center;">Stock Item</th>' +
          '<th style="text-align:center;">Active</th>';
      }

      const meta = paginateRows(filtered, state.tablePage, state.tablePageSize);
      state.tablePage = meta.safePage;

      if (meta.pageRows.length === 0) {
        rowsHtml = '<tr><td colspan="' + colCount + '" style="text-align:center;padding:28px;color:var(--text-muted);">No matching records found. Click "+ Create" to add one.</td></tr>';
      } else if (masterType === 'main-category') {
        rowsHtml = meta.pageRows
          .map((m) => {
            const subCount = (state.masters.subCategories || []).filter((s) => s.mainCategory.toLowerCase() === m.name.toLowerCase()).length;
            return (
              '<tr class="clickable-row" data-master-edit-type="main-category" data-master-edit-id="' + esc(m.id) + '">' +
              '  <td style="text-align:center;"><button type="button" class="row-edit-btn" title="Edit Main Category">' + EDIT_ICON_SVG + '</button></td>' +
              '  <td class="font-mono" style="text-align:left;font-weight:600;color:var(--accent);">' + esc(m.code) + '</td>' +
              '  <td style="text-align:left;font-weight:600;">' + esc(m.name) + '</td>' +
              '  <td class="font-mono tabular-nums" style="text-align:right;">' + esc(m.taxRate || '0%') + '</td>' +
              '  <td class="font-mono tabular-nums" style="text-align:right;">' + subCount + '</td>' +
              '  <td style="text-align:left;color:var(--text-muted);">' + esc(m.description || '—') + '</td>' +
              '  <td style="text-align:center;font-weight:700;color:' + (m.active ? '#059669' : 'var(--text-muted)') + ';">' + (m.active ? '✓' : '—') + '</td>' +
              '</tr>'
            );
          })
          .join('');
      } else if (masterType === 'sub-category') {
        rowsHtml = meta.pageRows
          .map((s) => {
            const pkgCount = (state.masters.packages || []).filter((p) => p.subCategory.toLowerCase() === s.name.toLowerCase()).length;
            return (
              '<tr class="clickable-row" data-master-edit-type="sub-category" data-master-edit-id="' + esc(s.id) + '">' +
              '  <td style="text-align:center;"><button type="button" class="row-edit-btn" title="Edit Sub Category">' + EDIT_ICON_SVG + '</button></td>' +
              '  <td class="font-mono" style="text-align:left;font-weight:600;color:var(--accent);">' + esc(s.code) + '</td>' +
              '  <td style="text-align:left;font-weight:600;">' + esc(s.name) + '</td>' +
              '  <td style="text-align:left;">' + esc(s.mainCategory) + '</td>' +
              '  <td class="font-mono" style="text-align:left;color:var(--text-muted);">' + esc(s.durationRule || '—') + '</td>' +
              '  <td class="font-mono tabular-nums" style="text-align:right;">' + pkgCount + '</td>' +
              '  <td style="text-align:center;font-weight:700;color:' + (s.active ? '#059669' : 'var(--text-muted)') + ';">' + (s.active ? '✓' : '—') + '</td>' +
              '</tr>'
            );
          })
          .join('');
      } else {
        rowsHtml = meta.pageRows
          .map(
            (p) =>
              '<tr class="clickable-row" data-master-edit-type="package" data-master-edit-id="' + esc(p.id) + '">' +
              '  <td style="text-align:center;"><button type="button" class="row-edit-btn" title="Edit Package">' + EDIT_ICON_SVG + '</button></td>' +
              '  <td style="text-align:left;font-weight:600;">' + esc(p.itemDescription) + '</td>' +
              '  <td style="text-align:left;color:var(--text-secondary);">' + esc(p.detailDescription || p.itemDescription) + '</td>' +
              '  <td style="text-align:left;">' + esc(p.subCategory) + '</td>' +
              '  <td class="font-mono" style="text-align:left;color:var(--accent);">' + esc(p.unit) + '</td>' +
              '  <td class="font-mono tabular-nums" style="text-align:right;font-weight:600;">' + Number(p.rate).toFixed(2) + '</td>' +
              '  <td class="font-mono tabular-nums" style="text-align:right;">' + p.period + '</td>' +
              '  <td style="text-align:center;font-weight:700;color:' + (p.stockItem ? '#059669' : 'var(--text-muted)') + ';">' + (p.stockItem ? '✓' : '—') + '</td>' +
              '  <td style="text-align:center;font-weight:700;color:' + (p.active ? '#059669' : 'var(--text-muted)') + ';">' + (p.active ? '✓' : '—') + '</td>' +
              '</tr>'
          )
          .join('');
      }

      html +=
        '<section class="card">' +
        '  <div class="master-toolbar-bar">' +
        '    <div><h2 class="section-title">' + esc(secTitle) + '</h2><p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(secSub) + '</p></div>' +
        '    <div class="master-toolbar-actions">' +
        '      <input type="search" id="master-search-input" class="search-input" style="width:220px;padding-left:12px;" value="' + esc(state.masterSearch) + '" placeholder="Search records..." />' +
        '      <button type="button" id="master-create-btn" data-master-create="' + esc(masterType) + '" class="btn-primary" style="width:auto;height:34px;padding:0 14px;font-size:12px;">' + createLabel + '</button>' +
        '      <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 350px);overflow:auto;">' +
        '    <table class="data-table' + (state.compactTables ? ' compact' : '') + '">' +
        '      <thead><tr>' + headersHtml + '</tr></thead>' +
        '      <tbody>' + rowsHtml + '</tbody>' +
        '    </table>' +
        '  </div>' +
        renderPaginationBar(meta, state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'tx-customers') {
      const ds = getReportDataset('tx-customers', { customerFilter: state.customerTab });
      const cq = state.customerSearch || q;
      const built = buildInteractiveReportMarkup({
        scopeKey: 'tx-customers',
        baseKey: 'tx-customers',
        dataset: ds,
        searchValue: cq,
        page: state.tablePage,
        pageSize: state.tablePageSize,
        hideSearch: true,
        leadingActionHeader: 'Edit',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-open-customer="' + esc(row._rawCustomer.id) + '" tabindex="0"',
        renderLeadingCell: () => '<td style="text-align:center;"><button type="button" class="row-edit-btn" title="Open Customer Profile">' + EDIT_ICON_SVG + '</button></td>',
        extraButtonsHtml: '<button type="button" id="tx-cust-create-btn" class="btn-primary" style="width:auto;height:32px;padding:0 12px;font-size:11px;">+ Create</button>',
      });
      state.tablePage = built.meta.safePage;

      const allCount = (state.customers || []).length;
      const activeCount = (state.customers || []).filter((c) => c.status === 'ACTIVE').length;
      const newCount = (state.customers || []).filter((c) => c.isNew).length;
      const inactiveCount = (state.customers || []).filter((c) => c.status === 'INACTIVE').length;

      const tabs = [
        ['ALL', 'All (' + allCount + ')'],
        ['ACTIVE', 'Active (' + activeCount + ')'],
        ['NEW', 'New (' + newCount + ')'],
        ['INACTIVE', 'Inactive (' + inactiveCount + ')'],
        ['BALANCE', 'Balance Due'],
        ['PT', 'Personal Training'],
        ['EXPIRING', 'Expiring'],
      ];

      html +=
        '<section class="card" id="active-tx-card">' +
        '  <div class="master-toolbar-bar">' +
        '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">' +
        '      <input type="search" id="tx-cust-search-input" class="search-input" style="width:230px;padding-left:12px;" value="' + esc(state.customerSearch) + '" placeholder="Search code#, name, mobile, trainer..." />' +
        '      <div class="seg-group" style="flex-wrap:wrap;">' +
        tabs.map((t) => '<button type="button" class="seg-btn' + (state.customerTab === t[0] ? ' active' : '') + '" data-tx-cust-tab="' + t[0] + '">' + t[1] + '</button>').join('') +
        '      </div>' +
        '    </div>' +
        '    <div class="master-toolbar-actions">' +
        '      <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '    </div>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 410px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'tx-receipt') {
      const ds = getReportDataset('tx-receipt');
      const rptSearch = state.reportSearch['tx-receipt'] != null ? state.reportSearch['tx-receipt'] : q;
      const built = buildInteractiveReportMarkup({
        scopeKey: 'tx-receipt',
        baseKey: 'tx-receipt',
        dataset: ds,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
        leadingActionHeader: 'Action',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-open-invoice="' + esc(row._rawInvoice.id) + '" tabindex="0"',
        renderLeadingCell: (row) =>
          '<td style="text-align:center;white-space:nowrap;">' +
          '  <button type="button" class="row-edit-btn" title="Open Invoice Receipt">' + EDIT_ICON_SVG + '</button>' +
          '  <button type="button" class="row-edit-btn" data-quick-print-inv="' + esc(row._rawInvoice.id) + '" title="Receipt Print" style="color:var(--accent);">⎙</button>' +
          '</td>',
        extraButtonsHtml: '<button type="button" id="tx-receipt-create-btn" class="btn-primary" style="width:auto;height:32px;padding:0 12px;font-size:11px;">+ Create Receipt</button>',
      });
      state.tablePage = built.meta.safePage;

      const headingTitle = built.activePrivObj ? built.activePrivObj.name : ds.title;
      const headingSub = built.activePrivObj && built.activePrivObj.description
        ? built.activePrivObj.description
        : 'Click any receipt row or edit icon to open Invoice Receipt & Print';

      html +=
        '<section class="card" id="active-tx-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">' + esc(headingTitle) + (built.activePrivObj ? ' <span style="font-size:11px;font-weight:600;color:var(--accent);">· Private Report</span>' : '') + '</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(headingSub) + '</p>' +
        '    </div>' +
        '    <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 380px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'tx-petty-cash') {
      const ds = getReportDataset('tx-petty-cash');
      const rptSearch = state.reportSearch['tx-petty-cash'] != null ? state.reportSearch['tx-petty-cash'] : q;
      const built = buildInteractiveReportMarkup({
        scopeKey: 'tx-petty-cash',
        baseKey: 'tx-petty-cash',
        dataset: ds,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
        leadingActionHeader: 'Edit',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-open-petty="' + esc(row._rawPetty.id) + '" tabindex="0"',
        renderLeadingCell: (row) =>
          '<td style="text-align:center;white-space:nowrap;">' +
          '  <button type="button" class="row-edit-btn" title="Edit Petty Cash Voucher">' + EDIT_ICON_SVG + '</button>' +
          '  <button type="button" class="row-edit-btn" data-quick-print-petty="' + esc(row._rawPetty.id) + '" title="Print Petty Cash Voucher" style="color:var(--accent);">⎙</button>' +
          '</td>',
        extraButtonsHtml: '<button type="button" id="tx-petty-create-btn" class="btn-primary" style="width:auto;height:32px;padding:0 14px;font-size:11px;">+ Create</button>',
      });
      state.tablePage = built.meta.safePage;

      const headingTitle = built.activePrivObj ? built.activePrivObj.name : ds.title;
      const headingSub = built.activePrivObj && built.activePrivObj.description
        ? built.activePrivObj.description
        : ds.subtitle;

      html +=
        '<section class="card" id="active-tx-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">' + esc(headingTitle) + (built.activePrivObj ? ' <span style="font-size:11px;font-weight:600;color:var(--accent);">· Private Report</span>' : '') + '</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(headingSub) + '</p>' +
        '    </div>' +
        '    <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '  </div>' +
        '  <div class="petty-date-bar">' +
        '    <div><label class="field-label" for="petty-from-date">From</label><input id="petty-from-date" type="date" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(state.pettyFromDate) + '" /></div>' +
        '    <div><label class="field-label" for="petty-to-date">To</label><input id="petty-to-date" type="date" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(state.pettyToDate) + '" /></div>' +
        '    <div><button type="button" id="petty-reset-dates" class="btn-outline" style="height:36px;padding:0 12px;font-size:11px;white-space:nowrap;">Full Year 2026</button></div>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 430px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'tx-bank') {
      const ds = getReportDataset('tx-bank');
      const rptSearch = state.reportSearch['tx-bank'] != null ? state.reportSearch['tx-bank'] : q;
      const built = buildInteractiveReportMarkup({
        scopeKey: 'tx-bank',
        baseKey: 'tx-bank',
        dataset: ds,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
        leadingActionHeader: 'Edit',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-open-bank="' + esc(row._rawBank.id) + '" tabindex="0"',
        renderLeadingCell: (row) =>
          '<td style="text-align:center;white-space:nowrap;">' +
          '  <button type="button" class="row-edit-btn" title="Edit Bank Transaction">' + EDIT_ICON_SVG + '</button>' +
          '  <button type="button" class="row-edit-btn" data-quick-print-bank="' + esc(row._rawBank.id) + '" title="Print Contra Voucher" style="color:var(--accent);">⎙</button>' +
          '</td>',
        extraButtonsHtml: '<button type="button" id="tx-bank-create-btn" class="btn-primary" style="width:auto;height:32px;padding:0 14px;font-size:11px;">+ Create</button>',
      });
      state.tablePage = built.meta.safePage;

      const headingTitle = built.activePrivObj ? built.activePrivObj.name : ds.title;
      const headingSub = built.activePrivObj && built.activePrivObj.description
        ? built.activePrivObj.description
        : ds.subtitle;

      html +=
        '<section class="card" id="active-tx-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">' + esc(headingTitle) + (built.activePrivObj ? ' <span style="font-size:11px;font-weight:600;color:var(--accent);">· Private Report</span>' : '') + '</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(headingSub) + '</p>' +
        '    </div>' +
        '    <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 380px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'tx-invoice-return') {
      const ds = getReportDataset('tx-invoice-return');
      const rptSearch = state.reportSearch['tx-invoice-return'] != null ? state.reportSearch['tx-invoice-return'] : q;
      const built = buildInteractiveReportMarkup({
        scopeKey: 'tx-invoice-return',
        baseKey: 'tx-invoice-return',
        dataset: ds,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
        leadingActionHeader: 'Edit',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-open-return="' + esc(row._rawReturn.id) + '" tabindex="0"',
        renderLeadingCell: (row) =>
          '<td style="text-align:center;white-space:nowrap;">' +
          '  <button type="button" class="row-edit-btn" title="Edit Invoice Return">' + EDIT_ICON_SVG + '</button>' +
          '  <button type="button" class="row-edit-btn" data-quick-print-return="' + esc(row._rawReturn.id) + '" title="Print Return Receipt" style="color:var(--accent);">⎙</button>' +
          '</td>',
        extraButtonsHtml: '<button type="button" id="tx-return-create-btn" class="btn-primary" style="width:auto;height:32px;padding:0 14px;font-size:11px;">+ Create</button>',
      });
      state.tablePage = built.meta.safePage;

      const headingTitle = built.activePrivObj ? built.activePrivObj.name : ds.title;
      const headingSub = built.activePrivObj && built.activePrivObj.description
        ? built.activePrivObj.description
        : ds.subtitle;

      html +=
        '<section class="card" id="active-tx-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">' + esc(headingTitle) + (built.activePrivObj ? ' <span style="font-size:11px;font-weight:600;color:var(--accent);">· Private Report</span>' : '') + '</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(headingSub) + '</p>' +
        '    </div>' +
        '    <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '  </div>' +
        '  <div class="petty-date-bar">' +
        '    <div><label class="field-label" for="return-from-date">From</label><input id="return-from-date" type="date" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(state.returnFromDate) + '" /></div>' +
        '    <div><label class="field-label" for="return-to-date">To</label><input id="return-to-date" type="date" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(state.returnToDate) + '" /></div>' +
        '    <div><button type="button" id="return-reset-dates" class="btn-outline" style="height:36px;padding:0 12px;font-size:11px;white-space:nowrap;">Full Year 2026</button></div>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 430px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'tx-journal') {
      const ds = getReportDataset('tx-journal');
      const rptSearch = state.reportSearch['tx-journal'] != null ? state.reportSearch['tx-journal'] : q;
      const built = buildInteractiveReportMarkup({
        scopeKey: 'tx-journal',
        baseKey: 'tx-journal',
        dataset: ds,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
        leadingActionHeader: 'Edit',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-open-journal="' + esc(row._rawJournal.id) + '" tabindex="0"',
        renderLeadingCell: (row) =>
          '<td style="text-align:center;white-space:nowrap;">' +
          '  <button type="button" class="row-edit-btn" title="Edit Journal Voucher">' + EDIT_ICON_SVG + '</button>' +
          '  <button type="button" class="row-edit-btn" data-quick-print-journal="' + esc(row._rawJournal.id) + '" title="Print Journal Voucher" style="color:var(--accent);">⎙</button>' +
          '</td>',
        extraButtonsHtml: '<button type="button" id="tx-journal-create-btn" class="btn-primary" style="width:auto;height:32px;padding:0 14px;font-size:11px;">+ Create</button>',
      });
      state.tablePage = built.meta.safePage;

      const headingTitle = built.activePrivObj ? built.activePrivObj.name : ds.title;
      const headingSub = built.activePrivObj && built.activePrivObj.description
        ? built.activePrivObj.description
        : ds.subtitle;

      html +=
        '<section class="card" id="active-tx-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">' + esc(headingTitle) + (built.activePrivObj ? ' <span style="font-size:11px;font-weight:600;color:var(--accent);">· Private Report</span>' : '') + '</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(headingSub) + '</p>' +
        '    </div>' +
        '    <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '  </div>' +
        '  <div class="petty-date-bar">' +
        '    <div><label class="field-label" for="journal-from-date">From</label><input id="journal-from-date" type="date" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(state.journalFromDate) + '" /></div>' +
        '    <div><label class="field-label" for="journal-to-date">To</label><input id="journal-to-date" type="date" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(state.journalToDate) + '" /></div>' +
        '    <div><button type="button" id="journal-reset-dates" class="btn-outline" style="height:36px;padding:0 12px;font-size:11px;white-space:nowrap;">Full Year 2026</button></div>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 430px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'hr-employees') {
      const ds = getReportDataset('hr-employees');
      const rptSearch = state.reportSearch['hr-employees'] != null ? state.reportSearch['hr-employees'] : q;
      const built = buildInteractiveReportMarkup({
        scopeKey: 'hr-employees',
        baseKey: 'hr-employees',
        dataset: ds,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
        leadingActionHeader: 'Edit',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-open-employee="' + esc(row._rawEmployee.id) + '" tabindex="0"',
        renderLeadingCell: (row) =>
          '<td style="text-align:center;white-space:nowrap;">' +
          '  <button type="button" class="row-edit-btn" title="Open Employee Profile">' + EDIT_ICON_SVG + '</button>' +
          '  <button type="button" class="row-edit-btn" data-jump-emp-att="' + esc(row._rawEmployee.empCode) + '" title="View Monthly Attendance (' + esc(state.hrPayrollMonth) + ')" style="color:var(--accent);font-size:12px;">◷</button>' +
          '</td>',
        extraButtonsHtml:
          '<button type="button" id="hr-emp-create-btn" class="btn-primary" style="width:auto;height:32px;padding:0 14px;font-size:11px;">+ Add Employee</button>' +
          '<button type="button" id="hr-emp-summary-jump" class="rpt-tool-btn">Attendance Summary (' + esc(state.hrPayrollMonth) + ')</button>',
      });
      state.tablePage = built.meta.safePage;

      const headingTitle = built.activePrivObj ? built.activePrivObj.name : ds.title;
      const headingSub = built.activePrivObj && built.activePrivObj.description
        ? built.activePrivObj.description
        : ds.subtitle;

      html +=
        '<section class="card" id="active-hr-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">' + esc(headingTitle) + (built.activePrivObj ? ' <span style="font-size:11px;font-weight:600;color:var(--accent);">· Private Report</span>' : '') + '</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(headingSub) + '</p>' +
        '    </div>' +
        '    <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 380px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'hr-att-summary') {
      const payrollMonths = getAvailablePayrollMonths();
      const activeMonth = state.hrPayrollMonth || 'DEC/2026';
      const ds = getReportDataset('hr-att-summary', { payrollMonth: activeMonth, department: state.hrSummaryDept });
      const rptSearch = state.reportSearch['hr-att-summary'] != null ? state.reportSearch['hr-att-summary'] : q;
      const built = buildInteractiveReportMarkup({
        scopeKey: 'hr-att-summary',
        baseKey: 'hr-att-summary',
        dataset: ds,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
        leadingActionHeader: 'Profile',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-summary-emp-details="' + esc(row._rawEmployee.empCode) + '" tabindex="0"',
        renderLeadingCell: (row) =>
          '<td style="text-align:center;white-space:nowrap;">' +
          '  <button type="button" class="row-edit-btn" data-open-employee-btn="' + esc(row._rawEmployee.id) + '" title="Open Employee Profile">' + EDIT_ICON_SVG + '</button>' +
          '  <button type="button" class="row-edit-btn" title="Open Attendance Details (' + esc(activeMonth) + ')" style="color:var(--accent);font-size:12px;">↗</button>' +
          '</td>',
        extraButtonsHtml:
          '<button type="button" id="hr-att-create-btn" class="btn-primary" style="width:auto;height:32px;padding:0 14px;font-size:11px;">+ Mark Attendance</button>' +
          '<button type="button" id="hr-summary-print-btn" class="rpt-tool-btn">⎙ Print Summary</button>',
      });
      state.tablePage = built.meta.safePage;

      const summaryList = computeEmployeeAttendanceSummary(activeMonth, state.hrSummaryDept);
      const totPresent = summaryList.reduce((a, b) => a + b.present, 0);
      const totLateHalf = summaryList.reduce((a, b) => a + b.late + b.halfDay, 0);
      const totAbsLeave = summaryList.reduce((a, b) => a + b.absent + b.leave, 0);
      const totOt = summaryList.reduce((a, b) => a + b.otHrs, 0);
      const activeStaffCount = summaryList.length;
      const withLogs = summaryList.filter((s) => s.workingDays > 0);
      const avgPct = withLogs.length > 0
        ? (withLogs.reduce((a, b) => a + b.attPct, 0) / withLogs.length).toFixed(1)
        : '0.0';

      const headingTitle = built.activePrivObj ? built.activePrivObj.name : ds.title;
      const headingSub = built.activePrivObj && built.activePrivObj.description
        ? built.activePrivObj.description
        : ds.subtitle;

      html +=
        '<section class="card" id="active-hr-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">' + esc(headingTitle) + (built.activePrivObj ? ' <span style="font-size:11px;font-weight:600;color:var(--accent);">· Private Report</span>' : '') + '</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(headingSub) + '</p>' +
        '    </div>' +
        '    <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '  </div>' +
        '  <div class="hr-payroll-bar">' +
        '    <div>' +
        '      <label class="field-label" for="hr-payroll-month-select">Payroll Month</label>' +
        '      <div class="hr-month-nav">' +
        '        <button type="button" id="hr-month-prev" class="hr-month-step" title="Previous Payroll Month">‹</button>' +
        '        <select id="hr-payroll-month-select" class="form-input font-mono tabular-nums" style="height:36px;min-width:130px;font-size:12px;font-weight:700;">' +
        payrollMonths.map((pm) => '<option value="' + esc(pm) + '"' + (activeMonth === pm ? ' selected' : '') + '>' + esc(pm) + '</option>').join('') +
        '        </select>' +
        '        <button type="button" id="hr-month-next" class="hr-month-step" title="Next Payroll Month">›</button>' +
        '      </div>' +
        '    </div>' +
        '    <div>' +
        '      <label class="field-label" for="hr-summary-dept-select">Department</label>' +
        '      <select id="hr-summary-dept-select" class="form-input" style="height:36px;min-width:190px;font-size:12px;">' +
        '        <option value="ALL"' + (state.hrSummaryDept === 'ALL' ? ' selected' : '') + '>All Departments</option>' +
        (D.STAFF_DEPARTMENTS || []).map((dept) => '<option value="' + esc(dept) + '"' + (state.hrSummaryDept === dept ? ' selected' : '') + '>' + esc(dept) + '</option>').join('') +
        '      </select>' +
        '    </div>' +
        '    <div style="margin-left:auto;display:flex;align-items:center;gap:8px;">' +
        '      <button type="button" id="hr-jump-all-details" class="btn-outline" style="height:36px;padding:0 12px;font-size:11px;white-space:nowrap;">View All Logs (' + esc(activeMonth) + ')</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="hr-kpi-strip">' +
        '    <div class="hr-kpi-cell"><div class="hr-kpi-label">Staff Tracked</div><div class="hr-kpi-val">' + activeStaffCount + '</div><div class="hr-kpi-sub font-mono">' + esc(activeMonth) + '</div></div>' +
        '    <div class="hr-kpi-cell"><div class="hr-kpi-label">Avg Attendance</div><div class="hr-kpi-val" style="color:var(--accent);">' + avgPct + '%</div><div class="hr-kpi-sub">Earned shift ratio</div></div>' +
        '    <div class="hr-kpi-cell"><div class="hr-kpi-label">On-Time Present</div><div class="hr-kpi-val">' + totPresent + '</div><div class="hr-kpi-sub">Full-shift punches</div></div>' +
        '    <div class="hr-kpi-cell"><div class="hr-kpi-label">Late / Half Day</div><div class="hr-kpi-val" style="color:var(--amber);">' + totLateHalf + '</div><div class="hr-kpi-sub">Requires review</div></div>' +
        '    <div class="hr-kpi-cell"><div class="hr-kpi-label">Absent / Leave</div><div class="hr-kpi-val" style="color:var(--danger);">' + totAbsLeave + '</div><div class="hr-kpi-sub">Unworked shifts</div></div>' +
        '    <div class="hr-kpi-cell"><div class="hr-kpi-label">Overtime Hours</div><div class="hr-kpi-val">' + totOt.toFixed(1) + 'h</div><div class="hr-kpi-sub">Approved extra hrs</div></div>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 490px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'hr-att-details') {
      const payrollMonths = getAvailablePayrollMonths();
      const activeMonth = state.hrPayrollMonth || 'DEC/2026';
      const ds = getReportDataset('hr-att-details', { payrollMonth: activeMonth, empCode: state.hrDetailsEmpCode });
      const rptSearch = state.reportSearch['hr-att-details'] != null ? state.reportSearch['hr-att-details'] : q;
      const built = buildInteractiveReportMarkup({
        scopeKey: 'hr-att-details',
        baseKey: 'hr-att-details',
        dataset: ds,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
        leadingActionHeader: 'Edit',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-open-att-log="' + esc(row._rawAttendance.id) + '" tabindex="0"',
        renderLeadingCell: (row) =>
          '<td style="text-align:center;white-space:nowrap;">' +
          '  <button type="button" class="row-edit-btn" title="Edit Attendance Entry">' + EDIT_ICON_SVG + '</button>' +
          '</td>',
        extraButtonsHtml:
          '<button type="button" id="hr-att-create-btn" class="btn-primary" style="width:auto;height:32px;padding:0 14px;font-size:11px;">+ Mark Attendance</button>' +
          '<button type="button" id="hr-details-print-btn" class="rpt-tool-btn">⎙ Print Timesheet</button>',
      });
      state.tablePage = built.meta.safePage;

      const selectedEmp = (state.employees || []).find((e) => e.empCode === state.hrDetailsEmpCode);
      const headingTitle = built.activePrivObj ? built.activePrivObj.name : ds.title;
      const headingSub = built.activePrivObj && built.activePrivObj.description
        ? built.activePrivObj.description
        : (selectedEmp ? ('Showing daily logs for ' + selectedEmp.empCode + ' — ' + selectedEmp.name + ' (' + activeMonth + ')') : ds.subtitle);

      html +=
        '<section class="card" id="active-hr-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">' + esc(headingTitle) + (built.activePrivObj ? ' <span style="font-size:11px;font-weight:600;color:var(--accent);">· Private Report</span>' : '') + '</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(headingSub) + '</p>' +
        '    </div>' +
        '    <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '  </div>' +
        '  <div class="hr-payroll-bar">' +
        '    <div>' +
        '      <label class="field-label" for="hr-payroll-month-select">Payroll Month</label>' +
        '      <div class="hr-month-nav">' +
        '        <button type="button" id="hr-month-prev" class="hr-month-step" title="Previous Payroll Month">‹</button>' +
        '        <select id="hr-payroll-month-select" class="form-input font-mono tabular-nums" style="height:36px;min-width:130px;font-size:12px;font-weight:700;">' +
        payrollMonths.map((pm) => '<option value="' + esc(pm) + '"' + (activeMonth === pm ? ' selected' : '') + '>' + esc(pm) + '</option>').join('') +
        '          <option value="ALL"' + (activeMonth === 'ALL' ? ' selected' : '') + '>All Months</option>' +
        '        </select>' +
        '        <button type="button" id="hr-month-next" class="hr-month-step" title="Next Payroll Month">›</button>' +
        '      </div>' +
        '    </div>' +
        '    <div>' +
        '      <label class="field-label" for="hr-details-emp-select">Employee</label>' +
        '      <select id="hr-details-emp-select" class="form-input" style="height:36px;min-width:220px;font-size:12px;">' +
        '        <option value="ALL"' + (state.hrDetailsEmpCode === 'ALL' ? ' selected' : '') + '>All Employees (' + (state.employees || []).length + ')</option>' +
        (state.employees || []).map((emp) => '<option value="' + esc(emp.empCode) + '"' + (state.hrDetailsEmpCode === emp.empCode ? ' selected' : '') + '>' + esc(emp.empCode + ' — ' + emp.name) + '</option>').join('') +
        '      </select>' +
        '    </div>' +
        '    <div style="margin-left:auto;display:flex;align-items:center;gap:8px;">' +
        (selectedEmp ? '<button type="button" id="hr-details-open-profile" class="btn-outline" style="height:36px;padding:0 12px;font-size:11px;white-space:nowrap;">Open ' + esc(selectedEmp.name) + ' Profile</button>' : '') +
        '      <button type="button" id="hr-details-back-summary" class="btn-outline" style="height:36px;padding:0 12px;font-size:11px;white-space:nowrap;">Monthly Summary</button>' +
        '    </div>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 430px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'crm-enquiries') {
      const enqStats = computeEnquiryStats();
      const tabCounts = {
        ALL: enqStats.total,
        NEW: enqStats.newCount,
        'FOLLOW-UP': enqStats.followUpOnlyCount,
        'TRIAL BOOKED': enqStats.trialCount,
        CONVERTED: enqStats.convertedCount,
        LOST: enqStats.lostCount,
      };
      const enqTabs = [
        { k: 'ALL', lbl: 'All' },
        { k: 'NEW', lbl: 'New' },
        { k: 'FOLLOW-UP', lbl: 'Follow-Up' },
        { k: 'TRIAL BOOKED', lbl: 'Trial Booked' },
        { k: 'CONVERTED', lbl: 'Converted' },
        { k: 'LOST', lbl: 'Lost' },
      ];
      const ds = getReportDataset('crm-enquiries', { statusTab: state.enqTab });
      const rptSearch = state.reportSearch['crm-enquiries'] != null ? state.reportSearch['crm-enquiries'] : q;
      const built = buildInteractiveReportMarkup({
        scopeKey: 'crm-enquiries',
        baseKey: 'crm-enquiries',
        dataset: ds,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
        leadingActionHeader: 'Edit',
        extraButtonsHtml:
          '<button type="button" id="crm-enq-bulk-msg-btn" class="rpt-tool-btn">Bulk WhatsApp</button>' +
          '<button type="button" id="crm-enq-create-btn" class="rpt-tool-btn dark-primary">+ Create Enquiry</button>',
        renderLeadingCell: (row) => {
          const id = row._rawEnquiry ? row._rawEnquiry.id : '';
          const mobile = row._rawEnquiry ? row._rawEnquiry.mobile : '';
          const name = row._rawEnquiry ? row._rawEnquiry.name : '';
          const pkg = row._rawEnquiry ? row._rawEnquiry.interestedPackage : '';
          const waUrl = buildWaUrl(mobile, 'Hi ' + name + ', following up on your ' + (pkg || 'membership') + ' enquiry at Eagle Fitness.');
          return (
            '<td style="text-align:center;">' +
            '  <div style="display:inline-flex;align-items:center;gap:4px;">' +
            '    <button type="button" class="edit-pencil-btn" data-open-enq="' + esc(id) + '" title="Edit / Convert Enquiry">' + EDIT_ICON_SVG + '</button>' +
            '    <a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="wa-quick-link" data-stop-prop="1" title="Chat on WhatsApp" style="padding:0 6px;font-size:10px;">WA</a>' +
            '  </div>' +
            '</td>'
          );
        },
        getRowAttrs: (row) => (row._rawEnquiry ? ' data-open-enq="' + esc(row._rawEnquiry.id) + '" style="cursor:pointer;"' : ''),
      });
      state.tablePage = built.meta.safePage;
      const headingTitle = built.activePrivObj ? built.activePrivObj.name : ds.title;
      const headingSub =
        built.activePrivObj && built.activePrivObj.description
          ? built.activePrivObj.description
          : enqStats.openCount + ' active leads · ' + enqStats.conversionRate + '% conversion rate · Click any enquiry row to follow up or convert';

      html +=
        '<section class="card" id="active-crm-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">' + esc(headingTitle) + (built.activePrivObj ? ' <span style="font-size:11px;font-weight:600;color:var(--accent);">· Private Report</span>' : '') + '</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(headingSub) + '</p>' +
        '    </div>' +
        '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">' +
        '      <div class="seg-group">' +
        enqTabs
          .map(
            (tb) =>
              '<button type="button" class="seg-btn' +
              (state.enqTab === tb.k ? ' active' : '') +
              '" data-crm-enq-tab="' +
              esc(tb.k) +
              '">' +
              esc(tb.lbl) +
              ' (' +
              (tabCounts[tb.k] || 0) +
              ')</button>'
          )
          .join('') +
        '      </div>' +
        '      <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '    </div>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 380px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'crm-messaging') {
      const segDefs = [
        { key: 'EXPIRING', label: 'Expiring Memberships' },
        { key: 'ENQUIRIES', label: 'Open Enquiries / Leads' },
        { key: 'BALANCE_DUE', label: 'Balance Due Customers' },
        { key: 'ALL_ACTIVE', label: 'All Active Customers' },
        { key: 'INACTIVE', label: 'Inactive / Win-Back Customers' },
        { key: 'PT_CLIENTS', label: 'Personal Training Clients' },
        { key: 'STAFF', label: 'Staff & Trainers' },
      ];
      const allRecipients = getMessageSegmentRecipients(state.msgSegment);
      if (!Array.isArray(state.msgSelectedIds)) {
        state.msgSelectedIds = allRecipients.map((r) => r.id);
      }
      const selectedSet = new Set(state.msgSelectedIds);
      const mq = (state.msgSearch || '').trim().toLowerCase();
      const visibleRecipients = !mq
        ? allRecipients
        : allRecipients.filter(
            (r) =>
              r.name.toLowerCase().includes(mq) ||
              r.mobile.toLowerCase().includes(mq) ||
              (r.code || '').toLowerCase().includes(mq) ||
              (r.packageName || '').toLowerCase().includes(mq)
          );
      const selectedRecipients = allRecipients.filter((r) => selectedSet.has(r.id));
      const previewRecipient =
        selectedRecipients[0] ||
        allRecipients[0] || {
          name: 'Member',
          code: 'EG-09467',
          branch: branch.branch || 'Wukair',
          packageName: '2 MONTH SPECIAL OFFER',
          balance: '0.00',
          expiry: '31-DEC-2026',
          mobile: '55128840',
        };
      const resolvedPreview = resolveMessageTokens(state.msgBody || '', previewRecipient);
      const msgLen = (state.msgBody || '').length;
      const firstWaUrl = buildWaUrl(previewRecipient.mobile, resolvedPreview);
      const activeTenant = getActiveTenantConfig(branch.company);
      const activeWaCfg = (activeTenant && activeTenant.whatsapp) || { enabled: true, businessNumber: '+974 5512 8840', displayName: branch.company };

      const campDs = getReportDataset('crm-campaigns');
      const rptSearch = state.reportSearch['crm-campaigns'] != null ? state.reportSearch['crm-campaigns'] : q;
      const campBuilt = buildInteractiveReportMarkup({
        scopeKey: 'crm-campaigns',
        baseKey: 'crm-campaigns',
        dataset: campDs,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
      });
      state.tablePage = campBuilt.meta.safePage;

      html +=
        '<section class="card" style="overflow:hidden;">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">Bulk WhatsApp Engagement</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">Target expiring members, balance dues, inactive win-backs, or open enquiries with personalized WhatsApp templates</p>' +
        '    </div>' +
        '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
        '      <button type="button" class="btn-outline" style="height:32px;padding:0 12px;font-size:11.5px;" data-nav-jump="crm-enquiries">Enquiry List</button>' +
        '      <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="msg-workspace-grid">' +
        '    <div class="msg-col-left">' +
        '      <div>' +
        '        <label class="field-label" for="msg-segment-select">Audience Segment</label>' +
        '        <select id="msg-segment-select" class="form-input" style="height:38px;font-size:12px;font-weight:600;">' +
        segDefs
          .map(
            (sg) =>
              '<option value="' +
              esc(sg.key) +
              '"' +
              (state.msgSegment === sg.key ? ' selected' : '') +
              '>' +
              esc(sg.label) +
              ' (' +
              getMessageSegmentRecipients(sg.key).length +
              ')</option>'
          )
          .join('') +
        '        </select>' +
        '      </div>' +
        '      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
        '        <input type="search" id="msg-recipient-search" class="search-input" style="flex:1;min-width:170px;padding-left:12px;height:34px;font-size:12px;" value="' + esc(state.msgSearch || '') + '" placeholder="Search recipient name, code or mobile..." />' +
        '        <div style="display:flex;align-items:center;gap:6px;">' +
        '          <button type="button" id="msg-select-all-btn" class="btn-outline" style="height:32px;padding:0 10px;font-size:11px;">Select All</button>' +
        '          <button type="button" id="msg-clear-all-btn" class="btn-outline" style="height:32px;padding:0 10px;font-size:11px;">Clear</button>' +
        '        </div>' +
        '      </div>' +
        '      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--text-muted);">' +
        '        <span>Showing ' + visibleRecipients.length + ' of ' + allRecipients.length + ' contacts</span>' +
        '        <span class="font-mono tabular-nums" style="font-weight:700;color:var(--accent);">' + selectedRecipients.length + ' selected</span>' +
        '      </div>' +
        '      <div class="msg-recipient-list">' +
        (visibleRecipients.length === 0
          ? '<div style="padding:24px;text-align:center;font-size:12px;color:var(--text-muted);">No contacts match this audience or search filter.</div>'
          : visibleRecipients
              .map((rec) => {
                const isChk = selectedSet.has(rec.id);
                const recMsg = resolveMessageTokens(state.msgBody || '', rec);
                const waHref = buildWaUrl(rec.mobile, recMsg);
                return (
                  '<label class="msg-recipient-row">' +
                  '  <span style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">' +
                  '    <input type="checkbox" class="msg-rec-chk" data-rec-id="' + esc(rec.id) + '"' + (isChk ? ' checked' : '') + ' />' +
                  '    <span style="min-width:0;">' +
                  '      <span style="display:block;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(rec.name) + '</span>' +
                  '      <span class="font-mono tabular-nums" style="display:block;font-size:11px;color:var(--text-muted);">' + esc(rec.code) + ' · ' + esc(rec.mobile) + (rec.detail ? ' · ' + esc(rec.detail) : '') + '</span>' +
                  '    </span>' +
                  '  </span>' +
                  '  <a href="' + esc(waHref) + '" target="_blank" rel="noopener noreferrer" class="wa-quick-link" data-stop-prop="1" title="Send single WhatsApp message">WhatsApp</a>' +
                  '</label>'
                );
              })
              .join('')) +
        '      </div>' +
        '    </div>' +
        '    <div class="msg-col-right">' +
        '      <div class="tenant-sender-banner">' +
        '        <div>' +
        '          <div style="font-size:11px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.04em;">Active Company WhatsApp Line · ' + esc((activeTenant && activeTenant.companyName) || branch.company) + '</div>' +
        '          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px;">' +
        '            <span class="font-mono tabular-nums" style="font-size:13px;font-weight:700;color:var(--text-primary);">' + esc(activeWaCfg.businessNumber || '+974 5512 8840') + '</span>' +
        '            <span class="status-badge ' + (activeWaCfg.enabled !== false ? 'active' : 'inactive') + '">' + (activeWaCfg.enabled !== false ? 'WHATSAPP READY' : 'DISABLED') + '</span>' +
        '          </div>' +
        '        </div>' +
        '        <button type="button" id="msg-open-tenant-admin" class="btn-outline" style="height:30px;padding:0 10px;font-size:11px;">Configure in System Configuration →</button>' +
        '      </div>' +
        '      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
        '        <div style="flex:1;min-width:220px;">' +
        '          <label class="field-label" for="msg-template-select">WhatsApp Template</label>' +
        '          <select id="msg-template-select" class="form-input" style="height:36px;font-size:12px;">' +
        (D.MESSAGE_TEMPLATES || [])
          .map(
            (tpl) =>
              '<option value="' +
              esc(tpl.id) +
              '"' +
              (state.msgTemplateId === tpl.id ? ' selected' : '') +
              '>' +
              esc(tpl.name) +
              '</option>'
          )
          .join('') +
        '            <option value="custom"' + (state.msgTemplateId === 'custom' ? ' selected' : '') + '>Custom WhatsApp Message</option>' +
        '          </select>' +
        '        </div>' +
        '      </div>' +
        '      <div>' +
        '        <label class="field-label" for="msg-campaign-title">Campaign Title</label>' +
        '        <input id="msg-campaign-title" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(state.msgTitle || '') + '" placeholder="e.g., December Expiring Members Notice" />' +
        '      </div>' +
        '      <div>' +
        '        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">' +
        '          <label class="field-label" for="msg-body-input" style="margin:0;">WhatsApp Message Content</label>' +
        '          <div style="display:flex;flex-wrap:wrap;gap:4px;">' +
        ['{name}', '{code}', '{branch}', '{package}', '{balance}', '{expiry}']
          .map((tok) => '<button type="button" class="msg-token-btn" data-insert-token="' + esc(tok) + '">' + esc(tok) + '</button>')
          .join('') +
        '          </div>' +
        '        </div>' +
        '        <textarea id="msg-body-input" class="form-input" rows="4" style="height:auto;padding:10px 12px;font-size:12px;line-height:1.5;resize:vertical;">' + esc(state.msgBody || '') + '</textarea>' +
        '        <div class="font-mono tabular-nums" style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:4px;">' +
        '          <span id="msg-char-counter">' + msgLen + ' chars · WhatsApp message</span>' +
        '          <span>Tokens auto-fill per contact</span>' +
        '        </div>' +
        '      </div>' +
        '      <div>' +
        '        <div class="field-label" style="margin-bottom:4px;">Personalized WhatsApp Preview (' + esc(previewRecipient.name) + ')</div>' +
        '        <div id="msg-live-preview" class="msg-preview-box">' + esc(resolvedPreview) + '</div>' +
        '      </div>' +
        '      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:4px;">' +
        '        <a href="' + esc(firstWaUrl) + '" target="_blank" rel="noopener noreferrer" id="msg-launch-wa-first" class="wa-quick-link" style="height:36px;padding:0 14px;font-size:12px;">Open First Contact in WhatsApp ↗</a>' +
        '        <button type="button" id="msg-send-campaign-btn" class="btn-primary" style="width:auto;height:38px;padding:0 18px;font-size:12px;">Send Bulk WhatsApp (' + selectedRecipients.length + ')</button>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</section>' +
        '<section class="card" id="active-campaign-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">Sent WhatsApp Campaign Log</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">History of bulk WhatsApp broadcasts across customer segments and leads</p>' +
        '    </div>' +
        '  </div>' +
        campBuilt.toolbarHtml +
        campBuilt.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:380px;overflow:auto;">' +
        campBuilt.tableHtml +
        '  </div>' +
        renderPaginationBar(campBuilt.meta, campBuilt.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav.startsWith('rep-') || state.activeNav.startsWith('tx-') || state.activeNav.startsWith('hr-') || state.activeNav.startsWith('crm-')) {
      const isCustom = state.activeNav === 'rep-custom' && state.reportCustomView;
      const baseKey = isCustom ? state.reportCustomView.baseKey : state.activeNav;
      const ds = getReportDataset(baseKey);
      const rptSearch = state.reportSearch[state.activeNav] != null ? state.reportSearch[state.activeNav] : state.searchQuery;
      const built = buildInteractiveReportMarkup({
        scopeKey: state.activeNav,
        baseKey: baseKey,
        dataset: ds,
        searchValue: rptSearch,
        page: state.tablePage,
        pageSize: state.tablePageSize,
      });
      state.tablePage = built.meta.safePage;

      const headingTitle = isCustom ? state.reportCustomView.title : (built.activePrivObj ? built.activePrivObj.name : ds.title);
      const headingSub = isCustom
        ? (state.reportCustomView.description || ds.subtitle)
        : (built.activePrivObj && built.activePrivObj.description ? built.activePrivObj.description : ds.subtitle);

      html +=
        '<section class="card" id="active-report-card">' +
        '  <div style="padding:14px 18px;border-bottom:1px solid var(--border-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div>' +
        '      <h2 class="section-title">' + esc(headingTitle) + (built.activePrivObj ? ' <span style="font-size:11px;font-weight:600;color:var(--accent);">· Private Report</span>' : '') + '</h2>' +
        '      <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(headingSub) + '</p>' +
        '    </div>' +
        '    <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '  </div>' +
        built.toolbarHtml +
        built.rulesStripHtml +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 380px);overflow:auto;">' +
        built.tableHtml +
        '  </div>' +
        renderPaginationBar(built.meta, built.cfg.pageSize || state.tablePageSize, 'section') +
        '</section>';
    } else {
      const sec = D.SECTION_DATA[state.activeNav];
      const rows = sec.rows.filter((r) => (!q ? true : r.some((c) => c.toLowerCase().includes(q))));
      const meta = paginateRows(rows, state.tablePage, state.tablePageSize);
      state.tablePage = meta.safePage;

      html +=
        '<section class="card">' +
        '  <div style="padding:16px 20px;border-bottom:1px solid var(--border-soft);display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
        '    <div><h2 class="section-title">' + esc(sec.title) + '</h2><p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(sec.subtitle) + '</p></div>' +
        '    <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '  </div>' +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 340px);overflow:auto;">' +
        '    <table class="data-table' + (state.compactTables ? ' compact' : '') + '">' +
        '      <thead><tr>' +
        sec.columns
          .map((c, idx) => {
            const alignRight = isNumericColumn(c) || idx === sec.columns.length - 1;
            return '<th style="' + (alignRight ? 'text-align:right;' : 'text-align:left;') + '">' + esc(c) + '</th>';
          })
          .join('') +
        '</tr></thead>' +
        '      <tbody>' +
        (meta.pageRows.length === 0
          ? '<tr><td colspan="' + sec.columns.length + '" style="text-align:center;padding:28px;color:var(--text-muted);">No matching records found.</td></tr>'
          : meta.pageRows
              .map(
                (r) =>
                  '<tr>' +
                  r
                    .map((cell, idx) => {
                      const colName = sec.columns[idx] || '';
                      const alignRight = isNumericColumn(colName) || idx === r.length - 1;
                      const style =
                        idx === 0
                          ? 'font-family:var(--font-mono);font-weight:600;color:var(--accent);text-align:left;'
                          : alignRight
                          ? 'font-family:var(--font-mono);font-weight:600;text-align:right;'
                          : 'text-align:left;';
                      return '<td class="tabular-nums" style="' + style + '">' + esc(cell) + '</td>';
                    })
                    .join('') +
                  '</tr>'
              )
              .join('')) +
        '      </tbody>' +
        '    </table>' +
        '  </div>' +
        renderPaginationBar(meta, state.tablePageSize, 'section') +
        '</section>';
    }

    els.mainViewport.innerHTML = html;
    bindViewportEvents();
  }

  function bindViewportEvents() {
    const qaBtn = document.getElementById('quick-actions-btn');
    const qaMenu = document.getElementById('quick-actions-menu');
    if (qaBtn && qaMenu) {
      qaBtn.onclick = function (e) {
        e.stopPropagation();
        qaMenu.classList.toggle('hidden');
      };
      qaMenu.querySelectorAll('[data-quick]').forEach((b) => {
        b.onclick = function () {
          qaMenu.classList.add('hidden');
          const act = b.getAttribute('data-quick');
          if (act === 'theme') {
            state.activeNav = 'admin-profile';
            state.adminOpen = true;
            renderAll();
          } else if (act === 'enquiries') {
            state.activeNav = 'crm-enquiries';
            state.crmOpen = true;
            renderAll();
          } else if (act === 'messaging') {
            state.activeNav = 'crm-messaging';
            state.crmOpen = true;
            renderAll();
          } else if (act === 'customer') {
            openCustomerProfile(null);
          } else {
            openActionModal(act);
          }
        };
      });
    }

    const expBtn = document.getElementById('export-csv-btn');
    if (expBtn) expBtn.onclick = exportSummaryCsv;

    const opsDate = document.getElementById('ops-date-select');
    if (opsDate) opsDate.onchange = () => { state.dateRange = opsDate.value; renderAll(); };
    const opsBranch = document.getElementById('ops-branch-select');
    if (opsBranch) opsBranch.onchange = () => { state.branchId = opsBranch.value; syncTopbarUser(); renderAll(); };
    const opsCust = document.getElementById('ops-customer-select');
    if (opsCust) opsCust.onchange = () => { state.customerFilter = opsCust.value; };

    els.mainViewport.querySelectorAll('[data-drill]').forEach((btn) => {
      btn.onclick = function () {
        const parts = (btn.getAttribute('data-drill') || '').split(':');
        if (parts[0] === 'customers') openDrilldown({ type: 'customers', filter: parts[1] || 'ALL' });
        if (parts[0] === 'invoice') openDrilldown({ type: 'invoice', filter: parts[1] || 'ALL' });
        if (parts[0] === 'pnl') openDrilldown({ type: 'pnl', mode: parts[1] || 'DETAILED', focus: parts[2] || 'ALL' });
      };
    });

    els.mainViewport.querySelectorAll('[data-action]').forEach((btn) => {
      btn.onclick = () => {
        const act = btn.getAttribute('data-action');
        if (act === 'customer') {
          openCustomerProfile(null);
        } else {
          openActionModal(act);
        }
      };
    });

    els.mainViewport.querySelectorAll('[data-nav-jump]').forEach((btn) => {
      btn.onclick = function () {
        state.activeNav = btn.getAttribute('data-nav-jump');
        if (state.activeNav.startsWith('hr-')) state.hrOpen = true;
        if (state.activeNav.startsWith('crm-')) state.crmOpen = true;
        if (state.activeNav.startsWith('admin-')) state.adminOpen = true;
        state.tablePage = 1;
        state.masterSearch = '';
        renderAll();
      };
    });

    const mSearch = document.getElementById('master-search-input');
    if (mSearch instanceof HTMLInputElement) {
      mSearch.oninput = function () {
        const pos = mSearch.selectionStart;
        state.masterSearch = mSearch.value;
        state.tablePage = 1;
        renderMainViewport();
        const nextSearch = document.getElementById('master-search-input');
        if (nextSearch instanceof HTMLInputElement) {
          nextSearch.focus();
          if (typeof pos === 'number') nextSearch.setSelectionRange(pos, pos);
        }
      };
    }

    const mCreateBtn = document.getElementById('master-create-btn');
    if (mCreateBtn) {
      mCreateBtn.onclick = function () {
        openMasterModal(mCreateBtn.getAttribute('data-master-create'), null);
      };
    }

    els.mainViewport.querySelectorAll('[data-master-edit-id]').forEach((el) => {
      el.onclick = function () {
        openMasterModal(el.getAttribute('data-master-edit-type'), el.getAttribute('data-master-edit-id'));
      };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openMasterModal(el.getAttribute('data-master-edit-type'), el.getAttribute('data-master-edit-id'));
        }
      };
    });

    const txSearch = document.getElementById('tx-cust-search-input');
    if (txSearch instanceof HTMLInputElement) {
      txSearch.oninput = function () {
        const pos = txSearch.selectionStart;
        state.customerSearch = txSearch.value;
        state.tablePage = 1;
        renderMainViewport();
        const nextSearch = document.getElementById('tx-cust-search-input');
        if (nextSearch instanceof HTMLInputElement) {
          nextSearch.focus();
          if (typeof pos === 'number') nextSearch.setSelectionRange(pos, pos);
        }
      };
    }

    els.mainViewport.querySelectorAll('[data-tx-cust-tab]').forEach((b) => {
      b.onclick = function () {
        state.customerTab = b.getAttribute('data-tx-cust-tab') || 'ALL';
        state.tablePage = 1;
        renderMainViewport();
      };
    });

    const txCreateBtn = document.getElementById('tx-cust-create-btn');
    if (txCreateBtn) txCreateBtn.onclick = () => openCustomerProfile(null);

    const txExportBtn = document.getElementById('tx-cust-export-btn');
    if (txExportBtn) {
      txExportBtn.onclick = () => exportCustomersCsv(filterCustomers(state.customerTab, state.customerSearch || state.searchQuery), 'fitmate-customers.csv');
    }

    els.mainViewport.querySelectorAll('[data-open-customer]').forEach((el) => {
      el.onclick = function () {
        openCustomerProfile(el.getAttribute('data-open-customer'));
      };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCustomerProfile(el.getAttribute('data-open-customer'));
        }
      };
    });

    const txReceiptCreateBtn = document.getElementById('tx-receipt-create-btn');
    if (txReceiptCreateBtn) {
      txReceiptCreateBtn.onclick = () => openInvoiceReceiptModal(null, null);
    }

    els.mainViewport.querySelectorAll('[data-quick-print-inv]').forEach((btn) => {
      btn.onclick = function (e) {
        e.stopPropagation();
        const inv = (state.invoices || []).find((i) => i.id === btn.getAttribute('data-quick-print-inv'));
        if (inv) openReceiptPrintModal(inv);
      };
    });

    els.mainViewport.querySelectorAll('[data-open-invoice]').forEach((el) => {
      el.onclick = function () {
        openInvoiceReceiptModal(el.getAttribute('data-open-invoice'), null);
      };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openInvoiceReceiptModal(el.getAttribute('data-open-invoice'), null);
        }
      };
    });

    const txPettyCreateBtn = document.getElementById('tx-petty-create-btn');
    if (txPettyCreateBtn) {
      txPettyCreateBtn.onclick = () => openPettyCashModal(null);
    }

    const pettyFrom = document.getElementById('petty-from-date');
    if (pettyFrom instanceof HTMLInputElement) {
      pettyFrom.onchange = function () {
        state.pettyFromDate = pettyFrom.value || '';
        state.tablePage = 1;
        renderMainViewport();
      };
    }
    const pettyTo = document.getElementById('petty-to-date');
    if (pettyTo instanceof HTMLInputElement) {
      pettyTo.onchange = function () {
        state.pettyToDate = pettyTo.value || '';
        state.tablePage = 1;
        renderMainViewport();
      };
    }
    const pettyResetDates = document.getElementById('petty-reset-dates');
    if (pettyResetDates) {
      pettyResetDates.onclick = function () {
        state.pettyFromDate = '2026-01-01';
        state.pettyToDate = '2026-12-31';
        state.tablePage = 1;
        renderMainViewport();
      };
    }

    els.mainViewport.querySelectorAll('[data-quick-print-petty]').forEach((btn) => {
      btn.onclick = function (e) {
        e.stopPropagation();
        const pc = (state.pettyCash || []).find((p) => p.id === btn.getAttribute('data-quick-print-petty'));
        if (pc) openPettyCashPrintModal(pc);
      };
    });

    els.mainViewport.querySelectorAll('[data-open-petty]').forEach((el) => {
      el.onclick = function () {
        openPettyCashModal(el.getAttribute('data-open-petty'));
      };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPettyCashModal(el.getAttribute('data-open-petty'));
        }
      };
    });

    const txBankCreateBtn = document.getElementById('tx-bank-create-btn');
    if (txBankCreateBtn) {
      txBankCreateBtn.onclick = () => openBankTxModal(null);
    }

    els.mainViewport.querySelectorAll('[data-quick-print-bank]').forEach((btn) => {
      btn.onclick = function (e) {
        e.stopPropagation();
        const btx = (state.bankTx || []).find((b) => b.id === btn.getAttribute('data-quick-print-bank'));
        if (btx) openBankTxPrintModal(btx);
      };
    });

    els.mainViewport.querySelectorAll('[data-open-bank]').forEach((el) => {
      el.onclick = function () {
        openBankTxModal(el.getAttribute('data-open-bank'));
      };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openBankTxModal(el.getAttribute('data-open-bank'));
        }
      };
    });

    const txReturnCreateBtn = document.getElementById('tx-return-create-btn');
    if (txReturnCreateBtn) {
      txReturnCreateBtn.onclick = () => openInvoiceReturnModal(null, null);
    }

    const retFrom = document.getElementById('return-from-date');
    if (retFrom instanceof HTMLInputElement) {
      retFrom.onchange = function () {
        state.returnFromDate = retFrom.value || '';
        state.tablePage = 1;
        renderMainViewport();
      };
    }
    const retTo = document.getElementById('return-to-date');
    if (retTo instanceof HTMLInputElement) {
      retTo.onchange = function () {
        state.returnToDate = retTo.value || '';
        state.tablePage = 1;
        renderMainViewport();
      };
    }
    const retResetDates = document.getElementById('return-reset-dates');
    if (retResetDates) {
      retResetDates.onclick = function () {
        state.returnFromDate = '2026-01-01';
        state.returnToDate = '2026-12-31';
        state.tablePage = 1;
        renderMainViewport();
      };
    }

    els.mainViewport.querySelectorAll('[data-quick-print-return]').forEach((btn) => {
      btn.onclick = function (e) {
        e.stopPropagation();
        const ret = (state.invoiceReturns || []).find((r) => r.id === btn.getAttribute('data-quick-print-return'));
        if (ret) openInvoiceReturnPrintModal(ret);
      };
    });

    els.mainViewport.querySelectorAll('[data-open-return]').forEach((el) => {
      el.onclick = function () {
        openInvoiceReturnModal(null, el.getAttribute('data-open-return'));
      };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openInvoiceReturnModal(null, el.getAttribute('data-open-return'));
        }
      };
    });

    const txJournalCreateBtn = document.getElementById('tx-journal-create-btn');
    if (txJournalCreateBtn) {
      txJournalCreateBtn.onclick = () => openJournalModal(null);
    }

    const jrnFrom = document.getElementById('journal-from-date');
    if (jrnFrom instanceof HTMLInputElement) {
      jrnFrom.onchange = function () {
        state.journalFromDate = jrnFrom.value || '';
        state.tablePage = 1;
        renderMainViewport();
      };
    }
    const jrnTo = document.getElementById('journal-to-date');
    if (jrnTo instanceof HTMLInputElement) {
      jrnTo.onchange = function () {
        state.journalToDate = jrnTo.value || '';
        state.tablePage = 1;
        renderMainViewport();
      };
    }
    const jrnResetDates = document.getElementById('journal-reset-dates');
    if (jrnResetDates) {
      jrnResetDates.onclick = function () {
        state.journalFromDate = '2026-01-01';
        state.journalToDate = '2026-12-31';
        state.tablePage = 1;
        renderMainViewport();
      };
    }

    els.mainViewport.querySelectorAll('[data-quick-print-journal]').forEach((btn) => {
      btn.onclick = function (e) {
        e.stopPropagation();
        const jrn = (state.journals || []).find((j) => j.id === btn.getAttribute('data-quick-print-journal'));
        if (jrn) openJournalPrintModal(jrn);
      };
    });

    els.mainViewport.querySelectorAll('[data-open-journal]').forEach((el) => {
      el.onclick = function () {
        openJournalModal(el.getAttribute('data-open-journal'));
      };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openJournalModal(el.getAttribute('data-open-journal'));
        }
      };
    });

    // HR & Staff Attendance Bindings
    const hrEmpCreateBtn = document.getElementById('hr-emp-create-btn');
    if (hrEmpCreateBtn) {
      hrEmpCreateBtn.onclick = () => openEmployeeProfileModal(null);
    }

    const hrEmpSummaryJump = document.getElementById('hr-emp-summary-jump');
    if (hrEmpSummaryJump) {
      hrEmpSummaryJump.onclick = function () {
        state.activeNav = 'hr-att-summary';
        state.hrOpen = true;
        state.tablePage = 1;
        renderAll();
      };
    }

    els.mainViewport.querySelectorAll('[data-open-employee]').forEach((el) => {
      el.onclick = function () {
        openEmployeeProfileModal(el.getAttribute('data-open-employee'));
      };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openEmployeeProfileModal(el.getAttribute('data-open-employee'));
        }
      };
    });

    els.mainViewport.querySelectorAll('[data-open-employee-btn]').forEach((btn) => {
      btn.onclick = function (e) {
        e.stopPropagation();
        openEmployeeProfileModal(btn.getAttribute('data-open-employee-btn'));
      };
    });

    els.mainViewport.querySelectorAll('[data-jump-emp-att]').forEach((btn) => {
      btn.onclick = function (e) {
        e.stopPropagation();
        state.hrDetailsEmpCode = btn.getAttribute('data-jump-emp-att') || 'ALL';
        state.activeNav = 'hr-att-details';
        state.hrOpen = true;
        state.tablePage = 1;
        renderAll();
      };
    });

    els.mainViewport.querySelectorAll('[data-summary-emp-details]').forEach((el) => {
      el.onclick = function () {
        state.hrDetailsEmpCode = el.getAttribute('data-summary-emp-details') || 'ALL';
        state.activeNav = 'hr-att-details';
        state.hrOpen = true;
        state.tablePage = 1;
        renderAll();
      };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          state.hrDetailsEmpCode = el.getAttribute('data-summary-emp-details') || 'ALL';
          state.activeNav = 'hr-att-details';
          state.hrOpen = true;
          state.tablePage = 1;
          renderAll();
        }
      };
    });

    const hrMonthSel = document.getElementById('hr-payroll-month-select');
    if (hrMonthSel instanceof HTMLSelectElement) {
      hrMonthSel.onchange = function () {
        state.hrPayrollMonth = hrMonthSel.value || 'DEC/2026';
        state.tablePage = 1;
        renderMainViewport();
      };
    }

    const hrMonthPrev = document.getElementById('hr-month-prev');
    if (hrMonthPrev) {
      hrMonthPrev.onclick = function () {
        const list = getAvailablePayrollMonths();
        const idx = list.indexOf(state.hrPayrollMonth);
        const nextIdx = idx === -1 ? 0 : Math.min(list.length - 1, idx + 1);
        state.hrPayrollMonth = list[nextIdx] || 'DEC/2026';
        state.tablePage = 1;
        renderMainViewport();
      };
    }

    const hrMonthNext = document.getElementById('hr-month-next');
    if (hrMonthNext) {
      hrMonthNext.onclick = function () {
        const list = getAvailablePayrollMonths();
        const idx = list.indexOf(state.hrPayrollMonth);
        const prevIdx = idx === -1 ? 0 : Math.max(0, idx - 1);
        state.hrPayrollMonth = list[prevIdx] || 'DEC/2026';
        state.tablePage = 1;
        renderMainViewport();
      };
    }

    const hrDeptSel = document.getElementById('hr-summary-dept-select');
    if (hrDeptSel instanceof HTMLSelectElement) {
      hrDeptSel.onchange = function () {
        state.hrSummaryDept = hrDeptSel.value || 'ALL';
        state.tablePage = 1;
        renderMainViewport();
      };
    }

    const hrDetailsEmpSel = document.getElementById('hr-details-emp-select');
    if (hrDetailsEmpSel instanceof HTMLSelectElement) {
      hrDetailsEmpSel.onchange = function () {
        state.hrDetailsEmpCode = hrDetailsEmpSel.value || 'ALL';
        state.tablePage = 1;
        renderMainViewport();
      };
    }

    const hrJumpAllDetails = document.getElementById('hr-jump-all-details');
    if (hrJumpAllDetails) {
      hrJumpAllDetails.onclick = function () {
        state.hrDetailsEmpCode = 'ALL';
        state.activeNav = 'hr-att-details';
        state.hrOpen = true;
        state.tablePage = 1;
        renderAll();
      };
    }

    const hrDetailsBackSummary = document.getElementById('hr-details-back-summary');
    if (hrDetailsBackSummary) {
      hrDetailsBackSummary.onclick = function () {
        state.activeNav = 'hr-att-summary';
        state.hrOpen = true;
        state.tablePage = 1;
        renderAll();
      };
    }

    const hrDetailsOpenProfile = document.getElementById('hr-details-open-profile');
    if (hrDetailsOpenProfile) {
      hrDetailsOpenProfile.onclick = function () {
        const emp = (state.employees || []).find((e) => e.empCode === state.hrDetailsEmpCode);
        if (emp) openEmployeeProfileModal(emp.id);
      };
    }

    const hrAttCreateBtn = document.getElementById('hr-att-create-btn');
    if (hrAttCreateBtn) {
      hrAttCreateBtn.onclick = function () {
        const presetCode = state.activeNav === 'hr-att-details' && state.hrDetailsEmpCode !== 'ALL' ? state.hrDetailsEmpCode : null;
        openStaffAttendanceModal(null, presetCode);
      };
    }

    els.mainViewport.querySelectorAll('[data-open-att-log]').forEach((el) => {
      el.onclick = function () {
        openStaffAttendanceModal(el.getAttribute('data-open-att-log'), null);
      };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openStaffAttendanceModal(el.getAttribute('data-open-att-log'), null);
        }
      };
    });

    const hrSummaryPrintBtn = document.getElementById('hr-summary-print-btn');
    if (hrSummaryPrintBtn) {
      hrSummaryPrintBtn.onclick = () => openHrPrintModal('summary', null);
    }

    const hrDetailsPrintBtn = document.getElementById('hr-details-print-btn');
    if (hrDetailsPrintBtn) {
      hrDetailsPrintBtn.onclick = () => openHrPrintModal('timesheet', null);
    }

    if (state.activeNav === 'tx-customers') {
      bindInteractiveReportEvents(document.getElementById('active-tx-card'), {
        scopeKey: 'tx-customers',
        baseKey: 'tx-customers',
        dataset: getReportDataset('tx-customers', { customerFilter: state.customerTab }),
        searchValue: state.customerSearch || state.searchQuery,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav === 'tx-receipt') {
      const rptSearch = state.reportSearch['tx-receipt'] != null ? state.reportSearch['tx-receipt'] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-tx-card'), {
        scopeKey: 'tx-receipt',
        baseKey: 'tx-receipt',
        dataset: getReportDataset('tx-receipt'),
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav === 'tx-petty-cash') {
      const rptSearch = state.reportSearch['tx-petty-cash'] != null ? state.reportSearch['tx-petty-cash'] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-tx-card'), {
        scopeKey: 'tx-petty-cash',
        baseKey: 'tx-petty-cash',
        dataset: getReportDataset('tx-petty-cash'),
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav === 'tx-bank') {
      const rptSearch = state.reportSearch['tx-bank'] != null ? state.reportSearch['tx-bank'] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-tx-card'), {
        scopeKey: 'tx-bank',
        baseKey: 'tx-bank',
        dataset: getReportDataset('tx-bank'),
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav === 'tx-invoice-return') {
      const rptSearch = state.reportSearch['tx-invoice-return'] != null ? state.reportSearch['tx-invoice-return'] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-tx-card'), {
        scopeKey: 'tx-invoice-return',
        baseKey: 'tx-invoice-return',
        dataset: getReportDataset('tx-invoice-return'),
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav === 'tx-journal') {
      const rptSearch = state.reportSearch['tx-journal'] != null ? state.reportSearch['tx-journal'] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-tx-card'), {
        scopeKey: 'tx-journal',
        baseKey: 'tx-journal',
        dataset: getReportDataset('tx-journal'),
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav === 'hr-employees') {
      const rptSearch = state.reportSearch['hr-employees'] != null ? state.reportSearch['hr-employees'] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-hr-card'), {
        scopeKey: 'hr-employees',
        baseKey: 'hr-employees',
        dataset: getReportDataset('hr-employees'),
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav === 'hr-att-summary') {
      const activeMonth = state.hrPayrollMonth || 'DEC/2026';
      const rptSearch = state.reportSearch['hr-att-summary'] != null ? state.reportSearch['hr-att-summary'] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-hr-card'), {
        scopeKey: 'hr-att-summary',
        baseKey: 'hr-att-summary',
        dataset: getReportDataset('hr-att-summary', { payrollMonth: activeMonth, department: state.hrSummaryDept }),
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav === 'hr-att-details') {
      const activeMonth = state.hrPayrollMonth || 'DEC/2026';
      const rptSearch = state.reportSearch['hr-att-details'] != null ? state.reportSearch['hr-att-details'] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-hr-card'), {
        scopeKey: 'hr-att-details',
        baseKey: 'hr-att-details',
        dataset: getReportDataset('hr-att-details', { payrollMonth: activeMonth, empCode: state.hrDetailsEmpCode }),
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav === 'crm-enquiries') {
      const rptSearch = state.reportSearch['crm-enquiries'] != null ? state.reportSearch['crm-enquiries'] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-crm-card'), {
        scopeKey: 'crm-enquiries',
        baseKey: 'crm-enquiries',
        dataset: getReportDataset('crm-enquiries', { statusTab: state.enqTab }),
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav === 'crm-messaging') {
      const rptSearch = state.reportSearch['crm-campaigns'] != null ? state.reportSearch['crm-campaigns'] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-campaign-card'), {
        scopeKey: 'crm-campaigns',
        baseKey: 'crm-campaigns',
        dataset: getReportDataset('crm-campaigns'),
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    } else if (state.activeNav.startsWith('rep-') || state.activeNav.startsWith('tx-') || state.activeNav.startsWith('hr-') || state.activeNav.startsWith('crm-')) {
      const isCustom = state.activeNav === 'rep-custom' && state.reportCustomView;
      const baseKey = isCustom ? state.reportCustomView.baseKey : state.activeNav;
      const ds = getReportDataset(baseKey);
      const rptSearch = state.reportSearch[state.activeNav] != null ? state.reportSearch[state.activeNav] : state.searchQuery;
      bindInteractiveReportEvents(document.getElementById('active-report-card'), {
        scopeKey: state.activeNav,
        baseKey: baseKey,
        dataset: ds,
        searchValue: rptSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.tablePage = 1;
          renderMainViewport();
        },
      });
    }

    // Enquiry Analysis, Enquiry List & Bulk WhatsApp Bindings
    els.mainViewport.querySelectorAll('[data-stop-prop]').forEach((a) => {
      a.onclick = function (e) { e.stopPropagation(); };
    });

    els.mainViewport.querySelectorAll('[data-open-enq]').forEach((el) => {
      el.onclick = function (e) {
        if (e.target && e.target.closest && e.target.closest('[data-stop-prop]')) return;
        const id = el.getAttribute('data-open-enq');
        if (id) openEnquiryModal(id);
      };
    });

    els.mainViewport.querySelectorAll('[data-enq-jump-tab]').forEach((btn) => {
      btn.onclick = function () {
        state.enqTab = btn.getAttribute('data-enq-jump-tab') || 'ALL';
        state.activeNav = 'crm-enquiries';
        state.crmOpen = true;
        state.tablePage = 1;
        renderAll();
      };
    });

    els.mainViewport.querySelectorAll('[data-enq-jump-src]').forEach((btn) => {
      btn.onclick = function () {
        const src = btn.getAttribute('data-enq-jump-src') || '';
        state.enqTab = 'ALL';
        state.activeNav = 'crm-enquiries';
        state.crmOpen = true;
        state.tablePage = 1;
        const ds = getReportDataset('crm-enquiries', { statusTab: 'ALL' });
        const cfg = getReportConfig('crm-enquiries', ds.columns, state.tablePageSize);
        cfg.columnFilters = Object.assign({}, cfg.columnFilters, { Source: { op: 'eq', val: src, values: [] } });
        renderAll();
      };
    });

    els.mainViewport.querySelectorAll('[data-open-bulk-msg]').forEach((btn) => {
      btn.onclick = function () {
        const seg = btn.getAttribute('data-open-bulk-msg') || 'EXPIRING';
        state.msgSegment = seg;
        state.msgSelectedIds = null;
        if (seg === 'ENQUIRIES') {
          const tpl = (D.MESSAGE_TEMPLATES || []).find((t) => t.id === 'tpl-enquiry');
          if (tpl) {
            state.msgTemplateId = tpl.id;
            state.msgBody = tpl.text;
            state.msgTitle = 'Enquiry Lead Follow-Up Campaign';
          }
        }
        state.activeNav = 'crm-messaging';
        state.crmOpen = true;
        state.tablePage = 1;
        renderAll();
      };
    });

    els.mainViewport.querySelectorAll('[data-crm-enq-tab]').forEach((btn) => {
      btn.onclick = function () {
        state.enqTab = btn.getAttribute('data-crm-enq-tab') || 'ALL';
        state.tablePage = 1;
        renderMainViewport();
      };
    });

    const crmEnqCreateBtn = document.getElementById('crm-enq-create-btn');
    if (crmEnqCreateBtn) crmEnqCreateBtn.onclick = () => openEnquiryModal(null);

    const crmEnqBulkBtn = document.getElementById('crm-enq-bulk-msg-btn');
    if (crmEnqBulkBtn) {
      crmEnqBulkBtn.onclick = () => {
        state.msgSegment = 'ENQUIRIES';
        state.msgSelectedIds = null;
        const tpl = (D.MESSAGE_TEMPLATES || []).find((t) => t.id === 'tpl-enquiry');
        if (tpl) {
          state.msgTemplateId = tpl.id;
          state.msgBody = tpl.text;
          state.msgTitle = 'Open Enquiries Follow-Up Campaign';
        }
        state.activeNav = 'crm-messaging';
        state.crmOpen = true;
        state.tablePage = 1;
        renderAll();
      };
    }

    // Bulk Messaging Workspace Bindings
    const msgSegSel = document.getElementById('msg-segment-select');
    if (msgSegSel instanceof HTMLSelectElement) {
      msgSegSel.onchange = function () {
        state.msgSegment = msgSegSel.value;
        state.msgSelectedIds = null;
        renderMainViewport();
      };
    }

    const msgRecSearch = document.getElementById('msg-recipient-search');
    if (msgRecSearch instanceof HTMLInputElement) {
      msgRecSearch.oninput = function () {
        const pos = msgRecSearch.selectionStart;
        state.msgSearch = msgRecSearch.value;
        renderMainViewport();
        const nextInp = document.getElementById('msg-recipient-search');
        if (nextInp instanceof HTMLInputElement) {
          nextInp.focus();
          if (typeof pos === 'number') nextInp.setSelectionRange(pos, pos);
        }
      };
    }

    const msgSelAllBtn = document.getElementById('msg-select-all-btn');
    if (msgSelAllBtn) {
      msgSelAllBtn.onclick = function () {
        state.msgSelectedIds = getMessageSegmentRecipients(state.msgSegment).map((r) => r.id);
        renderMainViewport();
      };
    }

    const msgClrAllBtn = document.getElementById('msg-clear-all-btn');
    if (msgClrAllBtn) {
      msgClrAllBtn.onclick = function () {
        state.msgSelectedIds = [];
        renderMainViewport();
      };
    }

    els.mainViewport.querySelectorAll('.msg-rec-chk').forEach((chk) => {
      if (!(chk instanceof HTMLInputElement)) return;
      chk.onchange = function () {
        const id = chk.getAttribute('data-rec-id');
        const allIds = getMessageSegmentRecipients(state.msgSegment).map((r) => r.id);
        const curSet = new Set(Array.isArray(state.msgSelectedIds) ? state.msgSelectedIds : allIds);
        if (chk.checked) curSet.add(id);
        else curSet.delete(id);
        state.msgSelectedIds = Array.from(curSet);
        renderMainViewport();
      };
    });

    const openTenantAdminBtn = document.getElementById('msg-open-tenant-admin');
    if (openTenantAdminBtn) {
      openTenantAdminBtn.onclick = function () {
        const br = getBranch();
        const t = getActiveTenantConfig(br && br.company);
        if (t) state.selectedTenantId = t.id;
        state.activeNav = 'admin-system-config';
        state.adminOpen = true;
        state.tablePage = 1;
        renderAll();
      };
    }

    const msgTplSel = document.getElementById('msg-template-select');
    if (msgTplSel instanceof HTMLSelectElement) {
      msgTplSel.onchange = function () {
        state.msgTemplateId = msgTplSel.value;
        const tpl = (D.MESSAGE_TEMPLATES || []).find((t) => t.id === msgTplSel.value);
        if (tpl) {
          state.msgBody = tpl.text;
          state.msgTitle = tpl.name;
          state.msgChannel = 'WhatsApp';
        }
        renderMainViewport();
      };
    }

    const msgTitleInp = document.getElementById('msg-campaign-title');
    if (msgTitleInp instanceof HTMLInputElement) {
      msgTitleInp.oninput = function () { state.msgTitle = msgTitleInp.value; };
    }

    const msgBodyInp = document.getElementById('msg-body-input');
    if (msgBodyInp instanceof HTMLTextAreaElement) {
      msgBodyInp.oninput = function () {
        state.msgBody = msgBodyInp.value;
        const counterEl = document.getElementById('msg-char-counter');
        const previewEl = document.getElementById('msg-live-preview');
        const waFirstEl = document.getElementById('msg-launch-wa-first');
        const len = state.msgBody.length;
        if (counterEl) counterEl.textContent = len + ' chars · WhatsApp message';
        const allR = getMessageSegmentRecipients(state.msgSegment);
        const selSet = new Set(Array.isArray(state.msgSelectedIds) ? state.msgSelectedIds : allR.map((r) => r.id));
        const br = getBranch();
        const firstR = allR.find((r) => selSet.has(r.id)) || allR[0] || { name: 'Member', code: 'EG-09467', branch: (br && br.branch) || 'Wukair', packageName: 'Membership', balance: '0.00', expiry: '31-DEC-2026', mobile: '55128840' };
        const rendered = resolveMessageTokens(state.msgBody, firstR);
        if (previewEl) previewEl.textContent = rendered;
        if (waFirstEl instanceof HTMLAnchorElement) waFirstEl.href = buildWaUrl(firstR.mobile, rendered);
      };
    }

    els.mainViewport.querySelectorAll('[data-insert-token]').forEach((btn) => {
      btn.onclick = function () {
        const tok = btn.getAttribute('data-insert-token') || '';
        const ta = document.getElementById('msg-body-input');
        if (ta instanceof HTMLTextAreaElement) {
          const start = ta.selectionStart || ta.value.length;
          const end = ta.selectionEnd || start;
          state.msgBody = ta.value.slice(0, start) + tok + ta.value.slice(end);
          ta.value = state.msgBody;
          ta.dispatchEvent(new Event('input'));
          ta.focus();
          ta.setSelectionRange(start + tok.length, start + tok.length);
        } else {
          state.msgBody = (state.msgBody || '') + ' ' + tok;
          renderMainViewport();
        }
      };
    });

    const msgSendBtn = document.getElementById('msg-send-campaign-btn');
    if (msgSendBtn) {
      msgSendBtn.onclick = function () {
        const allR = getMessageSegmentRecipients(state.msgSegment);
        const selSet = new Set(Array.isArray(state.msgSelectedIds) ? state.msgSelectedIds : allR.map((r) => r.id));
        const targets = allR.filter((r) => selSet.has(r.id));
        if (targets.length === 0) {
          showToast('Select at least one recipient to send this campaign.');
          return;
        }
        const text = (state.msgBody || '').trim();
        if (!text) {
          showToast('Enter a message before sending.');
          return;
        }
        const segLabels = {
          EXPIRING: 'Expiring Memberships',
          ENQUIRIES: 'Open Enquiries / Leads',
          BALANCE_DUE: 'Balance Due Customers',
          ALL_ACTIVE: 'All Active Customers',
          INACTIVE: 'Inactive / Win-Back Customers',
          PT_CLIENTS: 'Personal Training Clients',
          STAFF: 'Staff & Trainers',
        };
        const now = new Date();
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
        const hh = now.getHours();
        const mm = String(now.getMinutes()).padStart(2, '0');
        const ampm = hh >= 12 ? 'PM' : 'AM';
        const h12 = String(hh % 12 || 12).padStart(2, '0');
        const sentAt =
          String(now.getDate()).padStart(2, '0') +
          '-' +
          months[now.getMonth()] +
          '-' +
          now.getFullYear() +
          ' ' +
          h12 +
          ':' +
          mm +
          ' ' +
          ampm;
        const br = getBranch();
        const activeTenant = getActiveTenantConfig(br && br.company);
        if (activeTenant && activeTenant.whatsapp && activeTenant.whatsapp.enabled === false) {
          showToast('Enable WhatsApp for ' + activeTenant.companyName + ' under Administration → System Configuration before sending.');
          return;
        }
        const senderNum = (activeTenant && activeTenant.whatsapp && activeTenant.whatsapp.businessNumber) || '+974 5512 8840';
        const newCmp = {
          id: 'cmp-' + Date.now(),
          sentAt: sentAt,
          title: (state.msgTitle || '').trim() || 'Bulk WhatsApp Campaign',
          channel: 'WhatsApp',
          senderNumber: senderNum,
          segment: segLabels[state.msgSegment] || state.msgSegment,
          recipientCount: targets.length,
          deliveredCount: targets.length,
          messagePreview: text.slice(0, 96) + (text.length > 96 ? '...' : ''),
          sentBy: (state.session && state.session.email) || 'admin@eaglefitness.com',
          recipientsSample: targets.slice(0, 4).map((t) => t.name),
        };
        state.campaigns = [newCmp].concat(state.campaigns || []);
        D.saveCampaignsData(state.campaigns);
        showToast('Dispatched WhatsApp campaign via ' + senderNum + ' to ' + targets.length + ' recipients.');
        renderMainViewport();
      };
    }

    bindPaginationControls(
      els.mainViewport,
      'section',
      function (nextPage) {
        state.tablePage = nextPage;
        renderMainViewport();
      },
      function (nextSize) {
        state.tablePageSize = nextSize;
        if ((state.activeNav.startsWith('rep-') || state.activeNav.startsWith('tx-') || state.activeNav.startsWith('hr-') || state.activeNav.startsWith('crm-')) && state.reportConfigs[state.activeNav]) {
          state.reportConfigs[state.activeNav].pageSize = nextSize;
        }
        state.tablePage = 1;
        renderMainViewport();
      }
    );

    els.mainViewport.querySelectorAll('[data-trainer]').forEach((btn) => {
      btn.onclick = () => openDrilldown({ type: 'trainer', trainerName: btn.getAttribute('data-trainer') });
    });

    els.mainViewport.querySelectorAll('.sales-hitbox').forEach((rect) => {
      rect.onmouseenter = function () {
        state.hoveredPointIdx = Number(rect.getAttribute('data-idx'));
        const snap = getSnapshot();
        const bar = document.getElementById('sales-hover-bar');
        if (bar) {
          const pt = snap.salesSeries[state.hoveredPointIdx];
          bar.classList.remove('hidden');
          bar.innerHTML = '<span>' + esc(pt.label) + '</span><span style="color:var(--accent);">New: ' + state.defaultCurrency + ' ' + pt.newSales.toLocaleString() + '</span><span style="color:#6366F1;">Renewals: ' + state.defaultCurrency + ' ' + pt.renewals.toLocaleString() + '</span>';
        }
      };
      rect.onmouseleave = function () {
        state.hoveredPointIdx = null;
        const bar = document.getElementById('sales-hover-bar');
        if (bar) bar.classList.add('hidden');
      };
      rect.onclick = () => openDrilldown({ type: 'invoice', filter: 'ALL' });
    });

    els.mainViewport.querySelectorAll('.pkg-slice, .pkg-row').forEach((el) => {
      el.onmouseenter = function () {
        state.hoveredPackage = el.getAttribute('data-pkg');
        const lbl = document.getElementById('pkg-active-link');
        if (lbl) lbl.textContent = state.hoveredPackage + ' share';
      };
      el.onmouseleave = function () {
        state.hoveredPackage = null;
        const lbl = document.getElementById('pkg-active-link');
        if (lbl) lbl.textContent = getSnapshot().activeCustomers + ' active';
      };
      el.onclick = function () {
        const pf = el.getAttribute('data-pkg-filter') || undefined;
        openDrilldown({ type: 'invoice', filter: 'ALL', packageFilter: pf });
      };
    });

    els.mainViewport.querySelectorAll('[data-att-mode]').forEach((btn) => {
      btn.onclick = function () {
        state.attendanceMode = btn.getAttribute('data-att-mode');
        renderMainViewport();
      };
    });

    els.mainViewport.querySelectorAll('.heat-cell').forEach((cell) => {
      cell.onmouseenter = function () {
        const day = cell.getAttribute('data-day');
        const slot = cell.getAttribute('data-slot');
        const count = Number(cell.getAttribute('data-count'));
        state.hoveredHeatCell = { day: day, slot: slot, count: count };
        const txt = document.getElementById('heat-status-text');
        if (txt) txt.textContent = day + ' ' + slot + ': ' + count + ' check-ins';
      };
      cell.onmouseleave = function () {
        state.hoveredHeatCell = null;
        const txt = document.getElementById('heat-status-text');
        if (txt) txt.textContent = 'Lower — Higher';
      };
      cell.onclick = function () {
        openDrilldown({
          type: 'attendance',
          day: cell.getAttribute('data-day'),
          slot: cell.getAttribute('data-slot'),
          count: Number(cell.getAttribute('data-count')),
        });
      };
    });

    els.mainViewport.querySelectorAll('[data-exp-view]').forEach((btn) => {
      btn.onclick = function () {
        state.expiryView = btn.getAttribute('data-exp-view');
        renderMainViewport();
      };
    });

    const expProd = document.getElementById('expiry-prod-select');
    if (expProd) expProd.onchange = () => { state.expiryProduct = expProd.value; };

    els.mainViewport.querySelectorAll('[data-cal-day]').forEach((btn) => {
      btn.onclick = function () {
        state.selectedDay = Number(btn.getAttribute('data-cal-day'));
        renderMainViewport();
      };
    });

    // Administration (Profile & System Configuration) Handlers
    function persistSystemDefaults(partial) {
      state.systemConfig = D.saveSystemConfig(partial);
      if (partial.defaultCurrency !== undefined) state.defaultCurrency = state.systemConfig.defaultCurrency;
      if (partial.autoRenewalAlert !== undefined) state.autoRenewalAlert = state.systemConfig.autoRenewalAlert;
      if (partial.compactTables !== undefined) state.compactTables = state.systemConfig.compactTables;
    }

    const adminSysForm = document.getElementById('admin-sys-config-form');
    if (adminSysForm) {
      adminSysForm.onsubmit = function (e) {
        e.preventDefault();
        const curEl = document.getElementById('admin-currency-select');
        const fyEl = document.getElementById('admin-sys-fiscal');
        const dfEl = document.getElementById('admin-sys-datefmt');
        const vatEl = document.getElementById('admin-sys-vat');
        const toEl = document.getElementById('admin-sys-timeout');
        const slaEl = document.getElementById('admin-sys-sla');
        const renEl = document.getElementById('admin-renewal-chk');
        const apEl = document.getElementById('admin-autoprint-chk');
        const bioEl = document.getElementById('admin-biosync-chk');
        const tenTplEl = document.getElementById('admin-tenant-tpl-chk');
        persistSystemDefaults({
          defaultCurrency: curEl instanceof HTMLSelectElement ? curEl.value : state.defaultCurrency,
          fiscalYear: fyEl instanceof HTMLSelectElement ? fyEl.value : 'JAN–DEC 2026',
          dateFormat: dfEl instanceof HTMLSelectElement ? dfEl.value : 'DD-MMM-YYYY',
          vatRate: vatEl instanceof HTMLInputElement ? Math.max(0, Number(vatEl.value) || 0) : 0,
          sessionTimeoutMins: toEl instanceof HTMLSelectElement ? Math.max(15, Number(toEl.value) || 60) : 60,
          leadSlaHours: slaEl instanceof HTMLSelectElement ? Math.max(1, Number(slaEl.value) || 24) : 24,
          autoRenewalAlert: renEl instanceof HTMLInputElement ? renEl.checked : true,
          autoPrintReceipt: apEl instanceof HTMLInputElement ? apEl.checked : false,
          biometricAutoSync: bioEl instanceof HTMLInputElement ? bioEl.checked : true,
          enforceTenantTemplates: tenTplEl instanceof HTMLInputElement ? tenTplEl.checked : true,
        });
        showToast('System configuration saved.');
        renderMainViewport();
      };
    }

    const adminTenantSel = document.getElementById('admin-tenant-select');
    if (adminTenantSel instanceof HTMLSelectElement) {
      adminTenantSel.onchange = function () {
        state.selectedTenantId = adminTenantSel.value;
        state.showEmailSecret = false;
        renderMainViewport();
      };
    }

    const adminAddTenantBtn = document.getElementById('admin-add-tenant-btn');
    if (adminAddTenantBtn) {
      adminAddTenantBtn.onclick = function () {
        state.addingTenant = !state.addingTenant;
        renderMainViewport();
      };
    }

    const adminCancelTenantBtn = document.getElementById('admin-cancel-add-tenant');
    if (adminCancelTenantBtn) {
      adminCancelTenantBtn.onclick = function () {
        state.addingTenant = false;
        renderMainViewport();
      };
    }

    const adminCreateTenantForm = document.getElementById('admin-create-tenant-form');
    if (adminCreateTenantForm) {
      adminCreateTenantForm.onsubmit = function (e) {
        e.preventDefault();
        const nameEl = document.getElementById('new-ten-name');
        const waEl = document.getElementById('new-ten-wa');
        const emailEl = document.getElementById('new-ten-email');
        const smtpEl = document.getElementById('new-ten-smtp');
        const brEl = document.getElementById('new-ten-branches');
        const cName = nameEl instanceof HTMLInputElement ? nameEl.value.trim() : '';
        const waNum = waEl instanceof HTMLInputElement ? waEl.value.trim() : '';
        const emAddr = emailEl instanceof HTMLInputElement ? emailEl.value.trim() : '';
        const smtpHost = (smtpEl instanceof HTMLInputElement && smtpEl.value.trim()) || ('smtp.' + (emAddr.split('@')[1] || 'company.com'));
        const brCount = Math.max(1, Number(brEl instanceof HTMLInputElement ? brEl.value : 1) || 1);
        if (!cName || !waNum || !emAddr) {
          showToast('Company Name, WhatsApp Business Number, and From Email are required.');
          return;
        }
        const nextNum = (state.tenantConfigs || []).length + 1;
        const newTenant = {
          id: 'tenant-' + Date.now(),
          tenantCode: 'TEN-' + String(nextNum).padStart(3, '0'),
          companyName: cName,
          active: true,
          branchesCount: brCount,
          whatsapp: {
            enabled: true,
            businessNumber: waNum,
            displayName: cName + ' Concierge',
            provider: 'WhatsApp Cloud API',
            businessAccountId: 'WABA-' + String(Math.floor(100000 + Math.random() * 899999)),
            autoGreeting: true,
          },
          email: {
            enabled: true,
            provider: 'Application SMTP',
            fromName: cName + ' Notifications',
            fromAddress: emAddr,
            replyTo: emAddr,
            smtpHost: smtpHost,
            smtpPort: 587,
            smtpUser: emAddr,
            smtpSecret: '',
            encryption: 'STARTTLS',
            sendReceipts: true,
            sendExpiryAlerts: true,
          },
        };
        state.tenantConfigs = (state.tenantConfigs || []).concat([newTenant]);
        D.saveTenantConfigs(state.tenantConfigs);
        state.selectedTenantId = newTenant.id;
        state.addingTenant = false;
        showToast('Added company tenant ' + cName + ' with WhatsApp ' + waNum + '.');
        renderMainViewport();
      };
    }

    const adminTenantActiveChk = document.getElementById('admin-tenant-active-chk');
    if (adminTenantActiveChk instanceof HTMLInputElement) {
      adminTenantActiveChk.onchange = function () {
        const curT = getSelectedAdminTenant();
        if (!curT) return;
        curT.active = adminTenantActiveChk.checked;
        D.saveTenantConfigs(state.tenantConfigs);
        showToast(curT.companyName + (curT.active ? ' activated.' : ' paused.'));
        renderMainViewport();
      };
    }

    const adminWaEnabledChk = document.getElementById('admin-wa-enabled');
    if (adminWaEnabledChk instanceof HTMLInputElement) {
      adminWaEnabledChk.onchange = function () {
        const curT = getSelectedAdminTenant();
        if (!curT) return;
        curT.whatsapp = Object.assign({}, curT.whatsapp || {}, { enabled: adminWaEnabledChk.checked });
        D.saveTenantConfigs(state.tenantConfigs);
        showToast('WhatsApp ' + (adminWaEnabledChk.checked ? 'enabled' : 'disabled') + ' for ' + curT.companyName + '.');
        renderMainViewport();
      };
    }

    const adminWaForm = document.getElementById('admin-wa-form');
    if (adminWaForm) {
      adminWaForm.onsubmit = function (e) {
        e.preventDefault();
        const curT = getSelectedAdminTenant();
        if (!curT) return;
        const numVal = (document.getElementById('admin-wa-number') && document.getElementById('admin-wa-number').value.trim()) || '';
        if (!numVal) {
          showToast('Enter a valid WhatsApp Business Number.');
          return;
        }
        const dispVal = (document.getElementById('admin-wa-display') && document.getElementById('admin-wa-display').value.trim()) || curT.companyName;
        const provVal = (document.getElementById('admin-wa-provider') && document.getElementById('admin-wa-provider').value) || 'WhatsApp Cloud API';
        const acctVal = (document.getElementById('admin-wa-account-id') && document.getElementById('admin-wa-account-id').value.trim()) || '';
        const greetChk = document.getElementById('admin-wa-greeting');
        const enChk = document.getElementById('admin-wa-enabled');
        curT.whatsapp = {
          enabled: enChk instanceof HTMLInputElement ? enChk.checked : true,
          businessNumber: numVal,
          displayName: dispVal,
          provider: provVal,
          businessAccountId: acctVal,
          autoGreeting: greetChk instanceof HTMLInputElement ? greetChk.checked : true,
        };
        D.saveTenantConfigs(state.tenantConfigs);
        showToast('Saved WhatsApp configuration (' + numVal + ') for ' + curT.companyName + '.');
        renderMainViewport();
      };
    }

    const adminEmailEnabledChk = document.getElementById('admin-email-enabled');
    if (adminEmailEnabledChk instanceof HTMLInputElement) {
      adminEmailEnabledChk.onchange = function () {
        const curT = getSelectedAdminTenant();
        if (!curT) return;
        curT.email = Object.assign({}, curT.email || {}, { enabled: adminEmailEnabledChk.checked });
        D.saveTenantConfigs(state.tenantConfigs);
        showToast('Application email ' + (adminEmailEnabledChk.checked ? 'enabled' : 'disabled') + ' for ' + curT.companyName + '.');
        renderMainViewport();
      };
    }

    const adminToggleEmailSecret = document.getElementById('admin-toggle-email-secret');
    if (adminToggleEmailSecret) {
      adminToggleEmailSecret.onclick = function () {
        state.showEmailSecret = !state.showEmailSecret;
        const inp = document.getElementById('admin-email-secret');
        if (inp instanceof HTMLInputElement) inp.type = state.showEmailSecret ? 'text' : 'password';
        adminToggleEmailSecret.textContent = state.showEmailSecret ? 'Hide' : 'Show';
      };
    }

    const adminTestEmailBtn = document.getElementById('admin-test-email-btn');
    if (adminTestEmailBtn) {
      adminTestEmailBtn.onclick = function () {
        const curT = getSelectedAdminTenant();
        const fromAddr = (document.getElementById('admin-email-from-addr') && document.getElementById('admin-email-from-addr').value.trim()) || '';
        const hostVal = (document.getElementById('admin-email-host') && document.getElementById('admin-email-host').value.trim()) || '';
        const encVal = (document.getElementById('admin-email-encryption') && document.getElementById('admin-email-encryption').value) || 'STARTTLS';
        if (!fromAddr || !hostVal) {
          showToast('Enter From Email Address and SMTP Host to run a test.');
          return;
        }
        showToast('Test email verified for ' + (curT ? curT.companyName : 'company') + ' via ' + hostVal + ' (' + encVal + ').');
      };
    }

    const adminEmailForm = document.getElementById('admin-email-form');
    if (adminEmailForm) {
      adminEmailForm.onsubmit = function (e) {
        e.preventDefault();
        const curT = getSelectedAdminTenant();
        if (!curT) return;
        const fromAddr = (document.getElementById('admin-email-from-addr') && document.getElementById('admin-email-from-addr').value.trim()) || '';
        const hostVal = (document.getElementById('admin-email-host') && document.getElementById('admin-email-host').value.trim()) || '';
        if (!fromAddr || !hostVal) {
          showToast('From Email Address and SMTP Host are required.');
          return;
        }
        const enChk = document.getElementById('admin-email-enabled');
        const rcptChk = document.getElementById('admin-email-receipts');
        const expChk = document.getElementById('admin-email-expiry');
        curT.email = {
          enabled: enChk instanceof HTMLInputElement ? enChk.checked : true,
          provider: (document.getElementById('admin-email-provider') && document.getElementById('admin-email-provider').value) || 'Application SMTP',
          encryption: (document.getElementById('admin-email-encryption') && document.getElementById('admin-email-encryption').value) || 'STARTTLS',
          fromName: (document.getElementById('admin-email-from-name') && document.getElementById('admin-email-from-name').value.trim()) || curT.companyName,
          fromAddress: fromAddr,
          replyTo: (document.getElementById('admin-email-reply-to') && document.getElementById('admin-email-reply-to').value.trim()) || fromAddr,
          smtpHost: hostVal,
          smtpPort: Math.max(1, Number(document.getElementById('admin-email-port') && document.getElementById('admin-email-port').value) || 587),
          smtpUser: (document.getElementById('admin-email-user') && document.getElementById('admin-email-user').value.trim()) || '',
          smtpSecret: (document.getElementById('admin-email-secret') && document.getElementById('admin-email-secret').value) || '',
          sendReceipts: rcptChk instanceof HTMLInputElement ? rcptChk.checked : true,
          sendExpiryAlerts: expChk instanceof HTMLInputElement ? expChk.checked : true,
        };
        D.saveTenantConfigs(state.tenantConfigs);
        showToast('Saved application email settings (' + fromAddr + ') for ' + curT.companyName + '.');
        renderMainViewport();
      };
    }

    els.mainViewport.querySelectorAll('[data-select-tenant]').forEach((btn) => {
      btn.onclick = function () {
        const tid = btn.getAttribute('data-select-tenant');
        if (!tid) return;
        state.selectedTenantId = tid;
        state.showEmailSecret = false;
        renderMainViewport();
        const card = document.getElementById('admin-tenants-card');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });

    const adminCur = document.getElementById('admin-currency-select');
    if (adminCur) {
      adminCur.onchange = function () {
        persistSystemDefaults({ defaultCurrency: adminCur.value });
        showToast('Currency set to ' + adminCur.value + '.');
        renderMainViewport();
      };
    }

    const adminRen = document.getElementById('admin-renewal-chk');
    if (adminRen) {
      adminRen.onchange = () => {
        persistSystemDefaults({ autoRenewalAlert: adminRen.checked });
        showToast('Renewal alert notifications ' + (adminRen.checked ? 'enabled.' : 'disabled.'));
      };
    }

    const adminCompact = document.getElementById('admin-compact-chk');
    if (adminCompact) {
      adminCompact.onchange = () => {
        persistSystemDefaults({ compactTables: adminCompact.checked });
        showToast('Compact table density ' + (adminCompact.checked ? 'enabled.' : 'disabled.'));
      };
    }

    const adminShortcutChk = document.getElementById('admin-shortcut-chk');
    if (adminShortcutChk instanceof HTMLInputElement) {
      adminShortcutChk.onchange = () => {
        updateProfile({ showShortcutBadges: adminShortcutChk.checked });
        showToast('Quick action badges ' + (adminShortcutChk.checked ? 'enabled.' : 'disabled.'));
      };
    }

    const adminSec2fa = document.getElementById('admin-sec-2fa');
    if (adminSec2fa instanceof HTMLInputElement) {
      adminSec2fa.onchange = () => {
        updateProfile({ twoFactorEnabled: adminSec2fa.checked });
        showToast('Two-Factor Verification ' + (adminSec2fa.checked ? 'enabled.' : 'disabled.'));
      };
    }

    const adminSecAlerts = document.getElementById('admin-sec-alerts');
    if (adminSecAlerts instanceof HTMLInputElement) {
      adminSecAlerts.onchange = () => {
        updateProfile({ loginAlerts: adminSecAlerts.checked });
        showToast('Sign-in alert emails ' + (adminSecAlerts.checked ? 'enabled.' : 'disabled.'));
      };
    }

    const adminSecForm = document.getElementById('admin-security-form');
    if (adminSecForm) {
      adminSecForm.onsubmit = function (e) {
        e.preventDefault();
        const curPwd = valOf('admin-sec-cur');
        const newPwd = valOf('admin-sec-new');
        const confPwd = valOf('admin-sec-confirm');
        if (!curPwd || !newPwd || !confPwd) {
          showToast('Fill in current, new, and confirmation passwords.');
          return;
        }
        if (newPwd.length < 6) {
          showToast('New password must be at least 6 characters.');
          return;
        }
        if (newPwd !== confPwd) {
          showToast('New password and confirmation do not match.');
          return;
        }
        updateProfile({ lastPasswordChange: toDisplayDate(new Date().toISOString().slice(0, 10)) });
        showToast('Account password updated successfully.');
        renderMainViewport();
      };
    }

    const lightBtn = document.getElementById('select-light-theme');
    if (lightBtn) {
      lightBtn.onclick = function () {
        state.theme = D.applyTheme('light');
        showToast('Switched to Light theme.');
        renderMainViewport();
      };
    }

    const darkBtn = document.getElementById('select-dark-theme');
    if (darkBtn) {
      darkBtn.onclick = function () {
        state.theme = D.applyTheme('dark');
        showToast('Switched to Dark theme.');
        renderMainViewport();
      };
    }

    els.mainViewport.querySelectorAll('[data-toast]').forEach((btn) => {
      btn.onclick = () => showToast(btn.getAttribute('data-toast'));
    });

    const adminFile = document.getElementById('admin-avatar-file');
    if (adminFile) {
      adminFile.onchange = function () {
        handleImageFile(adminFile.files && adminFile.files[0], function (url) {
          updateProfile({ avatar: url });
          showToast('Profile photo updated.');
          renderMainViewport();
        });
      };
    }

    const adminRem = document.getElementById('admin-remove-avatar');
    if (adminRem) {
      adminRem.onclick = function () {
        updateProfile({ avatar: '' });
        showToast('Switched avatar to initials.');
        renderMainViewport();
      };
    }

    els.mainViewport.querySelectorAll('[data-preset-src]').forEach((btn) => {
      btn.onclick = function () {
        const src = btn.getAttribute('data-preset-src');
        updateProfile({ avatar: src });
        showToast('Updated profile portrait.');
        renderMainViewport();
      };
    });

    const adminProfForm = document.getElementById('admin-profile-form');
    if (adminProfForm) {
      adminProfForm.onsubmit = function (e) {
        e.preventDefault();
        const nameVal = valOf('admin-prof-name').trim() || state.session.name;
        const roleVal = valOf('admin-prof-role').trim() || state.session.role;
        const phoneVal = valOf('admin-prof-phone').trim();
        const altPhoneVal = valOf('admin-prof-alt-phone').trim();
        const deptVal = valOf('admin-prof-dept').trim() || 'Operations & Management';
        const branchVal = valOf('admin-prof-branch').trim() || 'Al Wukair Branch';
        const langVal = valOf('admin-prof-lang').trim() || 'English';
        const tzVal = valOf('admin-prof-tz').trim() || 'Asia/Qatar (GMT+3)';
        const bioVal = valOf('admin-prof-bio').trim();
        updateProfile({
          name: nameVal,
          role: roleVal,
          phone: phoneVal,
          altPhone: altPhoneVal,
          department: deptVal,
          primaryBranch: branchVal,
          language: langVal,
          timezone: tzVal,
          bio: bioVal,
        });
        showToast('Profile details saved.');
        renderMainViewport();
      };
    }
  }

  function handleImageFile(file, onSuccess) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select an image file (JPG, PNG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = function () {
      if (typeof reader.result === 'string') onSuccess(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function updateProfile(updates) {
    state.session = Object.assign({}, state.session, updates);
    D.saveProfile({
      name: state.session.name,
      role: state.session.role,
      phone: state.session.phone,
      altPhone: state.session.altPhone,
      department: state.session.department,
      primaryBranch: state.session.primaryBranch,
      language: state.session.language,
      timezone: state.session.timezone,
      bio: state.session.bio,
      twoFactorEnabled: state.session.twoFactorEnabled,
      loginAlerts: state.session.loginAlerts,
      showShortcutBadges: state.session.showShortcutBadges,
      lastPasswordChange: state.session.lastPasswordChange,
      avatar: state.session.avatar,
    });
    D.saveSession(state.session);
    syncTopbarUser();
  }

  function valOf(id) {
    const el = document.getElementById(id);
    if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) {
      return el.value;
    }
    return '';
  }

  function checkedOf(id) {
    const el = document.getElementById(id);
    return el instanceof HTMLInputElement ? el.checked : false;
  }

  function commitMasters(nextMasters) {
    state.masters = D.saveMastersData(nextMasters);
    renderMainViewport();
  }

  function openMasterModal(type, recordId, draftTrainerAvatar) {
    state.masterModal = { type: type, id: recordId || null };
    if (!els.actionModal) return;

    const branch = getBranch();
    const isEdit = Boolean(recordId);
    let title = '';
    let bodyHtml = '';
    let footerSaveLabel = isEdit ? 'Apply Changes' : 'Create';

    if (type === 'main-category') {
      const existing = isEdit ? (state.masters.mainCategories || []).find((m) => m.id === recordId) : null;
      const nextNum = (state.masters.mainCategories || []).length + 1;
      const rec = existing || {
        id: '',
        code: 'CAT-' + String(nextNum).padStart(2, '0'),
        name: '',
        taxRate: '0%',
        description: '',
        active: true,
      };
      title = 'Main Category';
      bodyHtml =
        '<form id="master-crud-form" style="display:flex;flex-direction:column;gap:14px;font-size:12px;">' +
        '  <div class="btn-grid-2">' +
        '    <div><label class="field-label" for="mc-code">Code<span class="required-mark">*</span></label><input id="mc-code" required type="text" class="form-input font-mono" style="height:40px;font-size:12px;" value="' + esc(rec.code) + '" placeholder="CAT-06" /></div>' +
        '    <div><label class="field-label" for="mc-tax">Tax Rate</label><input id="mc-tax" type="text" class="form-input font-mono" style="height:40px;font-size:12px;" value="' + esc(rec.taxRate || '0%') + '" placeholder="0%" /></div>' +
        '  </div>' +
        '  <div><label class="field-label" for="mc-name">Main Category Name<span class="required-mark">*</span></label><input id="mc-name" required type="text" class="form-input" style="height:40px;font-size:13px;" value="' + esc(rec.name) + '" placeholder="e.g. Recovery & Sauna" /></div>' +
        '  <div><label class="field-label" for="mc-desc">Description</label><textarea id="mc-desc" class="form-textarea" placeholder="Optional category notes...">' + esc(rec.description || '') + '</textarea></div>' +
        '  <div>' +
        '    <label class="toggle-control"><span class="field-label" style="margin:0;">Active<span class="required-mark">*</span></span><span class="toggle-switch"><input id="mc-active" type="checkbox"' + (rec.active ? ' checked' : '') + ' /><span class="toggle-slider"></span></span></label>' +
        '  </div>' +
        '</form>';
    } else if (type === 'sub-category') {
      const existing = isEdit ? (state.masters.subCategories || []).find((s) => s.id === recordId) : null;
      const mainList = state.masters.mainCategories || [];
      const nextNum = 101 + (state.masters.subCategories || []).length;
      const rec = existing || {
        id: '',
        code: 'SUB-' + nextNum,
        name: '',
        mainCategory: mainList[0] ? mainList[0].name : 'Gym Membership',
        durationRule: '30 Days',
        active: true,
      };
      title = 'Sub Category';
      bodyHtml =
        '<form id="master-crud-form" style="display:flex;flex-direction:column;gap:14px;font-size:12px;">' +
        '  <div class="btn-grid-2">' +
        '    <div>' +
        '      <label class="field-label" for="sc-main">Main Category<span class="required-mark">*</span></label>' +
        '      <select id="sc-main" required class="form-input" style="height:40px;font-size:12px;">' +
        mainList.map((m) => '<option value="' + esc(m.name) + '"' + (m.name === rec.mainCategory ? ' selected' : '') + '>' + esc(m.name) + '</option>').join('') +
        '      </select>' +
        '    </div>' +
        '    <div><label class="field-label" for="sc-code">Code<span class="required-mark">*</span></label><input id="sc-code" required type="text" class="form-input font-mono" style="height:40px;font-size:12px;" value="' + esc(rec.code) + '" placeholder="SUB-105" /></div>' +
        '  </div>' +
        '  <div><label class="field-label" for="sc-name">Sub Category Name<span class="required-mark">*</span></label><input id="sc-name" required type="text" class="form-input" style="height:40px;font-size:13px;" value="' + esc(rec.name) + '" placeholder="e.g. VIP TRANSFORMATION" /></div>' +
        '  <div><label class="field-label" for="sc-rule">Duration Rule</label><input id="sc-rule" type="text" class="form-input" style="height:40px;font-size:12px;" value="' + esc(rec.durationRule || '') + '" placeholder="e.g. 90 Days" /></div>' +
        '  <div>' +
        '    <label class="toggle-control"><span class="field-label" style="margin:0;">Active<span class="required-mark">*</span></span><span class="toggle-switch"><input id="sc-active" type="checkbox"' + (rec.active ? ' checked' : '') + ' /><span class="toggle-slider"></span></span></label>' +
        '  </div>' +
        '</form>';
    } else if (type === 'package') {
      const existing = isEdit ? (state.masters.packages || []).find((p) => p.id === recordId) : null;
      const subList = state.masters.subCategories || [];
      const rec = existing || {
        id: '',
        subCategory: subList[0] ? subList[0].name : 'OPEN PACKAGE',
        itemDescription: '',
        detailDescription: '',
        unit: 'MONTH',
        period: 0,
        rate: '',
        active: true,
        stockItem: true,
      };
      title = 'Packages / Items';
      bodyHtml =
        '<form id="master-crud-form" style="display:flex;flex-direction:column;gap:14px;font-size:12px;">' +
        '  <div class="btn-grid-2">' +
        '    <div>' +
        '      <label class="field-label" for="pkg-sub">Sub Category<span class="required-mark">*</span></label>' +
        '      <select id="pkg-sub" required class="form-input" style="height:40px;font-size:12px;">' +
        subList.map((s) => '<option value="' + esc(s.name) + '"' + (s.name === rec.subCategory ? ' selected' : '') + '>' + esc(s.name) + '</option>').join('') +
        '      </select>' +
        '    </div>' +
        '    <div><label class="field-label" for="pkg-item">Package / Item<span class="required-mark">*</span></label><input id="pkg-item" required type="text" class="form-input" style="height:40px;font-size:13px;" value="' + esc(rec.itemDescription) + '" placeholder="e.g. 3 MONTH SPECIAL OFFER-450" /></div>' +
        '  </div>' +
        '  <div><label class="field-label" for="pkg-detail">Detail Description</label><textarea id="pkg-detail" class="form-textarea" placeholder="Detailed package description...">' + esc(rec.detailDescription || '') + '</textarea></div>' +
        '  <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;">' +
        '    <div style="flex:1 1 115px;min-width:105px;">' +
        '      <label class="field-label" for="pkg-unit">Unit</label>' +
        '      <select id="pkg-unit" class="form-input font-mono" style="height:40px;font-size:12px;">' +
        ['MONTH', 'DAYS', 'SESSIONS', 'PCS'].map((u) => '<option value="' + u + '"' + (u === rec.unit ? ' selected' : '') + '>' + u + '</option>').join('') +
        '      </select>' +
        '    </div>' +
        '    <div style="flex:1 1 90px;min-width:85px;"><label class="field-label" for="pkg-period">Period</label><input id="pkg-period" type="number" min="0" class="form-input font-mono tabular-nums" style="height:40px;font-size:12px;text-align:right;" value="' + esc(rec.period) + '" /></div>' +
        '    <div style="flex:1 1 110px;min-width:100px;"><label class="field-label" for="pkg-rate">Rate<span class="required-mark">*</span></label><input id="pkg-rate" required type="number" min="0" step="0.01" class="form-input font-mono tabular-nums" style="height:40px;font-size:12px;text-align:right;" value="' + esc(rec.rate) + '" placeholder="0.00" /></div>' +
        '    <label class="toggle-control" style="padding-bottom:4px;"><span class="field-label" style="margin:0;">Active<span class="required-mark">*</span></span><span class="toggle-switch"><input id="pkg-active" type="checkbox"' + (rec.active ? ' checked' : '') + ' /><span class="toggle-slider"></span></span></label>' +
        '    <label class="toggle-control" style="padding-bottom:4px;"><span class="field-label" style="margin:0;">Stock Item</span><span class="toggle-switch"><input id="pkg-stock" type="checkbox"' + (rec.stockItem ? ' checked' : '') + ' /><span class="toggle-slider"></span></span></label>' +
        '  </div>' +
        '</form>';
    } else if (type === 'trainer') {
      const existing = isEdit ? (state.masters.trainers || []).find((t) => t.id === recordId) : null;
      const rec = existing || {
        id: '',
        name: '',
        company: branch.company,
        branch: branch.branch,
        email: '',
        mobile: '',
        dob: '',
        gender: '',
        bloodGroup: '',
        nationality: '',
        specialty: 'Personal Training',
        shift: '10 AM – 10 PM',
        sales: 0,
        pct: 10,
        clients: 0,
        avatar: D.USER_AVATAR_PRESETS[1] ? D.USER_AVATAR_PRESETS[1].src : D.DEFAULT_USER_AVATAR,
        active: true,
      };
      const photoUrl = typeof draftTrainerAvatar === 'string' ? draftTrainerAvatar : rec.avatar;
      title = 'Trainer Master';
      bodyHtml =
        '<form id="master-crud-form" style="display:flex;flex-direction:column;gap:13px;font-size:12px;">' +
        '  <div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding-bottom:6px;">' +
        '    <div class="trainer-master-photo-wrap">' +
        (photoUrl ? '<img id="tr-photo-preview" src="' + esc(photoUrl) + '" alt="' + esc(rec.name || 'Trainer') + '" referrerpolicy="no-referrer" />' : '<span class="avatar-fallback lg">' + esc((rec.name || 'T').slice(0, 1)) + '</span>') +
        '    </div>' +
        '    <div style="width:100%;max-width:340px;">' +
        '      <label class="field-label" style="margin-bottom:4px;">Photo</label>' +
        '      <div style="display:flex;align-items:center;gap:8px;">' +
        '        <label class="form-input" style="height:36px;font-size:12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;flex:1;">' +
        '          <span id="tr-file-name" style="color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Choose File</span>' +
        '          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>' +
        '          <input type="file" id="tr-photo-file" accept="image/*" class="sr-only" />' +
        '        </label>' +
        (photoUrl ? '<a href="' + esc(photoUrl) + '" download="' + esc((rec.name || 'trainer').toLowerCase()) + '.jpg" class="btn-link" style="font-size:12px;">Download</a>' : '') +
        '      </div>' +
        '      <input type="hidden" id="tr-avatar-val" value="' + esc(photoUrl || '') + '" />' +
        '    </div>' +
        '  </div>' +
        '  <div class="btn-grid-2">' +
        '    <div>' +
        '      <label class="field-label" for="tr-company">Company</label>' +
        '      <select id="tr-company" class="form-input" style="height:38px;font-size:12px;">' +
        '        <option value="Eagle Fitness"' + ((rec.company || 'Eagle Fitness') === 'Eagle Fitness' ? ' selected' : '') + '>EAGLE FITNESS</option>' +
        '      </select>' +
        '    </div>' +
        '    <div>' +
        '      <label class="field-label" for="tr-branch">Branch</label>' +
        '      <select id="tr-branch" class="form-input" style="height:38px;font-size:12px;">' +
        D.FITMATE_BRANCHES.map((b) => '<option value="' + esc(b.branch) + '"' + (b.branch.toUpperCase() === String(rec.branch || branch.branch).toUpperCase() ? ' selected' : '') + '>' + esc(b.branch.toUpperCase()) + '</option>').join('') +
        '      </select>' +
        '    </div>' +
        '  </div>' +
        '  <div><label class="field-label" for="tr-name">Trainer Name<span class="required-mark">*</span></label><input id="tr-name" required type="text" class="form-input" style="height:38px;font-size:13px;" value="' + esc(rec.name) + '" placeholder="Trainer full name" /></div>' +
        '  <div class="btn-grid-2">' +
        '    <div><label class="field-label" for="tr-email">Email Id</label><input id="tr-email" type="email" class="form-input" style="height:38px;font-size:12px;" value="' + esc(rec.email || '') + '" placeholder="coach@eaglefitness.com" /></div>' +
        '    <div><label class="field-label" for="tr-mobile">Mobile No</label><input id="tr-mobile" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(rec.mobile || '') + '" placeholder="+974 5500 0000" /></div>' +
        '  </div>' +
        '  <div class="btn-grid-2">' +
        '    <div><label class="field-label" for="tr-dob">Dob</label><input id="tr-dob" type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(rec.dob || '') + '" /></div>' +
        '    <div>' +
        '      <label class="field-label" for="tr-gender">Gender</label>' +
        '      <select id="tr-gender" class="form-input" style="height:38px;font-size:12px;">' +
        '        <option value="">-select-</option>' +
        '        <option value="Male"' + (rec.gender === 'Male' ? ' selected' : '') + '>Male</option>' +
        '        <option value="Female"' + (rec.gender === 'Female' ? ' selected' : '') + '>Female</option>' +
        '      </select>' +
        '    </div>' +
        '  </div>' +
        '  <div class="btn-grid-2">' +
        '    <div><label class="field-label" for="tr-blood">Blood Group</label><input id="tr-blood" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(rec.bloodGroup || '') + '" placeholder="e.g. O+" /></div>' +
        '    <div>' +
        '      <label class="field-label" for="tr-nationality">Nationality</label>' +
        '      <select id="tr-nationality" class="form-input" style="height:38px;font-size:12px;">' +
        '        <option value="">-select-</option>' +
        ['Qatar', 'India', 'Egypt', 'Morocco', 'Philippines', 'Pakistan', 'United Kingdom', 'Other']
          .map((n) => '<option value="' + esc(n) + '"' + (rec.nationality === n ? ' selected' : '') + '>' + esc(n) + '</option>')
          .join('') +
        '      </select>' +
        '    </div>' +
        '  </div>' +
        '  <div class="btn-grid-2">' +
        '    <div><label class="field-label" for="tr-specialty">Specialty</label><input id="tr-specialty" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(rec.specialty || 'Personal Training') + '" /></div>' +
        '    <div><label class="field-label" for="tr-shift">Shift</label><input id="tr-shift" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(rec.shift || '10 AM – 10 PM') + '" /></div>' +
        '  </div>' +
        '  <div>' +
        '    <label class="toggle-control"><span class="field-label" style="margin:0;">Active</span><span class="toggle-switch"><input id="tr-active" type="checkbox"' + (rec.active !== false ? ' checked' : '') + ' /><span class="toggle-slider"></span></span></label>' +
        '  </div>' +
        '</form>';
    }

    els.actionModal.innerHTML =
      '<div class="modal-box master-modal">' +
      '  <div class="modal-head">' +
      '    <h3 style="font-size:15px;font-weight:600;">' + esc(title) + '</h3>' +
      '    <button type="button" id="x-action-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="modal-body">' + bodyHtml + '</div>' +
      '  <div class="modal-footer">' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      '      <button type="button" id="close-action-modal" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
      (isEdit ? '<button type="button" id="master-delete-btn" class="btn-danger-soft">Delete</button>' : '') +
      '    </div>' +
      '    <button type="submit" form="master-crud-form" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">' + esc(footerSaveLabel) + '</button>' +
      '  </div>' +
      '</div>';

    els.actionModal.classList.remove('hidden');

    const closeAll = () => {
      els.actionModal.classList.add('hidden');
      state.activeModal = null;
      state.masterModal = null;
    };
    const xBtn = document.getElementById('x-action-modal');
    if (xBtn) xBtn.onclick = closeAll;
    const cBtn = document.getElementById('close-action-modal');
    if (cBtn) cBtn.onclick = closeAll;
    els.actionModal.onclick = (e) => {
      if (e.target === els.actionModal) closeAll();
    };

    const trPhotoInput = document.getElementById('tr-photo-file');
    if (trPhotoInput instanceof HTMLInputElement) {
      trPhotoInput.onchange = function () {
        const file = trPhotoInput.files && trPhotoInput.files[0];
        if (!file) return;
        const lbl = document.getElementById('tr-file-name');
        if (lbl) lbl.textContent = file.name;
        handleImageFile(file, function (dataUrl) {
          const avField = document.getElementById('tr-avatar-val');
          if (avField instanceof HTMLInputElement) avField.value = dataUrl;
          const prev = document.getElementById('tr-photo-preview');
          if (prev instanceof HTMLImageElement) {
            prev.src = dataUrl;
          } else {
            const wrap = els.actionModal.querySelector('.trainer-master-photo-wrap');
            if (wrap) wrap.innerHTML = '<img id="tr-photo-preview" src="' + esc(dataUrl) + '" alt="Trainer" />';
          }
          showToast('Trainer photo loaded.');
        });
      };
    }

    const delBtn = document.getElementById('master-delete-btn');
    if (delBtn && isEdit) {
      delBtn.onclick = function () {
        const next = Object.assign({}, state.masters);
        if (type === 'main-category') {
          next.mainCategories = (next.mainCategories || []).filter((m) => m.id !== recordId);
        } else if (type === 'sub-category') {
          next.subCategories = (next.subCategories || []).filter((s) => s.id !== recordId);
        } else if (type === 'package') {
          next.packages = (next.packages || []).filter((p) => p.id !== recordId);
        } else if (type === 'trainer') {
          next.trainers = (next.trainers || []).filter((t) => t.id !== recordId);
        }
        closeAll();
        commitMasters(next);
        showToast(title + ' record deleted.');
      };
    }

    const crudForm = document.getElementById('master-crud-form');
    if (crudForm) {
      crudForm.onsubmit = function (e) {
        e.preventDefault();
        const next = Object.assign({}, state.masters);

        if (type === 'main-category') {
          const code = valOf('mc-code').trim();
          const name = valOf('mc-name').trim();
          if (!code || !name) {
            showToast('Code and Main Category Name are required.');
            return;
          }
          const payload = {
            id: isEdit ? recordId : 'mc-' + Date.now(),
            code: code.toUpperCase(),
            name: name,
            taxRate: valOf('mc-tax').trim() || '0%',
            description: valOf('mc-desc').trim(),
            active: checkedOf('mc-active'),
          };
          next.mainCategories = isEdit
            ? (next.mainCategories || []).map((m) => (m.id === recordId ? payload : m))
            : [payload].concat(next.mainCategories || []);
        } else if (type === 'sub-category') {
          const code = valOf('sc-code').trim();
          const name = valOf('sc-name').trim();
          const mainCategory = valOf('sc-main').trim();
          if (!code || !name || !mainCategory) {
            showToast('Main Category, Code, and Sub Category Name are required.');
            return;
          }
          const payload = {
            id: isEdit ? recordId : 'sc-' + Date.now(),
            code: code.toUpperCase(),
            name: name.toUpperCase(),
            mainCategory: mainCategory,
            durationRule: valOf('sc-rule').trim() || '30 Days',
            active: checkedOf('sc-active'),
          };
          next.subCategories = isEdit
            ? (next.subCategories || []).map((s) => (s.id === recordId ? payload : s))
            : [payload].concat(next.subCategories || []);
        } else if (type === 'package') {
          const subCategory = valOf('pkg-sub').trim();
          const itemDescription = valOf('pkg-item').trim();
          const rateNum = Number(valOf('pkg-rate'));
          if (!subCategory || !itemDescription || Number.isNaN(rateNum)) {
            showToast('Sub Category, Package / Item, and Rate are required.');
            return;
          }
          const detail = valOf('pkg-detail').trim() || itemDescription;
          const payload = {
            id: isEdit ? recordId : 'pkg-' + Date.now(),
            subCategory: subCategory,
            itemDescription: itemDescription.toUpperCase(),
            detailDescription: detail.toUpperCase(),
            unit: valOf('pkg-unit') || 'MONTH',
            period: Math.max(0, Number(valOf('pkg-period')) || 0),
            rate: rateNum,
            active: checkedOf('pkg-active'),
            stockItem: checkedOf('pkg-stock'),
          };
          next.packages = isEdit
            ? (next.packages || []).map((p) => (p.id === recordId ? payload : p))
            : [payload].concat(next.packages || []);
        } else if (type === 'trainer') {
          const name = valOf('tr-name').trim();
          if (!name) {
            showToast('Trainer Name is required.');
            return;
          }
          const prev = isEdit ? (next.trainers || []).find((t) => t.id === recordId) : null;
          const payload = {
            id: isEdit ? recordId : 'tr-' + Date.now(),
            name: name.toUpperCase(),
            company: valOf('tr-company') || 'Eagle Fitness',
            branch: valOf('tr-branch') || branch.branch,
            email: valOf('tr-email').trim(),
            mobile: valOf('tr-mobile').trim(),
            dob: valOf('tr-dob'),
            gender: valOf('tr-gender'),
            bloodGroup: valOf('tr-blood').trim().toUpperCase(),
            nationality: valOf('tr-nationality'),
            specialty: valOf('tr-specialty').trim() || 'Personal Training',
            shift: valOf('tr-shift').trim() || '10 AM – 10 PM',
            sales: prev ? prev.sales : 0,
            pct: prev ? prev.pct : 10,
            clients: prev ? prev.clients : 0,
            avatar: valOf('tr-avatar-val') || D.DEFAULT_USER_AVATAR,
            active: checkedOf('tr-active'),
          };
          next.trainers = isEdit
            ? (next.trainers || []).map((t) => (t.id === recordId ? payload : t))
            : [payload].concat(next.trainers || []);
        }

        closeAll();
        commitMasters(next);
        showToast(title + (isEdit ? ' updated.' : ' created.'));
      };
    }
  }

  function getCustomerAttendanceLogs(customer, monthFilter, searchFilter) {
    const baseLogs = [
      { month: 'DEC-2026', date: '13-DEC-2026', time: '06:42 PM', gate: 'Main RFID Turnstile', bioId: customer.fingerId || 'F-9400', status: customer.biometricBlocked ? 'BLOCKED' : 'GRANTED' },
      { month: 'DEC-2026', date: '11-DEC-2026', time: '05:18 PM', gate: 'Main RFID Turnstile', bioId: customer.fingerId || 'F-9400', status: 'GRANTED' },
      { month: 'DEC-2026', date: '09-DEC-2026', time: '07:05 PM', gate: 'VIP RFID Turnstile', bioId: customer.fingerId || 'F-9400', status: 'GRANTED' },
      { month: 'DEC-2026', date: '07-DEC-2026', time: '06:11 PM', gate: 'Main RFID Turnstile', bioId: customer.fingerId || 'F-9400', status: 'GRANTED' },
      { month: 'NOV-2026', date: '28-NOV-2026', time: '06:30 PM', gate: 'Main RFID Turnstile', bioId: customer.fingerId || 'F-9400', status: 'GRANTED' },
      { month: 'NOV-2026', date: '22-NOV-2026', time: '04:55 PM', gate: 'VIP RFID Turnstile', bioId: customer.fingerId || 'F-9400', status: 'GRANTED' },
    ];
    if (!customer.id) return [];
    const sq = (searchFilter || '').trim().toLowerCase();
    return baseLogs.filter(function (l) {
      if (monthFilter && monthFilter !== 'ALL' && l.month !== monthFilter) return false;
      if (!sq) return true;
      return l.date.toLowerCase().includes(sq) || l.gate.toLowerCase().includes(sq) || l.status.toLowerCase().includes(sq);
    });
  }

  function nextCustomerCode() {
    const nums = (state.customers || []).map(function (c) {
      const m = /(\d+)$/.exec(String(c.code || ''));
      return m ? Number(m[1]) : 9400;
    });
    const maxNum = nums.length ? Math.max.apply(null, nums) : 9467;
    return 'EG-' + String(maxNum + 1).padStart(5, '0');
  }

  function syncCustomerDraftFromInputs() {
    const cp = state.customerProfile;
    if (!cp) return;
    const d = cp.draft;
    d.company = valOf('cp-company') || d.company;
    d.branch = valOf('cp-branch') || d.branch;
    d.status = valOf('cp-status') || d.status;
    d.code = valOf('cp-code').trim() || d.code;
    d.name = valOf('cp-name').trim().toUpperCase();
    d.fingerId = valOf('cp-finger-id').trim();
    const expIso = valOf('cp-expiry-iso');
    d.expiryDate = expIso ? toDisplayDate(expIso) : d.expiryDate;
    const regIso = valOf('cp-reg-iso');
    d.registration = regIso ? toDisplayDate(regIso) : d.registration;
    d.dob = valOf('cp-dob');
    d.mobile = valOf('cp-mobile').trim();
    d.qid = valOf('cp-qid').trim();
    d.gender = valOf('cp-gender');
    d.packageAmount = Math.max(0, Number(valOf('cp-pkg-amt')) || 0);
    d.paidAmount = Math.max(0, Number(valOf('cp-paid-amt')) || 0);
    d.balance = Math.max(0, Number(valOf('cp-balance')) || 0);
    d.trainer = valOf('cp-trainer') || 'N/A';
    const ptExpIso = valOf('cp-pt-expiry-iso');
    d.ptExpiry = ptExpIso ? toDisplayDate(ptExpIso) : (d.trainer === 'N/A' ? 'N/A' : d.ptExpiry);
    d.email = valOf('cp-email').trim();
    d.country = valOf('cp-country');
    d.landmark = valOf('cp-landmark').trim();
    d.zone = valOf('cp-zone').trim();
    d.streetNo = valOf('cp-street-no').trim();
    d.streetName = valOf('cp-street-name').trim();
    d.flatNo = valOf('cp-flat-no').trim();
    d.buildingNo = valOf('cp-building-no').trim();
    d.buildingName = valOf('cp-building-name').trim();
    d.floorNo = valOf('cp-floor-no').trim();
    d.age = Math.max(0, Number(valOf('cp-age')) || 0);
    d.height = valOf('cp-height').trim();
    d.weight = valOf('cp-weight').trim();
    d.emailNotify = checkedOf('cp-email-notify');
    d.whatsappNotify = checkedOf('cp-wa-notify');
  }

  function openCustomerProfile(customerId, prefill) {
    stopCameraStream();
    const branch = getBranch();
    const existing = customerId ? (state.customers || []).find(function (c) { return c.id === customerId; }) : null;
    const newCode = nextCustomerCode();
    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : Object.assign(
          {
            id: '',
            registration: '13-DEC-2026',
            fingerId: 'F-' + newCode.replace(/\D+/g, '').slice(-4),
            code: newCode,
            name: '',
            mobile: '',
            gender: 'Male',
            packageAmount: 350,
            paidAmount: 350,
            balance: 0,
            ptJoin: 'N/A',
            trainer: 'N/A',
            ptExpiry: 'N/A',
            ptInvoiceNo: 'N/A',
            ptAmount: 0,
            ptBalance: 0,
            expiryDate: '13-FEB-2027',
            status: 'ACTIVE',
            isNew: true,
            company: branch.company || 'Eagle Fitness',
            branch: branch.branch || 'Wukair',
            qid: '',
            dob: '',
            email: '',
            country: 'Qatar',
            landmark: '',
            zone: '',
            streetNo: '',
            streetName: '',
            flatNo: '',
            buildingNo: '',
            buildingName: '',
            floorNo: '',
            age: 0,
            height: '',
            weight: '',
            emailNotify: true,
            whatsappNotify: true,
            biometricBlocked: false,
            frozenDays: 0,
            avatar: '',
            historyLog: [],
          },
          prefill || {}
        );

    state.customerProfile = {
      id: existing ? existing.id : null,
      draft: draft,
      activeSubpanel: null,
      accordions: { additional: true, camera: false, attendance: true },
      attMonth: 'DEC-2026',
      attSearch: '',
    };
    renderCustomerProfileModal();
  }

  function renderCustomerProfileModal() {
    const cp = state.customerProfile;
    if (!cp || !els.actionModal) return;
    const d = cp.draft;
    const isEdit = Boolean(cp.id);
    const cur = state.defaultCurrency;
    const trainers = (state.masters && Array.isArray(state.masters.trainers) ? state.masters.trainers : []).map(function (t) { return t.name; });
    const trainerOpts = ['N/A'].concat(trainers);
    if (d.trainer && trainerOpts.indexOf(d.trainer) === -1) trainerOpts.push(d.trainer);

    const countries = ['', 'Qatar', 'India', 'Pakistan', 'Egypt', 'Philippines', 'Morocco', 'United Kingdom', 'Other'];
    const regIso = toIsoDate(d.registration) || '2026-12-13';
    const expIso = toIsoDate(d.expiryDate) || '2027-02-13';
    const ptExpIso = toIsoDate(d.ptExpiry);
    const attLogs = getCustomerAttendanceLogs(d, cp.attMonth, cp.attSearch);

    const bodyHtml =
      '<div class="customer-action-bar">' +
      '  <div class="customer-action-group">' +
      '    <button type="button" class="cust-act-btn amber" data-cp-act="receipt">Receipt</button>' +
      '    <button type="button" class="cust-act-btn slate" data-cp-act="transactions">Transactions</button>' +
      '    <button type="button" class="cust-act-btn amber" data-cp-act="freezing">Freezing</button>' +
      '    <button type="button" class="cust-act-btn slate" data-cp-act="refund">Refund</button>' +
      '    <button type="button" class="cust-act-btn' + (d.biometricBlocked ? ' active' : '') + '" id="cp-block-bio-btn">Block Biometric</button>' +
      '    <button type="button" class="cust-act-btn' + (!d.biometricBlocked ? ' active' : '') + '" id="cp-open-bio-btn">Open Biometric</button>' +
      '  </div>' +
      '  <div class="customer-action-group">' +
      '    <span class="status-badge ' + (d.status === 'ACTIVE' ? 'active' : 'inactive') + '">' + esc(d.status || 'ACTIVE') + '</span>' +
      '    <span class="status-badge ' + (d.biometricBlocked ? 'blocked' : 'active') + '">' + (d.biometricBlocked ? 'BIOMETRIC BLOCKED' : 'BIOMETRIC OPEN') + '</span>' +
      (Number(d.frozenDays || 0) > 0 ? '<span class="status-badge" style="background:rgba(245,158,11,0.14);color:#b45309;">FROZEN ' + Number(d.frozenDays) + 'D</span>' : '') +
      '  </div>' +
      '</div>' +
      '<form id="cp-form" class="modal-body">' +
      '  <div class="customer-top-grid">' +
      '    <div>' +
      '      <div class="photo-dropzone">' +
      '        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.6"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>' +
      '        <div style="font-size:13px;font-weight:700;color:var(--text-primary);">Customer Photo</div>' +
      '        <div style="font-size:11px;color:var(--text-muted);">Add customer photo here</div>' +
      '        <label class="btn-primary" style="width:auto;height:28px;padding:0 12px;font-size:11px;cursor:pointer;margin-top:4px;">Choose File<input type="file" id="cp-photo-file" accept="image/*" class="sr-only" /></label>' +
      '      </div>' +
      '      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">' +
      '        <button type="button" id="cp-photo-download" class="btn-link" style="font-size:11px;">Download</button>' +
      (d.avatar ? '<button type="button" id="cp-photo-remove" class="btn-link" style="font-size:11px;color:var(--danger);">Remove</button>' : '') +
      '      </div>' +
      '      <div class="customer-photo-card" id="cp-photo-card">' +
      (d.avatar
        ? '<img id="cp-photo-img" src="' + esc(d.avatar) + '" alt="' + esc(d.name || 'Customer') + '" referrerpolicy="no-referrer" />'
        : '<span style="font-size:12px;color:var(--text-muted);">No saved image</span>') +
      '      </div>' +
      '    </div>' +
      '    <div class="customer-fields-grid">' +
      '      <div><label class="field-label" for="cp-company">Company</label><select id="cp-company" class="form-input" style="height:38px;font-size:12px;">' +
      (function () {
        const names = (state.tenantConfigs || []).map(function (t) { return t.companyName; });
        if (names.indexOf('FitMate Wellness') === -1) names.push('FitMate Wellness');
        if (d.company && names.indexOf(d.company) === -1) names.unshift(d.company);
        return names.map(function (cn) {
          return '<option value="' + esc(cn) + '"' + (d.company === cn ? ' selected' : '') + '>' + esc(cn.toUpperCase()) + '</option>';
        }).join('');
      })() +
      '</select></div>' +
      '      <div><label class="field-label" for="cp-branch">Branch</label><select id="cp-branch" class="form-input" style="height:38px;font-size:12px;">' +
      D.FITMATE_BRANCHES.map(function (b) { return '<option value="' + esc(b.branch) + '"' + (String(d.branch || '').toLowerCase() === b.branch.toLowerCase() ? ' selected' : '') + '>' + esc(b.branch.toUpperCase()) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="cp-status">Status</label><select id="cp-status" class="form-input" style="height:38px;font-size:12px;"><option value="ACTIVE"' + (d.status === 'ACTIVE' ? ' selected' : '') + '>ACTIVE</option><option value="INACTIVE"' + (d.status === 'INACTIVE' ? ' selected' : '') + '>INACTIVE</option></select></div>' +
      '      <div><label class="field-label" for="cp-code">Code#<span class="required-mark">*</span></label><input id="cp-code" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.code) + '" /></div>' +
      '      <div><label class="field-label" for="cp-name">Name<span class="required-mark">*</span></label><input id="cp-name" required type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(d.name) + '" placeholder="MEMBER FULL NAME" /></div>' +
      '      <div><label class="field-label" for="cp-finger-id">Biometric ID#</label><input id="cp-finger-id" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.fingerId || '') + '" /></div>' +
      '      <div><label class="field-label" for="cp-expiry-iso">Expiry Date (opening)</label><input id="cp-expiry-iso" type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(expIso) + '" /></div>' +
      '      <div class="expiry-highlight-box"><span style="font-size:10px;color:var(--text-muted);font-weight:600;text-transform:uppercase;">Current Expiry</span><span id="cp-expiry-readout" class="font-mono" style="font-size:16px;font-weight:700;color:#b91c1c;">' + esc(d.expiryDate || toDisplayDate(expIso)) + '</span></div>' +
      '      <div><label class="field-label" for="cp-reg-iso">Registration Date<span class="required-mark">*</span></label><input id="cp-reg-iso" required type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(regIso) + '" /></div>' +
      '      <div><label class="field-label" for="cp-dob">DOB</label><input id="cp-dob" type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.dob || '') + '" /></div>' +
      '      <div><label class="field-label" for="cp-mobile">Mobile<span class="required-mark">*</span></label><input id="cp-mobile" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.mobile) + '" placeholder="70590005" /></div>' +
      '      <div><label class="field-label" for="cp-qid">QID/Passport<span class="required-mark">*</span></label><input id="cp-qid" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.qid || '') + '" placeholder="QID or Passport No" /></div>' +
      '      <div><label class="field-label" for="cp-gender">Gender</label><select id="cp-gender" class="form-input" style="height:38px;font-size:12px;"><option value="Male"' + (d.gender === 'Male' ? ' selected' : '') + '>Male</option><option value="Female"' + (d.gender === 'Female' ? ' selected' : '') + '>Female</option><option value="Other"' + (d.gender === 'Other' ? ' selected' : '') + '>Other</option></select></div>' +
      '      <div><label class="field-label" for="cp-pkg-amt">Package Amount</label><input id="cp-pkg-amt" type="number" step="0.01" min="0" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + Number(d.packageAmount || 0) + '" /></div>' +
      '      <div><label class="field-label" for="cp-paid-amt">Paid Amount</label><input id="cp-paid-amt" type="number" step="0.01" min="0" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + Number(d.paidAmount || 0) + '" /></div>' +
      '      <div><label class="field-label" for="cp-balance">Balance</label><input id="cp-balance" type="number" step="0.01" min="0" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + Number(d.balance || 0) + '" /></div>' +
      '      <div><label class="field-label" for="cp-trainer">Trainer</label><select id="cp-trainer" class="form-input" style="height:38px;font-size:12px;">' +
      trainerOpts.map(function (tn) { return '<option value="' + esc(tn) + '"' + (String(d.trainer || 'N/A').toUpperCase() === tn.toUpperCase() ? ' selected' : '') + '>' + esc(tn) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="cp-pt-expiry-iso">PT Expiry</label><input id="cp-pt-expiry-iso" type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(ptExpIso) + '" /></div>' +
      '    </div>' +
      '  </div>' +

      '  <div class="accordion-section">' +
      '    <button type="button" class="accordion-header" data-cp-acc="additional"><span>' + (cp.accordions.additional ? '▾' : '▸') + '</span><span>Additional Information</span></button>' +
      (cp.accordions.additional
        ? '<div class="accordion-body">' +
          '  <div class="customer-fields-grid">' +
          '    <div><label class="field-label" for="cp-email">Email</label><input id="cp-email" type="email" class="form-input" style="height:36px;font-size:12px;" value="' + esc(d.email || '') + '" /></div>' +
          '    <div><label class="field-label" for="cp-country">Country</label><select id="cp-country" class="form-input" style="height:36px;font-size:12px;">' +
          countries.map(function (cName) { return '<option value="' + esc(cName) + '"' + (d.country === cName ? ' selected' : '') + '>' + (cName ? esc(cName) : 'Country') + '</option>'; }).join('') +
          '    </select></div>' +
          '    <div><label class="field-label" for="cp-landmark">Land Mark</label><input id="cp-landmark" type="text" class="form-input" style="height:36px;font-size:12px;" value="' + esc(d.landmark || '') + '" /></div>' +
          '    <div><label class="field-label" for="cp-zone">Zone</label><input id="cp-zone" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(d.zone || '') + '" /></div>' +
          '    <div><label class="field-label" for="cp-street-no">Street No</label><input id="cp-street-no" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(d.streetNo || '') + '" /></div>' +
          '    <div><label class="field-label" for="cp-street-name">Street Name</label><input id="cp-street-name" type="text" class="form-input" style="height:36px;font-size:12px;" value="' + esc(d.streetName || '') + '" /></div>' +
          '    <div><label class="field-label" for="cp-flat-no">Flat No</label><input id="cp-flat-no" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(d.flatNo || '') + '" /></div>' +
          '    <div><label class="field-label" for="cp-building-no">Building No</label><input id="cp-building-no" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(d.buildingNo || '') + '" /></div>' +
          '    <div><label class="field-label" for="cp-building-name">Building Name</label><input id="cp-building-name" type="text" class="form-input" style="height:36px;font-size:12px;" value="' + esc(d.buildingName || '') + '" /></div>' +
          '    <div><label class="field-label" for="cp-floor-no">Floor No</label><input id="cp-floor-no" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(d.floorNo || '') + '" /></div>' +
          '    <div><label class="field-label" for="cp-age">Age</label><input id="cp-age" type="number" min="0" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + Number(d.age || 0) + '" /></div>' +
          '    <div><label class="field-label" for="cp-height">Height (cm)</label><input id="cp-height" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(d.height || '') + '" /></div>' +
          '    <div><label class="field-label" for="cp-weight">Weight (kg)</label><input id="cp-weight" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(d.weight || '') + '" /></div>' +
          '  </div>' +
          '  <div style="display:flex;flex-wrap:wrap;gap:32px;margin-top:14px;">' +
          '    <label class="toggle-control"><span class="field-label" style="margin:0;">Email Notification</span><span class="toggle-switch"><input id="cp-email-notify" type="checkbox"' + (d.emailNotify ? ' checked' : '') + ' /><span class="toggle-slider"></span></span></label>' +
          '    <label class="toggle-control"><span class="field-label" style="margin:0;">WhatsApp Notification</span><span class="toggle-switch"><input id="cp-wa-notify" type="checkbox"' + ((d.whatsappNotify !== undefined ? d.whatsappNotify : d.smsNotify) ? ' checked' : '') + ' /><span class="toggle-slider"></span></span></label>' +
          '  </div>' +
          '</div>'
        : '') +
      '  </div>' +

      '  <div class="accordion-section">' +
      '    <button type="button" class="accordion-header" data-cp-acc="camera"><span>' + (cp.accordions.camera ? '▾' : '▸') + '</span><span>camera</span></button>' +
      (cp.accordions.camera
        ? '<div class="accordion-body">' +
          '  <div class="camera-grid">' +
          '    <div><div style="font-size:12px;font-weight:600;margin-bottom:6px;">Live Camera</div><div class="camera-frame"><video id="cp-camera-video" autoplay playsinline muted></video></div></div>' +
          '    <div><div style="font-size:12px;font-weight:600;margin-bottom:6px;">Preview (Saved Image)</div><div class="camera-frame preview" id="cp-camera-preview-box">' +
          (d.avatar ? '<img id="cp-camera-preview" src="' + esc(d.avatar) + '" alt="Saved" referrerpolicy="no-referrer" />' : '<span style="font-size:12px;color:var(--text-muted);">No captured image</span>') +
          '    </div></div>' +
          '  </div>' +
          '  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">' +
          '    <button type="button" id="cp-cam-start" class="btn-primary" style="width:auto;height:32px;padding:0 14px;font-size:12px;">Start</button>' +
          '    <button type="button" id="cp-cam-switch" class="cust-act-btn">Switch Camera</button>' +
          '    <button type="button" id="cp-cam-capture" class="cust-act-btn">Capture</button>' +
          '    <button type="button" id="cp-cam-stop" class="btn-danger-soft" style="height:32px;padding:0 14px;">Stop</button>' +
          '  </div>' +
          '</div>'
        : '') +
      '  </div>' +

      '  <div class="accordion-section">' +
      '    <button type="button" class="accordion-header" data-cp-acc="attendance"><span>' + (cp.accordions.attendance ? '▾' : '▸') + '</span><span>Attendance Log</span></button>' +
      (cp.accordions.attendance
        ? '<div class="accordion-body">' +
          '  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:12px;">' +
          '    <select id="cp-att-month" class="filter-select font-mono" style="height:32px;font-size:11px;">' +
          ['DEC-2026', 'NOV-2026', 'ALL'].map(function (m) { return '<option value="' + m + '"' + (cp.attMonth === m ? ' selected' : '') + '>' + (m === 'ALL' ? 'All Months' : m) + '</option>'; }).join('') +
          '    </select>' +
          '    <input type="search" id="cp-att-search" class="search-input" style="width:210px;height:32px;padding-left:12px;font-size:12px;" value="' + esc(cp.attSearch) + '" placeholder="Search gate, date, status..." />' +
          '    <button type="button" id="cp-att-go" class="cust-act-btn" style="height:32px;">Go</button>' +
          '    <button type="button" id="cp-att-export" class="cust-act-btn" style="height:32px;">Actions ▾</button>' +
          '  </div>' +
          '  <div class="data-table-wrap" style="max-height:200px;overflow:auto;">' +
          '    <table class="data-table compact" style="font-size:11px;">' +
          '      <thead><tr><th style="text-align:left;">Date</th><th style="text-align:left;">Time</th><th style="text-align:left;">Turnstile Gate</th><th style="text-align:left;">Biometric ID#</th><th style="text-align:center;">Status</th></tr></thead>' +
          '      <tbody>' +
          (attLogs.length === 0
            ? '<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--text-muted);"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" style="display:block;margin:0 auto 6px;opacity:0.55;"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>No attendance check-ins recorded for filter.</td></tr>'
            : attLogs
                .map(function (l) {
                  return '<tr><td class="font-mono">' + esc(l.date) + '</td><td class="font-mono">' + esc(l.time) + '</td><td>' + esc(l.gate) + '</td><td class="font-mono">' + esc(l.bioId) + '</td><td style="text-align:center;"><span class="status-badge ' + (l.status === 'GRANTED' ? 'active' : 'blocked') + '">' + esc(l.status) + '</span></td></tr>';
                })
                .join('')) +
          '      </tbody>' +
          '    </table>' +
          '  </div>' +
          '</div>'
        : '') +
      '  </div>' +
      '</form>';

    els.actionModal.innerHTML =
      '<div class="modal-box wide">' +
      '  <div class="modal-head">' +
      '    <div style="display:flex;align-items:center;gap:10px;"><h2 style="font-size:16px;font-weight:600;">Customer</h2><span style="font-size:12px;color:#7fe3f0;">· ' + esc(d.code + (d.name ? ' — ' + d.name : ' (New Registration)')) + '</span></div>' +
      '    <button type="button" id="x-cp-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      bodyHtml +
      '  <div class="modal-footer">' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      '      <button type="button" id="cancel-cp-modal" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
      (isEdit ? '<button type="button" id="delete-cp-btn" class="btn-danger-soft">Delete</button>' : '') +
      '    </div>' +
      '    <button type="submit" form="cp-form" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">' + (isEdit ? 'Apply Changes' : 'Create') + '</button>' +
      '  </div>' +
      '</div>';

    els.actionModal.classList.remove('hidden');

    const closeCp = function () {
      stopCameraStream();
      els.actionModal.classList.add('hidden');
      state.customerProfile = null;
      state.activeModal = null;
    };

    const xBtn = document.getElementById('x-cp-modal');
    if (xBtn) xBtn.onclick = closeCp;
    const cBtn = document.getElementById('cancel-cp-modal');
    if (cBtn) cBtn.onclick = closeCp;
    els.actionModal.onclick = function (e) {
      if (e.target === els.actionModal) closeCp();
    };

    const pkgInput = document.getElementById('cp-pkg-amt');
    const paidInput = document.getElementById('cp-paid-amt');
    const balInput = document.getElementById('cp-balance');
    const recalcBal = function () {
      if (pkgInput instanceof HTMLInputElement && paidInput instanceof HTMLInputElement && balInput instanceof HTMLInputElement) {
        balInput.value = String(Math.max(0, (Number(pkgInput.value) || 0) - (Number(paidInput.value) || 0)));
      }
    };
    if (pkgInput) pkgInput.oninput = recalcBal;
    if (paidInput) paidInput.oninput = recalcBal;

    const expIsoInput = document.getElementById('cp-expiry-iso');
    if (expIsoInput instanceof HTMLInputElement) {
      expIsoInput.onchange = function () {
        const ro = document.getElementById('cp-expiry-readout');
        if (ro && expIsoInput.value) ro.textContent = toDisplayDate(expIsoInput.value);
      };
    }

    els.actionModal.querySelectorAll('[data-cp-act]').forEach(function (btn) {
      btn.onclick = function () {
        syncCustomerDraftFromInputs();
        const act = btn.getAttribute('data-cp-act');
        if (act === 'receipt') {
          const custInvs = findCustomerInvoices(d);
          openInvoiceReceiptModal(custInvs.length ? custInvs[0].id : null, d);
        } else if (act === 'transactions') {
          openTransactionsModal(d);
        } else if (act === 'freezing') {
          openFreezingModal(d);
        } else if (act === 'refund') {
          openInvoiceReturnModal(d);
        }
      };
    });

    const blockBioBtn = document.getElementById('cp-block-bio-btn');
    if (blockBioBtn) {
      blockBioBtn.onclick = function () {
        syncCustomerDraftFromInputs();
        d.biometricBlocked = true;
        renderCustomerProfileModal();
        showToast('Biometric access blocked for ' + (d.name || d.code) + '.');
      };
    }
    const openBioBtn = document.getElementById('cp-open-bio-btn');
    if (openBioBtn) {
      openBioBtn.onclick = function () {
        syncCustomerDraftFromInputs();
        d.biometricBlocked = false;
        renderCustomerProfileModal();
        showToast('Biometric access opened for ' + (d.name || d.code) + '.');
      };
    }

    els.actionModal.querySelectorAll('[data-cp-acc]').forEach(function (btn) {
      btn.onclick = function () {
        syncCustomerDraftFromInputs();
        const key = btn.getAttribute('data-cp-acc');
        if (key === 'camera' && cp.accordions.camera) stopCameraStream();
        cp.accordions[key] = !cp.accordions[key];
        renderCustomerProfileModal();
      };
    });

    const photoInput = document.getElementById('cp-photo-file');
    if (photoInput instanceof HTMLInputElement) {
      photoInput.onchange = function () {
        const file = photoInput.files && photoInput.files[0];
        if (!file) return;
        handleImageFile(file, function (dataUrl) {
          syncCustomerDraftFromInputs();
          d.avatar = dataUrl;
          renderCustomerProfileModal();
          showToast('Customer photo uploaded.');
        });
      };
    }

    const dlBtn = document.getElementById('cp-photo-download');
    if (dlBtn) {
      dlBtn.onclick = function () {
        if (!d.avatar) {
          showToast('No saved customer photo to download.');
          return;
        }
        const a = document.createElement('a');
        a.href = d.avatar;
        a.download = (d.code || 'customer') + '-photo.jpg';
        a.click();
      };
    }

    const rmPhotoBtn = document.getElementById('cp-photo-remove');
    if (rmPhotoBtn) {
      rmPhotoBtn.onclick = function () {
        syncCustomerDraftFromInputs();
        d.avatar = '';
        renderCustomerProfileModal();
      };
    }

    const startCamera = function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast('Live camera API is unavailable in this browser.');
        return;
      }
      stopCameraStream();
      navigator.mediaDevices
        .getUserMedia({ video: { facingMode: state.cameraFacingMode }, audio: false })
        .then(function (stream) {
          state.cameraStream = stream;
          const vid = document.getElementById('cp-camera-video');
          if (vid instanceof HTMLVideoElement) {
            vid.srcObject = stream;
          }
          showToast('Live camera started.');
        })
        .catch(function () {
          showToast('Camera permission denied or no camera device detected.');
        });
    };

    const camStart = document.getElementById('cp-cam-start');
    if (camStart) camStart.onclick = startCamera;
    const camSwitch = document.getElementById('cp-cam-switch');
    if (camSwitch) {
      camSwitch.onclick = function () {
        state.cameraFacingMode = state.cameraFacingMode === 'user' ? 'environment' : 'user';
        startCamera();
      };
    }
    const camCapture = document.getElementById('cp-cam-capture');
    if (camCapture) {
      camCapture.onclick = function () {
        const vid = document.getElementById('cp-camera-video');
        if (!(vid instanceof HTMLVideoElement) || !vid.videoWidth) {
          showToast('Start live camera first to capture a photo.');
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = vid.videoWidth;
        canvas.height = vid.videoHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
          syncCustomerDraftFromInputs();
          d.avatar = canvas.toDataURL('image/jpeg', 0.88);
          stopCameraStream();
          renderCustomerProfileModal();
          showToast('Captured photo saved to customer profile.');
        }
      };
    }
    const camStop = document.getElementById('cp-cam-stop');
    if (camStop) {
      camStop.onclick = function () {
        stopCameraStream();
        showToast('Camera stopped.');
      };
    }

    const attMonth = document.getElementById('cp-att-month');
    if (attMonth instanceof HTMLSelectElement) {
      attMonth.onchange = function () {
        syncCustomerDraftFromInputs();
        cp.attMonth = attMonth.value;
        renderCustomerProfileModal();
      };
    }
    const attGo = document.getElementById('cp-att-go');
    if (attGo) {
      attGo.onclick = function () {
        syncCustomerDraftFromInputs();
        cp.attSearch = valOf('cp-att-search');
        renderCustomerProfileModal();
      };
    }
    const attExport = document.getElementById('cp-att-export');
    if (attExport) {
      attExport.onclick = function () {
        showToast('Attendance log exported for ' + (d.name || d.code) + '.');
      };
    }

    const delBtn = document.getElementById('delete-cp-btn');
    if (delBtn && isEdit) {
      delBtn.onclick = function () {
        const nextList = (state.customers || []).filter(function (c) { return c.id !== cp.id; });
        closeCp();
        commitCustomers(nextList);
        showToast('Customer record deleted.');
      };
    }

    const cpForm = document.getElementById('cp-form');
    if (cpForm) {
      cpForm.onsubmit = function (e) {
        e.preventDefault();
        syncCustomerDraftFromInputs();
        if (!d.code || !d.name || !d.mobile || !d.qid) {
          showToast('Code#, Name, Mobile, and QID/Passport are required.');
          return;
        }
        const payload = Object.assign({}, d, { id: isEdit ? cp.id : 'cust-' + Date.now() });
        const nextList = isEdit
          ? (state.customers || []).map(function (c) { return c.id === cp.id ? payload : c; })
          : [payload].concat(state.customers || []);
        closeCp();
        commitCustomers(nextList);
        showToast('Customer ' + (isEdit ? 'updated.' : 'created.'));
      };
    }
  }

  function findCustomerInvoices(customer) {
    if (!customer) return [];
    const code = String(customer.code || '').toUpperCase();
    const name = String(customer.name || '').toUpperCase();
    return (state.invoices || []).filter(function (inv) {
      return (code && String(inv.customerCode || '').toUpperCase() === code) || (name && String(inv.customerName || '').toUpperCase() === name);
    });
  }

  function commitInvoices(nextList) {
    state.invoices = D.saveInvoicesData(nextList);
    if (state.drilldown) renderDrilldownModal();
    if (state.activeNav === 'tx-receipt') renderMainViewport();
    if (state.txListModal) renderTransactionsModal();
  }

  function nextInvoiceNumbers(docType) {
    const prefix = docType === 'CASH' ? 'CA-0010-26-' : 'BT-0010-26-';
    const seqs = (state.invoices || []).map(function (inv) {
      const m = /(\d+)$/.exec(String(inv.docNo || ''));
      return m ? Number(m[1]) : 3682;
    });
    const rNums = (state.invoices || []).map(function (inv) {
      return Number(inv.invoiceNo) || 11525;
    });
    const nextSeq = (seqs.length ? Math.max.apply(null, seqs) : 3682) + 1;
    const nextRec = (rNums.length ? Math.max.apply(null, rNums) : 11525) + 1;
    return {
      docNo: prefix + String(nextSeq).padStart(6, '0'),
      invoiceNo: String(nextRec),
    };
  }

  function calcPkgExpiry(startDisplay, unit, qty, freeMonth) {
    const u = String(unit || 'MONTH').toUpperCase();
    const q = Math.max(0, Number(qty) || 0);
    const fm = Math.max(0, Number(freeMonth) || 0);
    if (u === 'DAYS') {
      return addDaysToDisplayDate(startDisplay, q + fm * 30);
    }
    const iso = toIsoDate(startDisplay) || '2026-12-13';
    const parts = iso.split('-').map(Number);
    const dt = new Date(Date.UTC(parts[0], parts[1] - 1 + q + fm, parts[2]));
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const day = String(dt.getUTCDate()).padStart(2, '0');
    return toDisplayDate(y + '-' + m + '-' + day);
  }

  function openInvoiceReceiptModal(invoiceId, presetCustomer) {
    const branch = getBranch();
    const existing = invoiceId ? (state.invoices || []).find(function (inv) { return inv.id === invoiceId; }) : null;
    const defaultPkg = (state.masters.packages && state.masters.packages[0]) || { itemDescription: '2 MONTH SPECIAL OFFER-350', unit: 'MONTH', period: 2, rate: 350 };
    const cust = presetCustomer || (existing ? (state.customers || []).find(function (c) { return c.code === existing.customerCode; }) : (state.customers && state.customers[0])) || { code: 'EG-09467', name: 'ABED AZEZ', branch: branch.branch };
    const nums = nextInvoiceNumbers('BANK');

    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : {
          id: '',
          date: '13-DEC-2026',
          docNo: nums.docNo,
          invoiceNo: nums.invoiceNo,
          transaction: 'BANK',
          renewal: 'NEW',
          branch: cust.branch || branch.branch || 'Wukair',
          department: 'GENERAL',
          customerCode: cust.code || '',
          customerName: cust.name || '',
          trainer: cust.trainer && cust.trainer !== 'N/A' ? cust.trainer : '',
          baseDocument: '',
          description: '',
          pkg: defaultPkg.itemDescription,
          startDate: '13-DEC-2026',
          expiryDate: calcPkgExpiry('13-DEC-2026', defaultPkg.unit, defaultPkg.period, 0),
          duration: defaultPkg.period + ' ' + defaultPkg.unit,
          unit: defaultPkg.unit || 'MONTH',
          qty: Number(defaultPkg.period) || 1,
          packageAmount: Number(defaultPkg.rate) || 0,
          discount: 0,
          paidAmount: Number(defaultPkg.rate) || 0,
          balance: 0,
          freeMonth: 0,
          cashier: state.session.name || 'Club Administrator',
        };

    if (!Array.isArray(draft.items) || draft.items.length === 0) {
      draft.items = [
        {
          pkg: draft.pkg || defaultPkg.itemDescription,
          startDate: draft.startDate || draft.date,
          expiryDate: draft.expiryDate || calcPkgExpiry(draft.startDate || draft.date, draft.unit, draft.qty, draft.freeMonth),
          unit: draft.unit || 'MONTH',
          qty: Number(draft.qty) || 1,
          packageAmount: Number(draft.packageAmount) || 0,
          discount: Number(draft.discount) || 0,
          paidAmount: Number(draft.paidAmount) || 0,
          freeMonth: Number(draft.freeMonth) || 0,
        },
      ];
    }

    state.invoiceModal = {
      id: existing ? existing.id : null,
      draft: draft,
    };
    renderInvoiceReceiptModal();
  }

  function syncInvoiceDraftFromInputs() {
    const im = state.invoiceModal;
    if (!im) return;
    const d = im.draft;
    d.docNo = valOf('ir-doc-no').trim() || d.docNo;
    const invDateIso = valOf('ir-date-iso');
    d.date = invDateIso ? toDisplayDate(invDateIso) : d.date;
    d.branch = valOf('ir-branch') || d.branch;
    d.department = valOf('ir-dept') || 'GENERAL';
    d.transaction = valOf('ir-doc-type') || 'BANK';
    d.invoiceNo = valOf('ir-receipt-no').trim() || d.invoiceNo;
    const custCode = valOf('ir-customer');
    const foundCust = (state.customers || []).find(function (c) { return c.code === custCode; });
    if (foundCust) {
      d.customerCode = foundCust.code;
      d.customerName = foundCust.name;
    }
    d.trainer = valOf('ir-trainer') || '';
    d.renewal = valOf('ir-renewal') || 'NEW';
    d.baseDocument = valOf('ir-base-doc').trim();
    d.description = valOf('ir-desc').trim();

    (d.items || []).forEach(function (item, idx) {
      item.pkg = valOf('ir-item-pkg-' + idx) || item.pkg;
      const stIso = valOf('ir-item-start-' + idx);
      if (stIso) item.startDate = toDisplayDate(stIso);
      const exIso = valOf('ir-item-exp-' + idx);
      if (exIso) item.expiryDate = toDisplayDate(exIso);
      item.unit = valOf('ir-item-unit-' + idx) || item.unit;
      item.qty = Math.max(0, Number(valOf('ir-item-qty-' + idx)) || 0);
      item.packageAmount = Math.max(0, Number(valOf('ir-item-amt-' + idx)) || 0);
      item.discount = Math.max(0, Number(valOf('ir-item-disc-' + idx)) || 0);
      item.paidAmount = Math.max(0, Number(valOf('ir-item-paid-' + idx)) || 0);
      item.freeMonth = Math.max(0, Number(valOf('ir-item-free-' + idx)) || 0);
    });
  }

  function summarizeInvoiceDraft(d) {
    const items = Array.isArray(d.items) ? d.items : [];
    const pkgSum = items.reduce(function (a, it) { return a + Number(it.packageAmount || 0); }, 0);
    const discSum = items.reduce(function (a, it) { return a + Number(it.discount || 0); }, 0);
    const netSum = Math.max(0, pkgSum - discSum);
    const paidSum = items.reduce(function (a, it) { return a + Number(it.paidAmount || 0); }, 0);
    const balSum = Math.max(0, netSum - paidSum);
    const first = items[0] || {};
    return Object.assign({}, d, {
      pkg: items.map(function (it) { return it.pkg; }).filter(Boolean).join(' + ') || d.pkg,
      startDate: first.startDate || d.startDate || d.date,
      expiryDate: first.expiryDate || d.expiryDate || d.date,
      unit: first.unit || 'MONTH',
      qty: Number(first.qty) || 1,
      duration: (Number(first.qty) || 1) + ' ' + (first.unit || 'MONTH'),
      period: (String(first.unit || 'MONTH').toUpperCase() === 'DAYS' ? Number(first.qty || 1) : Number(first.qty || 1) * 30),
      packageAmount: pkgSum,
      discount: discSum,
      paidAmount: paidSum,
      balance: balSum,
      freeMonth: Number(first.freeMonth) || 0,
      cashier: d.cashier || state.session.name || 'Club Administrator',
    });
  }

  function renderInvoiceReceiptModal() {
    const im = state.invoiceModal;
    if (!im || !els.secondaryModal) return;
    const d = im.draft;
    const isEdit = Boolean(im.id);
    const cur = state.defaultCurrency;
    const pkgList = (state.masters && Array.isArray(state.masters.packages) ? state.masters.packages : []);
    const trainers = (state.masters && Array.isArray(state.masters.trainers) ? state.masters.trainers : []).map(function (t) { return t.name; });
    const summary = summarizeInvoiceDraft(d);
    const totalPayable = Math.max(0, summary.packageAmount - summary.discount);

    const rowsHtml = (d.items || [])
      .map(function (item, idx) {
        const netAmt = Math.max(0, Number(item.packageAmount || 0) - Number(item.discount || 0));
        const stIso = toIsoDate(item.startDate) || '2026-12-13';
        const exIso = toIsoDate(item.expiryDate) || '2027-02-13';
        const isExpired = exIso && exIso < '2026-12-13';
        return (
          '<tr>' +
          '  <td style="white-space:nowrap;">' +
          '    <div class="font-mono" style="font-weight:700;">' + (idx + 1) + '</div>' +
          '    <span style="font-size:10px;font-weight:600;color:' + (isExpired ? '#dc2626' : '#059669') + ';">' + (isExpired ? '● Expired' : '● Current dates') + '</span>' +
          '  </td>' +
          '  <td style="min-width:210px;">' +
          '    <select id="ir-item-pkg-' + idx + '" data-ir-pkg-idx="' + idx + '" class="form-input" style="height:34px;font-size:11px;">' +
          (pkgList.some(function (p) { return p.itemDescription === item.pkg; }) ? '' : '<option value="' + esc(item.pkg) + '" selected>' + esc(item.pkg) + '</option>') +
          pkgList.map(function (p) { return '<option value="' + esc(p.itemDescription) + '"' + (p.itemDescription === item.pkg ? ' selected' : '') + '>' + esc(p.itemDescription) + '</option>'; }).join('') +
          '    </select>' +
          '  </td>' +
          '  <td><input id="ir-item-start-' + idx + '" data-ir-recalc="' + idx + '" type="date" class="form-input font-mono" style="height:34px;font-size:11px;min-width:128px;" value="' + esc(stIso) + '" /></td>' +
          '  <td><input id="ir-item-exp-' + idx + '" type="date" class="form-input font-mono" style="height:34px;font-size:11px;min-width:128px;" value="' + esc(exIso) + '" /></td>' +
          '  <td><select id="ir-item-unit-' + idx + '" data-ir-recalc="' + idx + '" class="form-input" style="height:34px;font-size:11px;min-width:86px;"><option value="MONTH"' + (item.unit === 'MONTH' ? ' selected' : '') + '>MONTH</option><option value="DAYS"' + (item.unit === 'DAYS' ? ' selected' : '') + '>DAYS</option></select></td>' +
          '  <td><input id="ir-item-qty-' + idx + '" data-ir-recalc="' + idx + '" type="number" min="1" class="form-input font-mono" style="height:34px;font-size:11px;width:68px;text-align:right;" value="' + Number(item.qty || 1) + '" /></td>' +
          '  <td><input id="ir-item-amt-' + idx + '" data-ir-amt="' + idx + '" type="number" step="0.01" min="0" class="form-input font-mono" style="height:34px;font-size:11px;width:88px;text-align:right;" value="' + Number(item.packageAmount || 0) + '" /></td>' +
          '  <td><input id="ir-item-disc-' + idx + '" data-ir-amt="' + idx + '" type="number" step="0.01" min="0" class="form-input font-mono" style="height:34px;font-size:11px;width:78px;text-align:right;" value="' + Number(item.discount || 0) + '" /></td>' +
          '  <td class="font-mono tabular-nums" id="ir-item-net-' + idx + '" style="text-align:right;font-weight:600;">' + netAmt.toFixed(2) + '</td>' +
          '  <td><input id="ir-item-paid-' + idx + '" data-ir-paid="' + idx + '" type="number" step="0.01" min="0" class="form-input font-mono" style="height:34px;font-size:11px;width:88px;text-align:right;background:rgba(16,185,129,0.08);" value="' + Number(item.paidAmount || 0).toFixed(2) + '" /></td>' +
          '  <td><input id="ir-item-free-' + idx + '" data-ir-recalc="' + idx + '" type="number" min="0" class="form-input font-mono" style="height:34px;font-size:11px;width:64px;text-align:right;" value="' + Number(item.freeMonth || 0) + '" /></td>' +
          '  <td style="text-align:center;"><button type="button" class="btn-danger-soft" data-ir-del-row="' + idx + '" style="height:28px;padding:0 8px;" title="Remove row">🗑</button></td>' +
          '</tr>'
        );
      })
      .join('');

    els.secondaryModal.innerHTML =
      '<div class="modal-box wide">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Invoice Receipt</h2>' +
      '    <button type="button" id="x-ir-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="inv-topbar">' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      '      <button type="button" id="ir-cancel-btn" class="cust-act-btn">✕ Cancel</button>' +
      (isEdit ? '<button type="button" id="ir-new-btn" class="cust-act-btn slate">+ New invoice</button>' : '') +
      '    </div>' +
      '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
      '      <button type="button" id="ir-print-btn" class="cust-act-btn">⎙ Print 1</button>' +
      (isEdit ? '<button type="button" id="ir-delete-btn" class="btn-danger-soft" style="height:32px;">🗑 Delete invoice</button>' : '') +
      '      <button type="submit" form="ir-form" class="btn-primary" style="width:auto;height:32px;padding:0 16px;font-size:12px;">' + (isEdit ? 'Apply changes' : 'Create invoice') + '</button>' +
      '    </div>' +
      '  </div>' +
      '  <form id="ir-form" class="modal-body">' +
      '    <div class="inv-section-card">' +
      '      <div class="inv-section-head">' +
      '        <div style="font-weight:700;font-size:13px;color:var(--text-primary);">Invoice details</div>' +
      '        <span class="inv-badge-existing">' + (isEdit ? 'Existing invoice' : 'New invoice') + '</span>' +
      '      </div>' +
      '      <div class="inv-details-grid">' +
      '        <div><label class="field-label" for="ir-doc-no">Document number<span class="required-mark">*</span></label><input id="ir-doc-no" required type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(d.docNo) + '" /></div>' +
      '        <div><label class="field-label" for="ir-date-iso">Invoice date<span class="required-mark">*</span></label><input id="ir-date-iso" required type="date" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(toIsoDate(d.date) || '2026-12-13') + '" /></div>' +
      '        <div><label class="field-label" for="ir-branch">Branch<span class="required-mark">*</span></label><select id="ir-branch" class="form-input" style="height:36px;font-size:12px;">' +
      D.FITMATE_BRANCHES.map(function (b) { return '<option value="' + esc(b.branch) + '"' + (String(d.branch || '').toLowerCase() === b.branch.toLowerCase() ? ' selected' : '') + '>' + esc(b.branch.toUpperCase()) + '</option>'; }).join('') +
      '        </select></div>' +
      '        <div><label class="field-label" for="ir-dept">Department<span class="required-mark">*</span></label><select id="ir-dept" class="form-input" style="height:36px;font-size:12px;"><option value="GENERAL"' + (d.department === 'GENERAL' ? ' selected' : '') + '>GENERAL</option><option value="PERSONAL TRAINING"' + (d.department === 'PERSONAL TRAINING' ? ' selected' : '') + '>PERSONAL TRAINING</option></select></div>' +
      '        <div><label class="field-label" for="ir-doc-type">Document type<span class="required-mark">*</span></label><select id="ir-doc-type" class="form-input" style="height:36px;font-size:12px;">' +
      ['BANK', 'CASH', 'BANK TRANSFER', 'CARD'].map(function (t) { return '<option value="' + t + '"' + (d.transaction === t ? ' selected' : '') + '>' + t + '</option>'; }).join('') +
      '        </select></div>' +
      '        <div><label class="field-label" for="ir-receipt-no">Receipt number</label><input id="ir-receipt-no" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(d.invoiceNo || '') + '" /></div>' +
      '        <div style="grid-column:span 2;"><label class="field-label" for="ir-customer">Customer<span class="required-mark">*</span></label><select id="ir-customer" class="form-input" style="height:36px;font-size:12px;">' +
      (state.customers || []).map(function (c) { return '<option value="' + esc(c.code) + '"' + (c.code === d.customerCode ? ' selected' : '') + '>' + esc(c.code + '-' + c.name) + '</option>'; }).join('') +
      '        </select></div>' +
      '        <div><label class="field-label" for="ir-trainer">Trainer</label><select id="ir-trainer" class="form-input" style="height:36px;font-size:12px;"><option value="">— None —</option>' +
      trainers.map(function (tn) { return '<option value="' + esc(tn) + '"' + (String(d.trainer || '').toUpperCase() === tn.toUpperCase() ? ' selected' : '') + '>' + esc(tn) + '</option>'; }).join('') +
      '        </select></div>' +
      '        <div><label class="field-label" for="ir-renewal">Renewal<span class="required-mark">*</span></label><select id="ir-renewal" class="form-input" style="height:36px;font-size:12px;"><option value="NEW"' + (d.renewal === 'NEW' ? ' selected' : '') + '>No (New)</option><option value="RENEWAL"' + (d.renewal === 'RENEWAL' ? ' selected' : '') + '>Yes (Renewal)</option></select></div>' +
      '        <div style="grid-column:span 2;"><label class="field-label" for="ir-base-doc">Base document</label><input id="ir-base-doc" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(d.baseDocument || '') + '" /></div>' +
      '      </div>' +
      '      <div style="margin-top:12px;"><label class="field-label" for="ir-desc">Description</label><textarea id="ir-desc" class="form-textarea" style="min-height:54px;" placeholder="Optional receipt or offer notes...">' + esc(d.description || '') + '</textarea></div>' +
      '    </div>' +

      '    <div class="inv-section-card purple">' +
      '      <div class="inv-section-head">' +
      '        <div><div style="font-weight:700;font-size:13px;color:var(--text-primary);">Packages</div><div style="font-size:11px;color:var(--text-muted);">' + (d.items || []).length + ' package line(s)</div></div>' +
      '        <button type="button" id="ir-add-pkg-btn" class="cust-act-btn slate">+ Add package</button>' +
      '      </div>' +
      '      <div class="data-table-wrap" style="overflow-x:auto;">' +
      '        <table class="data-table compact" style="font-size:11px;">' +
      '          <thead><tr>' +
      '            <th style="text-align:left;">Line / Status</th>' +
      '            <th style="text-align:left;">Package</th>' +
      '            <th style="text-align:left;">Start Date</th>' +
      '            <th style="text-align:left;">Expiry Date</th>' +
      '            <th style="text-align:left;">Unit</th>' +
      '            <th style="text-align:right;">Qty</th>' +
      '            <th style="text-align:right;">Package Amt</th>' +
      '            <th style="text-align:right;">Discount</th>' +
      '            <th style="text-align:right;">Amount</th>' +
      '            <th style="text-align:right;">Paid Total</th>' +
      '            <th style="text-align:right;">Free Month</th>' +
      '            <th style="text-align:center;">Actions</th>' +
      '          </tr></thead>' +
      '          <tbody>' + rowsHtml + '</tbody>' +
      '        </table>' +
      '      </div>' +
      '      <div class="inv-packages-footer">' +
      '        <div style="font-size:11px;color:var(--text-muted);display:flex;gap:12px;"><span style="color:#059669;">● Current dates</span><span style="color:#dc2626;">● Expired</span></div>' +
      '        <div class="inv-total-payable">' +
      '          <span>Total payable</span>' +
      '          <strong id="ir-total-payable">' + totalPayable.toFixed(2) + '</strong>' +
      '          <span>' + esc(cur) + ' · Paid: <span id="ir-total-paid" class="font-mono">' + summary.paidAmount.toFixed(2) + '</span> · Bal: <span id="ir-total-bal" class="font-mono">' + summary.balance.toFixed(2) + '</span></span>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '  </form>' +
      '</div>';

    els.secondaryModal.classList.remove('hidden');

    const closeIr = function () {
      els.secondaryModal.classList.add('hidden');
      state.invoiceModal = null;
    };
    const xBtn = document.getElementById('x-ir-modal');
    if (xBtn) xBtn.onclick = closeIr;
    const cancelBtn = document.getElementById('ir-cancel-btn');
    if (cancelBtn) cancelBtn.onclick = closeIr;
    els.secondaryModal.onclick = function (e) {
      if (e.target === els.secondaryModal) closeIr();
    };

    const newBtn = document.getElementById('ir-new-btn');
    if (newBtn) {
      newBtn.onclick = function () {
        const cust = (state.customers || []).find(function (c) { return c.code === d.customerCode; }) || null;
        openInvoiceReceiptModal(null, cust);
      };
    }

    const printBtn = document.getElementById('ir-print-btn');
    if (printBtn) {
      printBtn.onclick = function () {
        syncInvoiceDraftFromInputs();
        openReceiptPrintModal(summarizeInvoiceDraft(d));
      };
    }

    const updateTotalsLive = function () {
      syncInvoiceDraftFromInputs();
      const s = summarizeInvoiceDraft(d);
      (d.items || []).forEach(function (it, idx) {
        const netEl = document.getElementById('ir-item-net-' + idx);
        if (netEl) netEl.textContent = Math.max(0, Number(it.packageAmount || 0) - Number(it.discount || 0)).toFixed(2);
      });
      const tp = document.getElementById('ir-total-payable');
      if (tp) tp.textContent = Math.max(0, s.packageAmount - s.discount).toFixed(2);
      const tpd = document.getElementById('ir-total-paid');
      if (tpd) tpd.textContent = s.paidAmount.toFixed(2);
      const tbl = document.getElementById('ir-total-bal');
      if (tbl) tbl.textContent = s.balance.toFixed(2);
    };

    els.secondaryModal.querySelectorAll('[data-ir-pkg-idx]').forEach(function (sel) {
      sel.onchange = function () {
        syncInvoiceDraftFromInputs();
        const idx = Number(sel.getAttribute('data-ir-pkg-idx'));
        const item = d.items[idx];
        const found = pkgList.find(function (p) { return p.itemDescription === item.pkg; });
        if (found && item) {
          item.unit = found.unit || 'MONTH';
          item.qty = Number(found.period) || 1;
          item.packageAmount = Number(found.rate) || 0;
          item.paidAmount = Math.max(0, item.packageAmount - Number(item.discount || 0));
          item.expiryDate = calcPkgExpiry(item.startDate, item.unit, item.qty, item.freeMonth);
          renderInvoiceReceiptModal();
        }
      };
    });

    els.secondaryModal.querySelectorAll('[data-ir-recalc]').forEach(function (el) {
      el.onchange = function () {
        syncInvoiceDraftFromInputs();
        const idx = Number(el.getAttribute('data-ir-recalc'));
        const item = d.items[idx];
        if (item) {
          item.expiryDate = calcPkgExpiry(item.startDate, item.unit, item.qty, item.freeMonth);
          renderInvoiceReceiptModal();
        }
      };
    });

    els.secondaryModal.querySelectorAll('[data-ir-amt], [data-ir-paid]').forEach(function (el) {
      el.oninput = updateTotalsLive;
    });

    els.secondaryModal.querySelectorAll('[data-ir-del-row]').forEach(function (btn) {
      btn.onclick = function () {
        syncInvoiceDraftFromInputs();
        const idx = Number(btn.getAttribute('data-ir-del-row'));
        if (d.items.length <= 1) {
          showToast('Invoice must have at least 1 package line.');
          return;
        }
        d.items.splice(idx, 1);
        renderInvoiceReceiptModal();
      };
    });

    const addPkgBtn = document.getElementById('ir-add-pkg-btn');
    if (addPkgBtn) {
      addPkgBtn.onclick = function () {
        syncInvoiceDraftFromInputs();
        const fallbackPkg = pkgList[0] || { itemDescription: 'PER DAY 30', unit: 'DAYS', period: 1, rate: 30 };
        d.items.push({
          pkg: fallbackPkg.itemDescription,
          startDate: d.date,
          expiryDate: calcPkgExpiry(d.date, fallbackPkg.unit, fallbackPkg.period, 0),
          unit: fallbackPkg.unit || 'MONTH',
          qty: Number(fallbackPkg.period) || 1,
          packageAmount: Number(fallbackPkg.rate) || 0,
          discount: 0,
          paidAmount: Number(fallbackPkg.rate) || 0,
          freeMonth: 0,
        });
        renderInvoiceReceiptModal();
      };
    }

    const delBtn = document.getElementById('ir-delete-btn');
    if (delBtn && isEdit) {
      delBtn.onclick = function () {
        const nextInvs = (state.invoices || []).filter(function (inv) { return inv.id !== im.id; });
        closeIr();
        commitInvoices(nextInvs);
        showToast('Invoice deleted.');
      };
    }

    const irForm = document.getElementById('ir-form');
    if (irForm) {
      irForm.onsubmit = function (e) {
        e.preventDefault();
        syncInvoiceDraftFromInputs();
        const savedPayload = summarizeInvoiceDraft(d);
        savedPayload.id = isEdit ? im.id : 'inv-' + Date.now();
        const nextInvs = isEdit
          ? (state.invoices || []).map(function (inv) { return inv.id === im.id ? savedPayload : inv; })
          : [savedPayload].concat(state.invoices || []);

        // Sync customer record balances and expiry
        const updatedCustomers = (state.customers || []).map(function (c) {
          if (c.code !== savedPayload.customerCode) return c;
          return Object.assign({}, c, {
            packageAmount: savedPayload.packageAmount,
            paidAmount: savedPayload.paidAmount,
            balance: savedPayload.balance,
            expiryDate: savedPayload.expiryDate,
            trainer: savedPayload.trainer ? savedPayload.trainer : c.trainer,
          });
        });
        state.customers = D.saveCustomersData(updatedCustomers);
        if (state.customerProfile && state.customerProfile.draft.code === savedPayload.customerCode) {
          Object.assign(state.customerProfile.draft, {
            packageAmount: savedPayload.packageAmount,
            paidAmount: savedPayload.paidAmount,
            balance: savedPayload.balance,
            expiryDate: savedPayload.expiryDate,
            trainer: savedPayload.trainer ? savedPayload.trainer : state.customerProfile.draft.trainer,
          });
          renderCustomerProfileModal();
        }
        closeIr();
        commitInvoices(nextInvs);
        showToast('Invoice receipt ' + savedPayload.docNo + ' saved.');
      };
    }
  }

  function openReceiptPrintModal(inv) {
    if (!els.printModal || !inv) return;
    const branch = getBranch();
    const cur = state.defaultCurrency;
    const cust = (state.customers || []).find(function (c) { return c.code === inv.customerCode; }) || {};
    const docTypeUpper = String(inv.transaction || 'CASH').toUpperCase();
    const receiptTitle = docTypeUpper + ' RECEIPT';
    const planAmt = Number(inv.packageAmount || 0);
    const regFee = 0;
    const disc = Number(inv.discount || 0);
    const totalAmt = Math.max(0, planAmt + regFee - disc);
    const paidAmt = Number(inv.paidAmount || 0);
    const balAmt = Math.max(0, totalAmt - paidAmt);
    const isCash = docTypeUpper === 'CASH';
    const cashPaid = isCash ? paidAmt : 0;
    const cardPaid = isCash ? 0 : paidAmt;

    els.printModal.innerHTML =
      '<div class="modal-box wide">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Receipt Print</h2>' +
      '    <button type="button" id="x-rp-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="receipt-print-wrap">' +
      '    <div class="no-print" style="max-width:860px;margin:0 auto 12px;display:flex;justify-content:flex-end;">' +
      '      <button type="button" id="rp-print-btn" class="cust-act-btn slate" style="height:36px;padding:0 18px;border-radius:9999px;">⎙ Print</button>' +
      '    </div>' +
      '    <div class="receipt-print-sheet">' +
      '      <div class="rp-header-grid">' +
      '        <div class="rp-logo-box">' +
      '          <img src="/assets/aistudio/nexilo-logo_7004142c.png" alt="Nexilo" referrerpolicy="no-referrer" />' +
      '          <span style="font-size:9px;font-weight:700;letter-spacing:0.12em;margin-top:4px;color:#2dd4bf;">FITMATE</span>' +
      '        </div>' +
      '        <div style="text-align:center;">' +
      '          <div style="font-size:20px;font-weight:700;letter-spacing:0.03em;color:#111827;">' + esc((branch.company || 'EAGLE FITNESS').toUpperCase()) + ' — ' + esc((inv.branch || branch.branch || 'WUKAIR').toUpperCase()) + '</div>' +
      '          <div style="font-size:12px;color:#374151;margin-top:2px;">Al Mashaf Plaza, Building No. 18, Zone No. 91, DOHA - QATAR</div>' +
      '          <div style="font-size:12px;color:#374151;">Tel: 44696827, Mob: 77720781</div>' +
      '        </div>' +
      '        <div></div>' +
      '      </div>' +

      '      <div class="rp-section-title">' + esc(receiptTitle) + '</div>' +

      '      <div class="rp-meta-cols">' +
      '        <table class="rp-box-table">' +
      '          <tr><td class="rp-lbl">Member ID</td><td>' + esc(inv.customerCode || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Name</td><td>' + esc(inv.customerName || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Mobile No</td><td>' + esc(cust.mobile || '—') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Email</td><td>' + esc(cust.email || '') + '</td></tr>' +
      '        </table>' +
      '        <table class="rp-box-table">' +
      '          <tr><td class="rp-lbl">Date</td><td>' + esc(inv.date || '') + '</td><td class="rp-lbl" style="width:92px;">Receipt No</td><td>' + esc(inv.docNo || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Start Date</td><td colspan="3">' + esc(inv.startDate || inv.date || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">End Date</td><td colspan="3">' + esc(inv.expiryDate || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Cashier</td><td colspan="3">' + esc(inv.cashier || state.session.name || '') + '</td></tr>' +
      '        </table>' +
      '      </div>' +

      '      <div class="rp-section-title">PACKAGE DETAILS</div>' +
      '      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:8px;font-size:12px;">' +
      '        <div>' +
      '          <div><strong style="display:inline-block;width:110px;">Package Name</strong>: &nbsp;' + esc(inv.pkg || '') + '</div>' +
      '          <div><strong style="display:inline-block;width:110px;">Offer Name</strong>: &nbsp;' + esc(inv.renewal === 'RENEWAL' ? 'Renewal Offer' : '') + '</div>' +
      '        </div>' +
      '        <div>' +
      '          <div><strong style="display:inline-block;width:70px;">Notes</strong>: &nbsp;' + esc(inv.description || inv.duration || '') + '</div>' +
      '        </div>' +
      '      </div>' +

      '      <table class="rp-pricing-table">' +
      '        <thead><tr><th>Plan Amount</th><th>Registration Fee</th><th>Discount</th><th>Total Amount</th></tr></thead>' +
      '        <tbody><tr><td>' + planAmt.toFixed(2) + '</td><td>' + regFee.toFixed(2) + '</td><td>' + disc.toFixed(2) + '</td><td>' + totalAmt.toFixed(2) + '</td></tr></tbody>' +
      '      </table>' +

      '      <div class="rp-pay-grid">' +
      '        <table class="rp-pay-table">' +
      '          <tr><td>Cash Paid ' + esc(cur) + '</td><td>' + cashPaid.toFixed(2) + '</td></tr>' +
      '          <tr><td>Card Paid ' + esc(cur) + '</td><td>' + cardPaid.toFixed(2) + '</td></tr>' +
      '          <tr><td>Total Paid ' + esc(cur) + '</td><td>' + paidAmt.toFixed(2) + '</td></tr>' +
      '          <tr><td>Balance ' + esc(cur) + '</td><td>' + balAmt.toFixed(2) + '</td></tr>' +
      '        </table>' +
      '      </div>' +

      '      <div class="rp-rules">' +
      '        <h4>GENERAL GYM RULES</h4>' +
      '        <ul>' +
      '          <li>* Gym management will not be responsible for loss or damage to any personal property of the Member.</li>' +
      '          <li>* All members must carry and present their GYM membership card to avail locker facility.</li>' +
      '          <li>* Locker keys must be returned to reception before leaving the Gym. Any loss of locker key will be members responsibility.</li>' +
      '          <li>* Member shall pay for any loss or damage to property occurred by them.</li>' +
      '          <li>* Member utilize all equipment at their own risk. Member should be aware of their personal fitness limits.</li>' +
      '          <li>* Do not drop the weights on the floor. Any damages will not be entertained.</li>' +
      '          <li>* Only water can be carried with you during the workout. No food items will be allowed inside the Gym.</li>' +
      '          <li>* Gym management will not be responsible for the damage or loss of any personal property.</li>' +
      '          <li>* Children below the age of 16 are not allowed to enter the Gym anytime.</li>' +
      '        </ul>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.printModal.classList.remove('hidden');

    const closeRp = function () {
      els.printModal.classList.add('hidden');
    };
    const xBtn = document.getElementById('x-rp-modal');
    if (xBtn) xBtn.onclick = closeRp;
    els.printModal.onclick = function (e) {
      if (e.target === els.printModal) closeRp();
    };
    const printBtn = document.getElementById('rp-print-btn');
    if (printBtn) {
      printBtn.onclick = function () {
        window.print();
      };
    }
  }

  function commitPettyCash(nextList) {
    state.pettyCash = D.savePettyCashData(nextList);
    if (state.activeNav === 'tx-petty-cash' || state.activeNav === 'rep-custom') {
      renderMainViewport();
    }
  }

  function nextPettyDocNo() {
    const seqs = (state.pettyCash || []).map(function (v) {
      const m = /(\d+)$/.exec(String(v.docNo || ''));
      return m ? Number(m[1]) : 308;
    });
    const nextSeq = (seqs.length ? Math.max.apply(null, seqs) : 308) + 1;
    return 'PTC\\PC\\26\\' + String(nextSeq).padStart(4, '0');
  }

  function openPettyCashModal(pettyId) {
    const existing = pettyId ? (state.pettyCash || []).find(function (v) { return v.id === pettyId; }) : null;
    const branch = getBranch();
    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : {
          id: '',
          docNo: nextPettyDocNo(),
          docDate: '14-DEC-2026',
          branch: String(branch.branch || 'WUKAIR').toUpperCase(),
          currency: state.defaultCurrency || 'QAR',
          currencyRate: 1,
          account: (D.PETTY_CASH_ACCOUNTS && D.PETTY_CASH_ACCOUNTS[0]) || 'CASH IN HAND',
          department: 'GENERAL',
          paidTo: '',
          description: '',
          narration: '',
          postedBy: (state.session && state.session.email) || 'admin@eaglefitness.com',
          amount: 0,
          items: [
            {
              id: 'item-' + Date.now(),
              account: (D.PETTY_EXPENSE_ACCOUNTS && D.PETTY_EXPENSE_ACCOUNTS[0]) || 'GENERAL EXPENSES-511000012',
              description: '',
              department: 'GENERAL',
              billNo: '',
              amount: 0,
            },
          ],
        };
    if (!Array.isArray(draft.items) || draft.items.length === 0) {
      draft.items = [
        {
          id: 'item-' + Date.now(),
          account: (D.PETTY_EXPENSE_ACCOUNTS && D.PETTY_EXPENSE_ACCOUNTS[0]) || 'GENERAL EXPENSES-511000012',
          description: draft.description || '',
          department: draft.department || 'GENERAL',
          billNo: '',
          amount: Number(draft.amount || 0),
        },
      ];
    }
    state.pettyModal = {
      isEdit: Boolean(existing),
      id: existing ? existing.id : null,
      draft: draft,
      itemSearch: '',
      selectedIds: {},
    };
    renderPettyCashModal();
  }

  function syncPettyDraftFromInputs() {
    const pm = state.pettyModal;
    if (!pm || !els.secondaryModal) return;
    const d = pm.draft;
    const g = function (id) {
      const el = document.getElementById(id);
      return el && 'value' in el ? String(el.value) : '';
    };
    if (document.getElementById('pc-doc-no')) d.docNo = g('pc-doc-no').trim() || d.docNo;
    const dateIso = g('pc-doc-date');
    if (dateIso) d.docDate = toDisplayDate(dateIso);
    if (document.getElementById('pc-branch')) d.branch = g('pc-branch');
    if (document.getElementById('pc-currency')) d.currency = g('pc-currency');
    if (document.getElementById('pc-rate')) d.currencyRate = Math.max(0.01, Number(g('pc-rate')) || 1);
    if (document.getElementById('pc-account')) d.account = g('pc-account');
    if (document.getElementById('pc-dept')) d.department = g('pc-dept');
    if (document.getElementById('pc-paid-to')) d.paidTo = g('pc-paid-to').trim();
    if (document.getElementById('pc-desc')) d.description = g('pc-desc').trim();

    (d.items || []).forEach(function (it, idx) {
      const accEl = els.secondaryModal.querySelector('[data-pc-item-acc="' + idx + '"]');
      const descEl = els.secondaryModal.querySelector('[data-pc-item-desc="' + idx + '"]');
      const deptEl = els.secondaryModal.querySelector('[data-pc-item-dept="' + idx + '"]');
      const billEl = els.secondaryModal.querySelector('[data-pc-item-bill="' + idx + '"]');
      const amtEl = els.secondaryModal.querySelector('[data-pc-item-amt="' + idx + '"]');
      if (accEl && 'value' in accEl) it.account = String(accEl.value);
      if (descEl && 'value' in descEl) it.description = String(descEl.value).trim();
      if (deptEl && 'value' in deptEl) it.department = String(deptEl.value);
      if (billEl && 'value' in billEl) it.billNo = String(billEl.value).trim();
      if (amtEl && 'value' in amtEl) it.amount = Math.max(0, Number(amtEl.value) || 0);
    });

    const total = (d.items || []).reduce(function (sum, it) {
      return sum + Math.max(0, Number(it.amount || 0));
    }, 0);
    d.amount = Number(total.toFixed(2));
    d.narration = d.description || (d.items[0] && d.items[0].description) || d.paidTo || '';
  }

  function renderPettyCashModal() {
    const pm = state.pettyModal;
    if (!pm || !els.secondaryModal) return;
    const d = pm.draft;
    const isEdit = pm.isEdit;
    const cashAccounts = D.PETTY_CASH_ACCOUNTS || ['CASH IN HAND'];
    const expAccounts = D.PETTY_EXPENSE_ACCOUNTS || ['GENERAL EXPENSES-511000012'];
    const depts = D.PETTY_DEPARTMENTS || ['GENERAL'];
    const branchOptions = ['WUKAIR', 'DOHA CENTRAL', 'AL WAKRAH'];
    if (d.branch && branchOptions.indexOf(String(d.branch).toUpperCase()) === -1) {
      branchOptions.unshift(String(d.branch).toUpperCase());
    }
    const currencies = ['QAR', 'USD', 'AED', 'SAR'];

    const qItem = String(pm.itemSearch || '').trim().toLowerCase();
    const totalAmt = (d.items || []).reduce(function (sum, it) {
      return sum + Math.max(0, Number(it.amount || 0));
    }, 0);
    const checkedCount = (d.items || []).filter(function (it) { return Boolean(pm.selectedIds[it.id]); }).length;

    const itemRowsHtml = (d.items || []).map(function (it, idx) {
      const hay = [it.account, it.description, it.department, it.billNo, it.amount].join(' ').toLowerCase();
      const hiddenStyle = qItem && !hay.includes(qItem) ? 'display:none;' : '';
      const isChecked = Boolean(pm.selectedIds[it.id]);
      const accOpts = expAccounts.indexOf(it.account) === -1 ? [it.account].concat(expAccounts) : expAccounts;
      const deptOpts = depts.indexOf(it.department) === -1 ? [it.department].concat(depts) : depts;

      return (
        '<tr data-pc-item-row="' + esc(it.id) + '" data-pc-hay="' + esc(hay) + '" style="' + hiddenStyle + '">' +
        '  <td style="text-align:center;width:36px;"><input type="checkbox" class="rpt-chip-chk" data-pc-item-chk="' + esc(it.id) + '"' + (isChecked ? ' checked' : '') + ' /></td>' +
        '  <td class="font-mono" style="text-align:center;width:54px;color:var(--text-muted);">' + (idx + 1) + '</td>' +
        '  <td style="min-width:210px;"><select class="petty-cell-input" data-pc-item-acc="' + idx + '">' +
        accOpts.map(function (a) { return '<option value="' + esc(a) + '"' + (a === it.account ? ' selected' : '') + '>' + esc(a) + '</option>'; }).join('') +
        '  </select></td>' +
        '  <td style="min-width:210px;"><input type="text" class="petty-cell-input" data-pc-item-desc="' + idx + '" value="' + esc(it.description || '') + '" placeholder="Expense description..." /></td>' +
        '  <td style="min-width:130px;"><select class="petty-cell-input" data-pc-item-dept="' + idx + '">' +
        deptOpts.map(function (dp) { return '<option value="' + esc(dp) + '"' + (dp === it.department ? ' selected' : '') + '>' + esc(dp) + '</option>'; }).join('') +
        '  </select></td>' +
        '  <td style="min-width:110px;"><input type="text" class="petty-cell-input font-mono" data-pc-item-bill="' + idx + '" value="' + esc(it.billNo || '') + '" placeholder="Bill#" /></td>' +
        '  <td style="min-width:120px;"><input type="number" step="0.01" min="0" class="petty-cell-input font-mono" style="text-align:right;" data-pc-item-amt="' + idx + '" value="' + esc(Number(it.amount || 0).toFixed(2)) + '" /></td>' +
        '</tr>'
      );
    }).join('');

    els.secondaryModal.innerHTML =
      '<div class="modal-box wide" style="max-width:1120px;height:auto;max-height:calc(100vh - 32px);">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Petty Cash</h2>' +
      '    <button type="button" id="x-pc-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <form id="pc-form" class="modal-body" style="padding:18px 20px;">' +
      '    <div class="petty-top-row-5">' +
      '      <div><label class="field-label" for="pc-doc-no">Doc#<span class="required-mark">*</span></label><input id="pc-doc-no" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.docNo) + '" /></div>' +
      '      <div><label class="field-label" for="pc-doc-date">Doc Date<span class="required-mark">*</span></label><input id="pc-doc-date" required type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(toIsoDate(d.docDate) || '2026-12-14') + '" /></div>' +
      '      <div><label class="field-label" for="pc-branch">Branch</label><select id="pc-branch" class="form-input" style="height:38px;font-size:12px;">' +
      branchOptions.map(function (b) { return '<option value="' + esc(b) + '"' + (String(d.branch || '').toUpperCase() === b ? ' selected' : '') + '>' + esc(b) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="pc-currency">Currency</label><select id="pc-currency" class="form-input" style="height:38px;font-size:12px;">' +
      currencies.map(function (c) { return '<option value="' + esc(c) + '"' + (d.currency === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="pc-rate">Currency Rate<span class="required-mark">*</span></label><input id="pc-rate" required type="number" step="0.01" min="0.01" class="form-input font-mono" style="height:38px;font-size:12px;text-align:right;" value="' + esc(d.currencyRate || 1) + '" /></div>' +
      '    </div>' +

      '    <div class="petty-row-2">' +
      '      <div><label class="field-label" for="pc-account">Account<span class="required-mark">*</span></label><select id="pc-account" required class="form-input" style="height:38px;font-size:12px;">' +
      cashAccounts.map(function (a) { return '<option value="' + esc(a) + '"' + (d.account === a ? ' selected' : '') + '>' + esc(a) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="pc-dept">Department</label><select id="pc-dept" class="form-input" style="height:38px;font-size:12px;">' +
      depts.map(function (dp) { return '<option value="' + esc(dp) + '"' + (d.department === dp ? ' selected' : '') + '>' + esc(dp) + '</option>'; }).join('') +
      '      </select></div>' +
      '    </div>' +

      '    <div class="petty-row-2">' +
      '      <div><label class="field-label" for="pc-paid-to">Paid To</label><input id="pc-paid-to" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(d.paidTo || '') + '" placeholder="Payee or vendor name..." /></div>' +
      '      <div><label class="field-label" for="pc-desc">Description</label><input id="pc-desc" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(d.description || '') + '" placeholder="Voucher summary / narration..." /></div>' +
      '    </div>' +

      '    <div class="petty-quick-actions">' +
      '      <span style="font-size:11px;color:var(--text-muted);">Posted by: <strong style="color:var(--text-primary);">' + esc(d.postedBy || 'admin@eaglefitness.com') + '</strong></span>' +
      '      <div style="display:flex;align-items:center;gap:8px;">' +
      '        <button type="button" id="pc-sync-desc-btn" class="petty-icon-btn green" title="Copy header Description & Department to all line items">⎘ Fill Rows from Header</button>' +
      '        <button type="button" id="pc-print-btn" class="petty-icon-btn print" title="Print Petty Cash Voucher">⎙ Print Voucher</button>' +
      '      </div>' +
      '    </div>' +

      '    <div class="petty-items-card">' +
      '      <div class="petty-items-toolbar">' +
      '        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
      '          <input type="search" id="pc-item-search" class="search-input" style="width:220px;height:32px;padding-left:12px;font-size:12px;" value="' + esc(pm.itemSearch || '') + '" placeholder="Search: All Text Columns..." />' +
      '          <button type="button" id="pc-delete-items-btn" class="rpt-tool-btn" style="' + (checkedCount === 0 ? 'opacity:0.55;' : 'color:var(--danger);border-color:rgba(220,38,38,0.35);') + '"' + (checkedCount === 0 ? ' disabled' : '') + '>🗑 Delete Items' + (checkedCount > 0 ? ' (' + checkedCount + ')' : '') + '</button>' +
      '          <button type="button" id="pc-add-item-btn" class="rpt-tool-btn">+ Add Items</button>' +
      '        </div>' +
      '        <div style="font-size:12px;color:var(--text-muted);">' +
      '          Items: <strong id="pc-items-count" class="font-mono" style="color:var(--text-primary);">' + (d.items || []).length + '</strong>' +
      '          &nbsp;·&nbsp; Total: <strong id="pc-items-total" class="font-mono tabular-nums" style="color:var(--accent);font-size:13px;">' + esc(d.currency || 'QAR') + ' ' + totalAmt.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong>' +
      '        </div>' +
      '      </div>' +
      '      <div class="data-table-wrap" style="max-height:240px;overflow:auto;">' +
      '        <table class="data-table compact" style="font-size:11.5px;">' +
      '          <thead><tr>' +
      '            <th style="text-align:center;width:36px;"><input type="checkbox" id="pc-select-all" class="rpt-chip-chk"' + ((d.items || []).length > 0 && checkedCount === (d.items || []).length ? ' checked' : '') + ' /></th>' +
      '            <th style="text-align:center;width:54px;">Sl No</th>' +
      '            <th style="text-align:left;">Account</th>' +
      '            <th style="text-align:left;">Description</th>' +
      '            <th style="text-align:left;">Department</th>' +
      '            <th style="text-align:left;">Bill#</th>' +
      '            <th style="text-align:right;">Amount</th>' +
      '          </tr></thead>' +
      '          <tbody>' + itemRowsHtml + '</tbody>' +
      '        </table>' +
      '      </div>' +
      '    </div>' +
      '  </form>' +
      '  <div class="modal-footer">' +
      '    <button type="button" id="pc-cancel-btn" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      (isEdit ? '<button type="button" id="pc-delete-btn" class="btn-danger-soft">Delete</button>' : '') +
      '      <button type="submit" form="pc-form" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">' + (isEdit ? 'Apply Changes' : 'Create') + '</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.secondaryModal.classList.remove('hidden');

    const closePc = function () {
      els.secondaryModal.classList.add('hidden');
      state.pettyModal = null;
    };
    const xBtn = document.getElementById('x-pc-modal');
    if (xBtn) xBtn.onclick = closePc;
    const cancelBtn = document.getElementById('pc-cancel-btn');
    if (cancelBtn) cancelBtn.onclick = closePc;
    els.secondaryModal.onclick = function (e) {
      if (e.target === els.secondaryModal) closePc();
    };

    const refreshLiveTotals = function () {
      let sum = 0;
      els.secondaryModal.querySelectorAll('[data-pc-item-amt]').forEach(function (inp) {
        if (inp instanceof HTMLInputElement) sum += Math.max(0, Number(inp.value) || 0);
      });
      const curSel = document.getElementById('pc-currency');
      const curCode = curSel instanceof HTMLSelectElement ? curSel.value : (d.currency || 'QAR');
      const totEl = document.getElementById('pc-items-total');
      if (totEl) {
        totEl.textContent = curCode + ' ' + sum.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }
    };

    els.secondaryModal.querySelectorAll('[data-pc-item-amt]').forEach(function (inp) {
      if (inp instanceof HTMLInputElement) inp.oninput = refreshLiveTotals;
    });
    const curSelect = document.getElementById('pc-currency');
    if (curSelect) curSelect.onchange = refreshLiveTotals;

    const itemSearchEl = document.getElementById('pc-item-search');
    if (itemSearchEl instanceof HTMLInputElement) {
      itemSearchEl.oninput = function () {
        pm.itemSearch = itemSearchEl.value;
        const fq = pm.itemSearch.trim().toLowerCase();
        els.secondaryModal.querySelectorAll('[data-pc-item-row]').forEach(function (tr) {
          if (!(tr instanceof HTMLElement)) return;
          const acc = tr.querySelector('[data-pc-item-acc]');
          const desc = tr.querySelector('[data-pc-item-desc]');
          const dept = tr.querySelector('[data-pc-item-dept]');
          const bill = tr.querySelector('[data-pc-item-bill]');
          const amt = tr.querySelector('[data-pc-item-amt]');
          const hay = [
            acc && 'value' in acc ? acc.value : '',
            desc && 'value' in desc ? desc.value : '',
            dept && 'value' in dept ? dept.value : '',
            bill && 'value' in bill ? bill.value : '',
            amt && 'value' in amt ? amt.value : '',
          ].join(' ').toLowerCase();
          tr.style.display = !fq || hay.includes(fq) ? '' : 'none';
        });
      };
    }

    const syncDeleteBtnState = function () {
      const cnt = (d.items || []).filter(function (it) { return Boolean(pm.selectedIds[it.id]); }).length;
      const delItemsBtn = document.getElementById('pc-delete-items-btn');
      if (delItemsBtn instanceof HTMLButtonElement) {
        delItemsBtn.disabled = cnt === 0;
        delItemsBtn.style.opacity = cnt === 0 ? '0.55' : '1';
        delItemsBtn.style.color = cnt === 0 ? '' : 'var(--danger)';
        delItemsBtn.style.borderColor = cnt === 0 ? '' : 'rgba(220,38,38,0.35)';
        delItemsBtn.textContent = cnt > 0 ? '🗑 Delete Items (' + cnt + ')' : '🗑 Delete Items';
      }
      const selAll = document.getElementById('pc-select-all');
      if (selAll instanceof HTMLInputElement) {
        selAll.checked = (d.items || []).length > 0 && cnt === (d.items || []).length;
      }
    };

    const selAllChk = document.getElementById('pc-select-all');
    if (selAllChk instanceof HTMLInputElement) {
      selAllChk.onchange = function () {
        const checked = selAllChk.checked;
        (d.items || []).forEach(function (it) { pm.selectedIds[it.id] = checked; });
        els.secondaryModal.querySelectorAll('[data-pc-item-chk]').forEach(function (chk) {
          if (chk instanceof HTMLInputElement) chk.checked = checked;
        });
        syncDeleteBtnState();
      };
    }

    els.secondaryModal.querySelectorAll('[data-pc-item-chk]').forEach(function (chk) {
      if (!(chk instanceof HTMLInputElement)) return;
      chk.onchange = function () {
        const id = chk.getAttribute('data-pc-item-chk');
        pm.selectedIds[id] = chk.checked;
        syncDeleteBtnState();
      };
    });

    const addItemBtn = document.getElementById('pc-add-item-btn');
    if (addItemBtn) {
      addItemBtn.onclick = function () {
        syncPettyDraftFromInputs();
        d.items.push({
          id: 'item-' + Date.now() + '-' + d.items.length,
          account: expAccounts[0] || 'GENERAL EXPENSES-511000012',
          description: d.description || '',
          department: d.department || 'GENERAL',
          billNo: '',
          amount: 0,
        });
        renderPettyCashModal();
      };
    }

    const delItemsBtn = document.getElementById('pc-delete-items-btn');
    if (delItemsBtn) {
      delItemsBtn.onclick = function () {
        syncPettyDraftFromInputs();
        const remaining = (d.items || []).filter(function (it) { return !pm.selectedIds[it.id]; });
        if (remaining.length === 0) {
          showToast('Voucher must keep at least 1 line item.');
          return;
        }
        d.items = remaining;
        pm.selectedIds = {};
        renderPettyCashModal();
      };
    }

    const syncDescBtn = document.getElementById('pc-sync-desc-btn');
    if (syncDescBtn) {
      syncDescBtn.onclick = function () {
        syncPettyDraftFromInputs();
        (d.items || []).forEach(function (it) {
          if (d.description) it.description = d.description;
          if (d.department) it.department = d.department;
        });
        renderPettyCashModal();
        showToast('Applied header description & department to line items.');
      };
    }

    const printBtn = document.getElementById('pc-print-btn');
    if (printBtn) {
      printBtn.onclick = function () {
        syncPettyDraftFromInputs();
        openPettyCashPrintModal(d);
      };
    }

    const delVoucherBtn = document.getElementById('pc-delete-btn');
    if (delVoucherBtn && isEdit) {
      delVoucherBtn.onclick = function () {
        const next = (state.pettyCash || []).filter(function (v) { return v.id !== pm.id; });
        closePc();
        commitPettyCash(next);
        showToast('Petty cash voucher deleted.');
      };
    }

    const pcForm = document.getElementById('pc-form');
    if (pcForm) {
      pcForm.onsubmit = function (e) {
        e.preventDefault();
        syncPettyDraftFromInputs();
        if (!d.docNo || !d.docDate || !d.account) {
          showToast('Doc#, Doc Date, and Account are required.');
          return;
        }
        const saved = Object.assign({}, d, {
          id: isEdit ? pm.id : 'pc-' + Date.now(),
          postedBy: d.postedBy || (state.session && state.session.email) || 'admin@eaglefitness.com',
        });
        const nextList = isEdit
          ? (state.pettyCash || []).map(function (v) { return v.id === pm.id ? saved : v; })
          : [saved].concat(state.pettyCash || []);
        closePc();
        commitPettyCash(nextList);
        showToast('Petty cash voucher ' + saved.docNo + ' saved.');
      };
    }
  }

  function openPettyCashPrintModal(voucher) {
    if (!els.printModal || !voucher) return;
    const branch = getBranch();
    const cur = voucher.currency || state.defaultCurrency || 'QAR';
    const items = Array.isArray(voucher.items) && voucher.items.length > 0
      ? voucher.items
      : [{ account: voucher.account || 'GENERAL EXPENSES-511000012', description: voucher.description || '', department: voucher.department || 'GENERAL', billNo: '', amount: voucher.amount || 0 }];
    const totalAmt = items.reduce(function (sum, it) { return sum + Number(it.amount || 0); }, 0);

    els.printModal.innerHTML =
      '<div class="modal-box wide">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Petty Cash Voucher Print</h2>' +
      '    <button type="button" id="x-rp-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="receipt-print-wrap">' +
      '    <div class="no-print" style="max-width:860px;margin:0 auto 12px;display:flex;justify-content:flex-end;">' +
      '      <button type="button" id="rp-print-btn" class="cust-act-btn slate" style="height:36px;padding:0 18px;border-radius:9999px;">⎙ Print</button>' +
      '    </div>' +
      '    <div class="receipt-print-sheet">' +
      '      <div class="rp-header-grid">' +
      '        <div class="rp-logo-box">' +
      '          <img src="/assets/aistudio/nexilo-logo_7004142c.png" alt="Nexilo" referrerpolicy="no-referrer" />' +
      '          <span style="font-size:9px;font-weight:700;letter-spacing:0.12em;margin-top:4px;color:#2dd4bf;">FITMATE</span>' +
      '        </div>' +
      '        <div style="text-align:center;">' +
      '          <div style="font-size:20px;font-weight:700;letter-spacing:0.03em;color:#111827;">' + esc((branch.company || 'EAGLE FITNESS').toUpperCase()) + ' — ' + esc((voucher.branch || branch.branch || 'WUKAIR').toUpperCase()) + '</div>' +
      '          <div style="font-size:12px;color:#374151;margin-top:2px;">Al Mashaf Plaza, Building No. 18, Zone No. 91, DOHA - QATAR</div>' +
      '          <div style="font-size:12px;color:#374151;">Tel: 44696827, Mob: 77720781</div>' +
      '        </div>' +
      '        <div></div>' +
      '      </div>' +
      '      <div class="rp-section-title">PETTY CASH PAYMENT VOUCHER</div>' +
      '      <div class="rp-meta-cols">' +
      '        <table class="rp-box-table">' +
      '          <tr><td class="rp-lbl">Doc#</td><td>' + esc(voucher.docNo || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Account</td><td>' + esc(voucher.account || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Paid To</td><td>' + esc(voucher.paidTo || voucher.description || '—') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Description</td><td>' + esc(voucher.description || '—') + '</td></tr>' +
      '        </table>' +
      '        <table class="rp-box-table">' +
      '          <tr><td class="rp-lbl">Doc Date</td><td>' + esc(voucher.docDate || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Department</td><td>' + esc(voucher.department || 'GENERAL') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Currency</td><td>' + esc(cur) + ' (Rate: ' + esc(voucher.currencyRate || 1) + ')</td></tr>' +
      '          <tr><td class="rp-lbl">Posted By</td><td>' + esc(voucher.postedBy || 'admin@eaglefitness.com') + '</td></tr>' +
      '        </table>' +
      '      </div>' +
      '      <table class="rp-pricing-table">' +
      '        <thead><tr><th style="width:55px;">Sl No</th><th style="text-align:left;">Expense Account</th><th style="text-align:left;">Description</th><th>Department</th><th>Bill#</th><th style="text-align:right;">Amount (' + esc(cur) + ')</th></tr></thead>' +
      '        <tbody>' +
      items.map(function (it, idx) {
        return '<tr><td>' + (idx + 1) + '</td><td style="text-align:left;">' + esc(it.account || '') + '</td><td style="text-align:left;">' + esc(it.description || '') + '</td><td>' + esc(it.department || '') + '</td><td>' + esc(it.billNo || '—') + '</td><td style="text-align:right;font-weight:600;">' + Number(it.amount || 0).toFixed(2) + '</td></tr>';
      }).join('') +
      '        </tbody>' +
      '        <tfoot><tr><td colspan="5" style="text-align:right;font-weight:700;background:#f9fafb;">Total Amount (' + esc(cur) + ')</td><td style="text-align:right;font-weight:700;background:#f9fafb;">' + totalAmt.toFixed(2) + '</td></tr></tfoot>' +
      '      </table>' +
      '      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:42px;font-size:12px;text-align:center;">' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Prepared By</div>' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Approved By</div>' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Receiver Signature</div>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.printModal.classList.remove('hidden');
    const closeRp = function () { els.printModal.classList.add('hidden'); };
    const xBtn = document.getElementById('x-rp-modal');
    if (xBtn) xBtn.onclick = closeRp;
    els.printModal.onclick = function (e) { if (e.target === els.printModal) closeRp(); };
    const pBtn = document.getElementById('rp-print-btn');
    if (pBtn) pBtn.onclick = function () { window.print(); };
  }

  function openTransactionsModal(customer) {
    state.txListModal = { customer: customer, search: '', page: 1 };
    renderTransactionsModal();
  }

  function renderTransactionsModal() {
    const tm = state.txListModal;
    if (!tm || !els.secondaryModal) return;
    const cust = tm.customer;
    const ds = getReportDataset('modal-cust-tx', { customer: cust });
    const built = buildInteractiveReportMarkup({
      scopeKey: 'modal-cust-tx',
      baseKey: 'modal-cust-tx',
      dataset: ds,
      searchValue: tm.search || '',
      page: tm.page || 1,
      pageSize: (state.reportConfigs['modal-cust-tx'] && state.reportConfigs['modal-cust-tx'].pageSize) || 10,
      hideSearch: true,
      leadingActionHeader: 'Link',
      rowClass: 'clickable-row',
      getRowAttrs: (row) => ' data-txm-inv="' + esc(row._rawInvoice.id) + '"',
      renderLeadingCell: (row) =>
        '<td style="text-align:center;white-space:nowrap;">' +
        '  <button type="button" class="row-edit-btn" title="Open Invoice Receipt">' + EDIT_ICON_SVG + '</button>' +
        '  <button type="button" class="row-edit-btn" data-txm-print="' + esc(row._rawInvoice.id) + '" title="Print Receipt" style="color:var(--accent);">⎙</button>' +
        '</td>',
      extraButtonsHtml: '<button type="button" id="txm-new-receipt" class="btn-primary" style="width:auto;height:32px;padding:0 12px;font-size:11px;">+ New Invoice Receipt</button>',
    });
    tm.page = built.meta.safePage;

    els.secondaryModal.innerHTML =
      '<div class="modal-box wide" style="max-width:1120px;height:min(86vh,760px);">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Transactions — ' + esc(cust.code + ' ' + cust.name) + '</h2>' +
      '    <button type="button" id="x-txm-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="modal-toolbar">' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      '      <input type="search" id="txm-search" class="search-input" style="width:240px;padding-left:12px;" value="' + esc(tm.search) + '" placeholder="Search doc#, package, type..." />' +
      '      <button type="button" id="txm-go" class="cust-act-btn">Go</button>' +
      '    </div>' +
      '  </div>' +
      built.toolbarHtml +
      built.rulesStripHtml +
      '  <div class="report-scroll-area">' +
      built.tableHtml +
      '  </div>' +
      renderPaginationBar(built.meta, built.cfg.pageSize || 10, 'txm') +
      '</div>';

    els.secondaryModal.classList.remove('hidden');

    const closeTxm = function () {
      els.secondaryModal.classList.add('hidden');
      state.txListModal = null;
    };
    const xBtn = document.getElementById('x-txm-modal');
    if (xBtn) xBtn.onclick = closeTxm;
    els.secondaryModal.onclick = function (e) {
      if (e.target === els.secondaryModal) closeTxm();
    };
    const searchEl = document.getElementById('txm-search');
    if (searchEl instanceof HTMLInputElement) {
      searchEl.oninput = function () {
        const pos = searchEl.selectionStart;
        tm.search = searchEl.value;
        tm.page = 1;
        renderTransactionsModal();
        const nextEl = document.getElementById('txm-search');
        if (nextEl instanceof HTMLInputElement) {
          nextEl.focus();
          if (typeof pos === 'number') nextEl.setSelectionRange(pos, pos);
        }
      };
    }
    const goBtn = document.getElementById('txm-go');
    if (goBtn) {
      goBtn.onclick = function () {
        tm.search = valOf('txm-search');
        tm.page = 1;
        renderTransactionsModal();
      };
    }

    bindInteractiveReportEvents(els.secondaryModal, {
      scopeKey: 'modal-cust-tx',
      baseKey: 'modal-cust-tx',
      dataset: ds,
      searchValue: tm.search || '',
      onRefresh: function (resetPage) {
        if (resetPage) tm.page = 1;
        renderTransactionsModal();
      },
    });

    bindPaginationControls(
      els.secondaryModal,
      'txm',
      function (nextPage) {
        tm.page = nextPage;
        renderTransactionsModal();
      },
      function (nextSize) {
        if (state.reportConfigs['modal-cust-tx']) state.reportConfigs['modal-cust-tx'].pageSize = nextSize;
        tm.page = 1;
        renderTransactionsModal();
      }
    );

    const newRecBtn = document.getElementById('txm-new-receipt');
    if (newRecBtn) {
      newRecBtn.onclick = function () {
        state.txListModal = null;
        openInvoiceReceiptModal(null, cust);
      };
    }
    els.secondaryModal.querySelectorAll('[data-txm-print]').forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        const inv = (state.invoices || []).find(function (i) { return i.id === b.getAttribute('data-txm-print'); });
        if (inv) openReceiptPrintModal(inv);
      };
    });
    els.secondaryModal.querySelectorAll('[data-txm-inv]').forEach(function (tr) {
      tr.onclick = function () {
        const id = tr.getAttribute('data-txm-inv');
        state.txListModal = null;
        openInvoiceReceiptModal(id, cust);
      };
    });
  }

  function openFreezingModal(customer) {
    const custInvs = findCustomerInvoices(customer);
    const firstInv = custInvs[0] || {};
    state.freezingModal = {
      customer: customer,
      billNo: firstInv.docNo || '',
      pkg: firstInv.pkg || '2 MONTH SPECIAL OFFER-350',
      normalExpiry: customer.expiryDate || '13-FEB-2027',
      days: 7,
      search: '',
    };
    renderFreezingModal();
  }

  function renderFreezingModal() {
    const fm = state.freezingModal;
    if (!fm || !els.secondaryModal) return;
    const cust = fm.customer;
    const custInvs = findCustomerInvoices(cust);
    const pkgList = (state.masters && Array.isArray(state.masters.packages) ? state.masters.packages : []);
    const newExpiry = addDaysToDisplayDate(fm.normalExpiry, fm.days);
    const freezeLogs = (cust.historyLog || []).filter(function (h) {
      return h.type === 'FREEZE' && (!fm.search || String(h.note || '').toLowerCase().includes(fm.search.toLowerCase()));
    });

    els.secondaryModal.innerHTML =
      '<div class="modal-box wide" style="max-width:860px;height:min(78vh,640px);">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Freezing</h2>' +
      '    <button type="button" id="x-frz-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="modal-body">' +
      '    <div class="btn-grid-2" style="gap:12px;margin-bottom:12px;">' +
      '      <div><label class="field-label" for="frz-cust">Customer</label><input id="frz-cust" readonly type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(cust.code + ' ' + cust.name) + '" /></div>' +
      '      <div><label class="field-label" for="frz-bill">Bill No</label><select id="frz-bill" class="form-input font-mono" style="height:38px;font-size:12px;"><option value="">— Select Bill No —</option>' +
      custInvs.map(function (inv) { return '<option value="' + esc(inv.docNo) + '"' + (fm.billNo === inv.docNo ? ' selected' : '') + '>' + esc(inv.docNo) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="frz-pkg">Packages<span class="required-mark">*</span></label><select id="frz-pkg" class="form-input" style="height:38px;font-size:12px;">' +
      pkgList.map(function (p) { return '<option value="' + esc(p.itemDescription) + '"' + (fm.pkg === p.itemDescription ? ' selected' : '') + '>' + esc(p.itemDescription) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="frz-norm-exp">Normal Expiry<span class="required-mark">*</span></label><input id="frz-norm-exp" type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(toIsoDate(fm.normalExpiry) || '2027-02-13') + '" /></div>' +
      '      <div><label class="field-label" for="frz-days">Days Freez<span class="required-mark">*</span></label><input id="frz-days" type="number" min="1" max="180" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + Number(fm.days || 7) + '" /></div>' +
      '      <div><label class="field-label" for="frz-new-exp">Expiry Date<span class="required-mark">*</span></label><input id="frz-new-exp" readonly type="text" class="form-input font-mono" style="height:38px;font-size:12px;font-weight:700;color:var(--accent);" value="' + esc(newExpiry) + '" /></div>' +
      '    </div>' +
      '    <button type="button" id="frz-post-btn" class="btn-primary" style="background:#059669;margin-bottom:14px;">Post Freezing</button>' +
      '    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">' +
      '      <input type="search" id="frz-search" class="search-input" style="width:220px;padding-left:12px;" value="' + esc(fm.search) + '" placeholder="Search freeze history..." />' +
      '      <button type="button" id="frz-go" class="cust-act-btn">Go</button>' +
      '    </div>' +
      '    <div class="data-table-wrap" style="max-height:190px;overflow:auto;">' +
      '      <table class="data-table compact" style="font-size:11px;">' +
      '        <thead><tr><th style="text-align:left;">Date</th><th style="text-align:left;">Ref#</th><th style="text-align:left;">Details</th><th style="text-align:left;">New Expiry</th></tr></thead>' +
      '        <tbody>' +
      (freezeLogs.length === 0
        ? '<tr><td colspan="4" style="text-align:center;padding:20px;color:var(--text-muted);">No posted freeze records yet.</td></tr>'
        : freezeLogs.map(function (fl) {
            return '<tr><td class="font-mono">' + esc(fl.date) + '</td><td class="font-mono" style="color:var(--accent);">' + esc(fl.docNo) + '</td><td>' + esc(fl.note) + '</td><td class="font-mono">' + esc(cust.expiryDate) + '</td></tr>';
          }).join('')) +
      '        </tbody>' +
      '      </table>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.secondaryModal.classList.remove('hidden');

    const closeFrz = function () {
      els.secondaryModal.classList.add('hidden');
      state.freezingModal = null;
    };
    const xBtn = document.getElementById('x-frz-modal');
    if (xBtn) xBtn.onclick = closeFrz;
    els.secondaryModal.onclick = function (e) {
      if (e.target === els.secondaryModal) closeFrz();
    };

    const daysInput = document.getElementById('frz-days');
    const normInput = document.getElementById('frz-norm-exp');
    const updateExpPreview = function () {
      fm.days = Math.max(1, Number(valOf('frz-days')) || 1);
      const nIso = valOf('frz-norm-exp');
      if (nIso) fm.normalExpiry = toDisplayDate(nIso);
      const out = document.getElementById('frz-new-exp');
      if (out instanceof HTMLInputElement) out.value = addDaysToDisplayDate(fm.normalExpiry, fm.days);
    };
    if (daysInput) daysInput.oninput = updateExpPreview;
    if (normInput) normInput.onchange = updateExpPreview;
    const billEl = document.getElementById('frz-bill');
    if (billEl instanceof HTMLSelectElement) {
      billEl.onchange = function () {
        fm.billNo = billEl.value;
        const foundInv = custInvs.find(function (i) { return i.docNo === fm.billNo; });
        if (foundInv && foundInv.pkg) {
          fm.pkg = foundInv.pkg;
          const pkgEl = document.getElementById('frz-pkg');
          if (pkgEl instanceof HTMLSelectElement) pkgEl.value = fm.pkg;
        }
      };
    }
    const pkgEl = document.getElementById('frz-pkg');
    if (pkgEl instanceof HTMLSelectElement) {
      pkgEl.onchange = function () { fm.pkg = pkgEl.value; };
    }

    const goBtn = document.getElementById('frz-go');
    if (goBtn) {
      goBtn.onclick = function () {
        fm.search = valOf('frz-search');
        renderFreezingModal();
      };
    }

    const postBtn = document.getElementById('frz-post-btn');
    if (postBtn) {
      postBtn.onclick = function () {
        updateExpPreview();
        const finalExp = addDaysToDisplayDate(fm.normalExpiry, fm.days);
        cust.frozenDays = Number(cust.frozenDays || 0) + fm.days;
        cust.expiryDate = finalExp;
        cust.historyLog = (cust.historyLog || []).concat([
          { date: '13-DEC-2026', docNo: 'FRZ-' + String(Date.now()).slice(-5), type: 'FREEZE', note: fm.pkg + ' (+' + fm.days + ' days)', amount: 0, balanceAfter: Number(cust.balance || 0) },
        ]);
        if (cust.id) {
          commitCustomers((state.customers || []).map(function (c) { return c.id === cust.id ? Object.assign({}, cust) : c; }));
        }
        renderCustomerProfileModal();
        fm.normalExpiry = finalExp;
        renderFreezingModal();
        showToast('Freeze posted (+' + fm.days + ' days). Expiry updated to ' + finalExp + '.');
      };
    }
  }

  function commitBankTx(nextList) {
    state.bankTx = D.saveBankTxData(nextList);
    if (state.activeNav === 'tx-bank' || state.activeNav === 'rep-custom') {
      renderMainViewport();
    }
  }

  function nextBankDocCode() {
    const seqs = (state.bankTx || []).map(function (b) {
      const m = /(\d+)$/.exec(String(b.docCode || ''));
      return m ? Number(m[1]) : 62;
    });
    const nextSeq = (seqs.length ? Math.max.apply(null, seqs) : 62) + 1;
    return 'PTC\\CE\\26\\' + String(nextSeq).padStart(4, '0');
  }

  function openBankTxModal(bankId) {
    const existing = bankId ? (state.bankTx || []).find(function (b) { return b.id === bankId; }) : null;
    const branch = getBranch();
    const accounts = D.BANK_ACCOUNT_OPTIONS || ['CASH IN HAND', 'BANK GYM ACCOUNT'];
    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : {
          id: '',
          docCode: nextBankDocCode(),
          date: '14-DEC-2026',
          branch: String(branch.branch || 'WUKAIR').toUpperCase(),
          currency: 'QATARI RIYAL',
          currencyRate: 1,
          department: 'GENERAL',
          fromAccount: accounts[0] || 'CASH IN HAND',
          creditDepartment: 'GENERAL',
          toAccount: accounts[1] || 'BANK GYM ACCOUNT',
          chqNo: '',
          chqDate: '',
          amount: 0,
          description: '',
          postedBy: (state.session && state.session.email) || 'admin@eaglefitness.com',
        };
    state.bankModal = {
      isEdit: Boolean(existing),
      id: existing ? existing.id : null,
      draft: draft,
    };
    renderBankTxModal();
  }

  function syncBankDraftFromInputs() {
    const bm = state.bankModal;
    if (!bm) return;
    const d = bm.draft;
    const g = function (id) {
      const el = document.getElementById(id);
      return el && 'value' in el ? String(el.value) : '';
    };
    if (document.getElementById('bnk-doc')) d.docCode = g('bnk-doc').trim() || d.docCode;
    if (document.getElementById('bnk-branch')) d.branch = g('bnk-branch');
    const dateIso = g('bnk-date');
    if (dateIso) d.date = toDisplayDate(dateIso);
    if (document.getElementById('bnk-currency')) d.currency = g('bnk-currency');
    if (document.getElementById('bnk-rate')) d.currencyRate = Math.max(0.01, Number(g('bnk-rate')) || 1);
    if (document.getElementById('bnk-dept')) d.department = g('bnk-dept');
    if (document.getElementById('bnk-from-acc')) d.fromAccount = g('bnk-from-acc');
    if (document.getElementById('bnk-credit-dept')) d.creditDepartment = g('bnk-credit-dept');
    if (document.getElementById('bnk-to-acc')) d.toAccount = g('bnk-to-acc');
    if (document.getElementById('bnk-chq-no')) d.chqNo = g('bnk-chq-no').trim();
    const chqIso = g('bnk-chq-date');
    d.chqDate = chqIso ? toDisplayDate(chqIso) : '';
    if (document.getElementById('bnk-amount')) d.amount = Math.max(0, Number(g('bnk-amount')) || 0);
    if (document.getElementById('bnk-desc')) d.description = g('bnk-desc').trim();
  }

  function renderBankTxModal() {
    const bm = state.bankModal;
    if (!bm || !els.secondaryModal) return;
    const d = bm.draft;
    const isEdit = bm.isEdit;
    const accounts = D.BANK_ACCOUNT_OPTIONS || ['CASH IN HAND', 'BANK GYM ACCOUNT'];
    const depts = D.PETTY_DEPARTMENTS || ['GENERAL', 'ADMINISTRATION', 'FITNESS', 'PERSONAL TRAINING'];
    const branchOptions = ['WUKAIR', 'DOHA CENTRAL', 'AL WAKRAH'];
    if (d.branch && branchOptions.indexOf(String(d.branch).toUpperCase()) === -1) {
      branchOptions.unshift(String(d.branch).toUpperCase());
    }
    const currencies = ['QATARI RIYAL', 'QAR', 'USD', 'AED', 'SAR'];
    if (d.currency && currencies.indexOf(String(d.currency)) === -1) {
      currencies.unshift(String(d.currency));
    }
    const fromOpts = accounts.indexOf(d.fromAccount) === -1 && d.fromAccount ? [d.fromAccount].concat(accounts) : accounts;
    const toOpts = accounts.indexOf(d.toAccount) === -1 && d.toAccount ? [d.toAccount].concat(accounts) : accounts;
    const deptOpts = depts.indexOf(d.department) === -1 && d.department ? [d.department].concat(depts) : depts;
    const crDeptOpts = depts.indexOf(d.creditDepartment) === -1 && d.creditDepartment ? [d.creditDepartment].concat(depts) : depts;

    els.secondaryModal.innerHTML =
      '<div class="modal-box wide" style="max-width:860px;height:auto;max-height:calc(100vh - 32px);">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Bank Transaction</h2>' +
      '    <button type="button" id="x-bnk-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <form id="bnk-form" class="modal-body" style="padding:18px 20px;">' +
      '    <div class="petty-row-3">' +
      '      <div><label class="field-label" for="bnk-doc">Doc#</label><input id="bnk-doc" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.docCode || '') + '" /></div>' +
      '      <div><label class="field-label" for="bnk-branch">Branch</label><select id="bnk-branch" class="form-input" style="height:38px;font-size:12px;">' +
      branchOptions.map(function (b) { return '<option value="' + esc(b) + '"' + (String(d.branch || '').toUpperCase() === b ? ' selected' : '') + '>' + esc(b) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="bnk-date">Date<span class="required-mark">*</span></label><input id="bnk-date" required type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(toIsoDate(d.date) || '2026-12-14') + '" /></div>' +
      '    </div>' +
      '    <div class="petty-row-2">' +
      '      <div><label class="field-label" for="bnk-currency">Currency<span class="required-mark">*</span></label><select id="bnk-currency" required class="form-input" style="height:38px;font-size:12px;">' +
      currencies.map(function (c) { return '<option value="' + esc(c) + '"' + (d.currency === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="bnk-rate">Currency Rate<span class="required-mark">*</span></label><input id="bnk-rate" required type="number" step="0.01" min="0.01" class="form-input font-mono" style="height:38px;font-size:12px;text-align:right;" value="' + esc(d.currencyRate || 1) + '" /></div>' +
      '    </div>' +
      '    <div class="petty-row-2">' +
      '      <div><label class="field-label" for="bnk-dept">Department<span class="required-mark">*</span></label><select id="bnk-dept" required class="form-input" style="height:38px;font-size:12px;">' +
      deptOpts.map(function (dp) { return '<option value="' + esc(dp) + '"' + (d.department === dp ? ' selected' : '') + '>' + esc(dp) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="bnk-from-acc">From Account<span class="required-mark">*</span></label><select id="bnk-from-acc" required class="form-input" style="height:38px;font-size:12px;">' +
      fromOpts.map(function (a) { return '<option value="' + esc(a) + '"' + (d.fromAccount === a ? ' selected' : '') + '>' + esc(a) + '</option>'; }).join('') +
      '      </select></div>' +
      '    </div>' +
      '    <div class="petty-row-2">' +
      '      <div><label class="field-label" for="bnk-credit-dept">Credit Department</label><select id="bnk-credit-dept" class="form-input" style="height:38px;font-size:12px;">' +
      crDeptOpts.map(function (dp) { return '<option value="' + esc(dp) + '"' + (d.creditDepartment === dp ? ' selected' : '') + '>' + esc(dp) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="bnk-to-acc">To Account<span class="required-mark">*</span></label><select id="bnk-to-acc" required class="form-input" style="height:38px;font-size:12px;">' +
      toOpts.map(function (a) { return '<option value="' + esc(a) + '"' + (d.toAccount === a ? ' selected' : '') + '>' + esc(a) + '</option>'; }).join('') +
      '      </select></div>' +
      '    </div>' +
      '    <div class="petty-row-3">' +
      '      <div><label class="field-label" for="bnk-chq-no">Cheque No</label><input id="bnk-chq-no" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.chqNo || '') + '" placeholder="Optional cheque / ref#" /></div>' +
      '      <div><label class="field-label" for="bnk-chq-date">Cheque Date</label><input id="bnk-chq-date" type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.chqDate ? toIsoDate(d.chqDate) : '') + '" /></div>' +
      '      <div><label class="field-label" for="bnk-amount">Amount<span class="required-mark">*</span></label><input id="bnk-amount" required type="number" step="0.01" min="0.01" class="form-input font-mono" style="height:38px;font-size:12px;text-align:right;font-weight:700;" value="' + esc(Number(d.amount || 0).toFixed(2)) + '" /></div>' +
      '    </div>' +
      '    <div style="margin-bottom:10px;"><label class="field-label" for="bnk-desc">Description</label><textarea id="bnk-desc" class="form-textarea" style="min-height:84px;" placeholder="Contra / bank transfer narration...">' + esc(d.description || '') + '</textarea></div>' +
      '    <div class="petty-quick-actions" style="margin-bottom:0;">' +
      '      <span style="font-size:11px;color:var(--text-muted);">Posted by: <strong style="color:var(--text-primary);">' + esc(d.postedBy || 'admin@eaglefitness.com') + '</strong></span>' +
      '      <button type="button" id="bnk-print-btn" class="petty-icon-btn print" title="Print Bank Contra Voucher">⎙ Print Contra</button>' +
      '    </div>' +
      '  </form>' +
      '  <div class="modal-footer">' +
      '    <button type="button" id="bnk-cancel-btn" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      (isEdit ? '<button type="button" id="bnk-delete-btn" class="btn-danger-soft">Delete</button>' : '') +
      '      <button type="submit" form="bnk-form" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">' + (isEdit ? 'Apply Changes' : 'Create') + '</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.secondaryModal.classList.remove('hidden');

    const closeBnk = function () {
      els.secondaryModal.classList.add('hidden');
      state.bankModal = null;
    };
    const xBtn = document.getElementById('x-bnk-modal');
    if (xBtn) xBtn.onclick = closeBnk;
    const cancelBtn = document.getElementById('bnk-cancel-btn');
    if (cancelBtn) cancelBtn.onclick = closeBnk;
    els.secondaryModal.onclick = function (e) {
      if (e.target === els.secondaryModal) closeBnk();
    };

    const printBtn = document.getElementById('bnk-print-btn');
    if (printBtn) {
      printBtn.onclick = function () {
        syncBankDraftFromInputs();
        openBankTxPrintModal(d);
      };
    }

    const delBtn = document.getElementById('bnk-delete-btn');
    if (delBtn && isEdit) {
      delBtn.onclick = function () {
        const next = (state.bankTx || []).filter(function (b) { return b.id !== bm.id; });
        closeBnk();
        commitBankTx(next);
        showToast('Bank transaction deleted.');
      };
    }

    const bnkForm = document.getElementById('bnk-form');
    if (bnkForm) {
      bnkForm.onsubmit = function (e) {
        e.preventDefault();
        syncBankDraftFromInputs();
        if (!d.docCode || !d.date || !d.fromAccount || !d.toAccount) {
          showToast('Doc#, Date, From Account, and To Account are required.');
          return;
        }
        if (Number(d.amount || 0) <= 0) {
          showToast('Enter an amount greater than 0.');
          return;
        }
        const saved = Object.assign({}, d, {
          id: isEdit ? bm.id : 'bnk-' + Date.now(),
          postedBy: d.postedBy || (state.session && state.session.email) || 'admin@eaglefitness.com',
        });
        const nextList = isEdit
          ? (state.bankTx || []).map(function (b) { return b.id === bm.id ? saved : b; })
          : [saved].concat(state.bankTx || []);
        closeBnk();
        commitBankTx(nextList);
        showToast('Bank transaction ' + saved.docCode + ' saved.');
      };
    }
  }

  function openBankTxPrintModal(tx) {
    if (!els.printModal || !tx) return;
    const branch = getBranch();
    const cur = tx.currency || 'QAR';
    const amt = Number(tx.amount || 0);

    els.printModal.innerHTML =
      '<div class="modal-box wide">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Bank Transaction / Contra Voucher</h2>' +
      '    <button type="button" id="x-rp-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="receipt-print-wrap">' +
      '    <div class="no-print" style="max-width:860px;margin:0 auto 12px;display:flex;justify-content:flex-end;">' +
      '      <button type="button" id="rp-print-btn" class="cust-act-btn slate" style="height:36px;padding:0 18px;border-radius:9999px;">⎙ Print</button>' +
      '    </div>' +
      '    <div class="receipt-print-sheet">' +
      '      <div class="rp-header-grid">' +
      '        <div class="rp-logo-box">' +
      '          <img src="/assets/aistudio/nexilo-logo_7004142c.png" alt="Nexilo" referrerpolicy="no-referrer" />' +
      '          <span style="font-size:9px;font-weight:700;letter-spacing:0.12em;margin-top:4px;color:#2dd4bf;">FITMATE</span>' +
      '        </div>' +
      '        <div style="text-align:center;">' +
      '          <div style="font-size:20px;font-weight:700;letter-spacing:0.03em;color:#111827;">' + esc((branch.company || 'EAGLE FITNESS').toUpperCase()) + ' — ' + esc((tx.branch || branch.branch || 'WUKAIR').toUpperCase()) + '</div>' +
      '          <div style="font-size:12px;color:#374151;margin-top:2px;">Al Mashaf Plaza, Building No. 18, Zone No. 91, DOHA - QATAR</div>' +
      '          <div style="font-size:12px;color:#374151;">Tel: 44696827, Mob: 77720781</div>' +
      '        </div>' +
      '        <div></div>' +
      '      </div>' +
      '      <div class="rp-section-title">CONTRA ENTRY / BANK TRANSACTION VOUCHER</div>' +
      '      <div class="rp-meta-cols">' +
      '        <table class="rp-box-table">' +
      '          <tr><td class="rp-lbl">Doc Code</td><td>' + esc(tx.docCode || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">From Account</td><td>' + esc(tx.fromAccount || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Department</td><td>' + esc(tx.department || 'GENERAL') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Cheque No</td><td>' + esc(tx.chqNo || '—') + '</td></tr>' +
      '        </table>' +
      '        <table class="rp-box-table">' +
      '          <tr><td class="rp-lbl">Date</td><td>' + esc(tx.date || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">To Account</td><td>' + esc(tx.toAccount || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Credit Dept</td><td>' + esc(tx.creditDepartment || 'GENERAL') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Cheque Date</td><td>' + esc(tx.chqDate || '—') + '</td></tr>' +
      '        </table>' +
      '      </div>' +
      '      <table class="rp-pricing-table">' +
      '        <thead><tr><th style="text-align:left;">Transfer Account Flow</th><th style="text-align:left;">Description</th><th>Currency</th><th style="text-align:right;">Rate</th><th style="text-align:right;">Amount</th></tr></thead>' +
      '        <tbody>' +
      '          <tr><td style="text-align:left;">' + esc(tx.fromAccount || '') + ' &rarr; ' + esc(tx.toAccount || '') + '</td><td style="text-align:left;">' + esc(tx.description || '—') + '</td><td>' + esc(cur) + '</td><td style="text-align:right;">' + esc(tx.currencyRate || 1) + '</td><td style="text-align:right;font-weight:700;">' + amt.toFixed(2) + '</td></tr>' +
      '        </tbody>' +
      '      </table>' +
      '      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:42px;font-size:12px;text-align:center;">' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Prepared By</div>' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Checked By</div>' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Approved By</div>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.printModal.classList.remove('hidden');
    const closeRp = function () { els.printModal.classList.add('hidden'); };
    const xBtn = document.getElementById('x-rp-modal');
    if (xBtn) xBtn.onclick = closeRp;
    els.printModal.onclick = function (e) { if (e.target === els.printModal) closeRp(); };
    const pBtn = document.getElementById('rp-print-btn');
    if (pBtn) pBtn.onclick = function () { window.print(); };
  }

  function commitInvoiceReturns(nextList) {
    state.invoiceReturns = D.saveInvoiceReturnsData(nextList);
    if (state.activeNav === 'tx-invoice-return' || state.activeNav === 'rep-custom') {
      renderMainViewport();
    }
  }

  function nextReturnDocNo() {
    const seqs = (state.invoiceReturns || []).map(function (r) {
      const m = /(\d+)$/.exec(String(r.docNo || ''));
      return m ? Number(m[1]) : 13;
    });
    const nextSeq = (seqs.length ? Math.max.apply(null, seqs) : 13) + 1;
    return 'SR-0010-26-' + String(nextSeq).padStart(6, '0');
  }

  function findCustomerObjForReturn(label) {
    const clean = String(label || '').trim().toLowerCase();
    if (!clean) return null;
    return (state.customers || []).find(function (c) {
      const full = (c.code + '-' + c.name).toLowerCase();
      return full === clean || String(c.code || '').toLowerCase() === clean || String(c.name || '').toLowerCase() === clean;
    }) || null;
  }

  function openInvoiceReturnModal(presetCustomer, returnId) {
    const existing = returnId ? (state.invoiceReturns || []).find(function (r) { return r.id === returnId; }) : null;
    const branch = getBranch();
    const cust = presetCustomer || (existing ? findCustomerObjForReturn(existing.customerLabel || existing.customerCode) : null) || (state.customers && state.customers[0]) || null;
    const custInvs = cust ? findCustomerInvoices(cust) : [];
    const firstInv = custInvs[0] || null;
    const customerLabel = existing
      ? (existing.customerLabel || (existing.customerCode ? existing.customerCode + '-' + (existing.customerName || '') : ''))
      : (cust ? cust.code + '-' + cust.name : '');

    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : {
          id: '',
          docNo: nextReturnDocNo(),
          date: '14-DEC-2026',
          branch: String((cust && cust.branch) || branch.branch || 'WUKAIR').toUpperCase(),
          department: 'GENERAL',
          currency: state.defaultCurrency || 'QAR',
          currencyRate: 1,
          docType: 'CASH',
          customerCode: cust ? cust.code : '',
          customerName: cust ? cust.name : '',
          customerLabel: customerLabel,
          billNo: firstInv ? firstInv.docNo : '',
          duration: firstInv ? (firstInv.qty || 1) + ' ' + (firstInv.unit || 'MONTH') : '1 MONTH',
          discount: 0,
          paidAmount: firstInv ? Number(firstInv.paidAmount || 0) : 0,
          description: '',
          postedBy: (state.session && state.session.email) || 'admin@eaglefitness.com',
          items: firstInv
            ? [{ id: 'ri-' + Date.now(), pkg: firstInv.pkg, qty: Number(firstInv.qty || 1), unit: firstInv.unit || 'MONTH', rate: Number(firstInv.paidAmount || 0) }]
            : [],
        };

    if (!Array.isArray(draft.items)) draft.items = [];
    draft.items.forEach(function (it, idx) {
      if (!it.id) it.id = 'ri-' + Date.now() + '-' + idx;
    });

    state.invoiceReturnModal = {
      isEdit: Boolean(existing),
      id: existing ? existing.id : null,
      presetCustomer: presetCustomer || null,
      draft: draft,
      itemSearch: '',
      selectedIds: {},
    };
    renderInvoiceReturnModal();
  }

  function syncReturnDraftFromInputs() {
    const rm = state.invoiceReturnModal;
    if (!rm || !els.secondaryModal) return;
    const d = rm.draft;
    const g = function (id) {
      const el = document.getElementById(id);
      return el && 'value' in el ? String(el.value) : '';
    };
    if (document.getElementById('irv-doc')) d.docNo = g('irv-doc').trim() || d.docNo;
    const dateIso = g('irv-date');
    if (dateIso) d.date = toDisplayDate(dateIso);
    if (document.getElementById('irv-branch')) d.branch = g('irv-branch');
    if (document.getElementById('irv-dept')) d.department = g('irv-dept');
    if (document.getElementById('irv-currency')) d.currency = g('irv-currency');
    if (document.getElementById('irv-rate')) d.currencyRate = Math.max(0.01, Number(g('irv-rate')) || 1);
    if (document.getElementById('irv-type')) d.docType = g('irv-type');
    if (document.getElementById('irv-customer')) {
      d.customerLabel = g('irv-customer').trim();
      const dash = d.customerLabel.indexOf('-');
      const secondDash = dash !== -1 ? d.customerLabel.indexOf('-', dash + 1) : -1;
      const splitIdx = secondDash !== -1 && /^EG-/i.test(d.customerLabel) ? secondDash : dash;
      if (splitIdx !== -1) {
        d.customerCode = d.customerLabel.slice(0, splitIdx).trim();
        d.customerName = d.customerLabel.slice(splitIdx + 1).trim();
      } else {
        d.customerName = d.customerLabel;
      }
    }
    if (document.getElementById('irv-bill')) d.billNo = g('irv-bill').trim();
    if (document.getElementById('irv-desc')) d.description = g('irv-desc').trim();

    (d.items || []).forEach(function (it, idx) {
      const pkgEl = els.secondaryModal.querySelector('[data-irv-pkg="' + idx + '"]');
      const qtyEl = els.secondaryModal.querySelector('[data-irv-qty="' + idx + '"]');
      const unitEl = els.secondaryModal.querySelector('[data-irv-unit="' + idx + '"]');
      const rateEl = els.secondaryModal.querySelector('[data-irv-rate="' + idx + '"]');
      if (pkgEl && 'value' in pkgEl) it.pkg = String(pkgEl.value);
      if (qtyEl && 'value' in qtyEl) it.qty = Math.max(1, Number(qtyEl.value) || 1);
      if (unitEl && 'value' in unitEl) it.unit = String(unitEl.value).trim() || 'MONTH';
      if (rateEl && 'value' in rateEl) it.rate = Math.max(0, Number(rateEl.value) || 0);
    });

    const total = (d.items || []).reduce(function (a, i) { return a + Number(i.rate || 0); }, 0);
    d.paidAmount = Number(total.toFixed(2));
    if (d.items && d.items[0]) {
      d.duration = (d.items[0].qty || 1) + ' ' + (d.items[0].unit || 'MONTH');
    }
  }

  function renderInvoiceReturnModal() {
    const rm = state.invoiceReturnModal;
    if (!rm || !els.secondaryModal) return;
    const d = rm.draft;
    const isEdit = rm.isEdit;
    const cur = d.currency || state.defaultCurrency || 'QAR';
    const pkgList = (state.masters && Array.isArray(state.masters.packages) ? state.masters.packages : []);
    const depts = D.PETTY_DEPARTMENTS || ['GENERAL', 'ADMINISTRATION', 'FITNESS', 'PERSONAL TRAINING'];
    const branchOptions = ['WUKAIR', 'DOHA CENTRAL', 'AL WAKRAH'];
    if (d.branch && branchOptions.indexOf(String(d.branch).toUpperCase()) === -1) {
      branchOptions.unshift(String(d.branch).toUpperCase());
    }
    const currencies = ['QAR', 'USD', 'AED', 'SAR'];

    const custLabels = (state.customers || []).map(function (c) { return c.code + '-' + c.name; });
    if (d.customerLabel && custLabels.indexOf(d.customerLabel) === -1) {
      custLabels.unshift(d.customerLabel);
    }
    const matchedCust = findCustomerObjForReturn(d.customerLabel);
    const custInvs = matchedCust ? findCustomerInvoices(matchedCust) : (state.invoices || []).slice(0, 25);
    const totalReturn = (d.items || []).reduce(function (a, it) { return a + Number(it.rate || 0); }, 0);
    const checkedCount = (d.items || []).filter(function (it) { return Boolean(rm.selectedIds[it.id]); }).length;
    const qItem = String(rm.itemSearch || '').trim().toLowerCase();

    const itemRowsHtml = (d.items || []).length === 0
      ? '<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--text-muted);">No data found. Click "+ Add Items" or fill from Bill No#.</td></tr>'
      : (d.items || []).map(function (it, idx) {
          const hay = [it.pkg, it.qty, it.unit, it.rate].join(' ').toLowerCase();
          const hiddenStyle = qItem && !hay.includes(qItem) ? 'display:none;' : '';
          const isChecked = Boolean(rm.selectedIds[it.id]);
          const hasPkg = pkgList.some(function (p) { return p.itemDescription === it.pkg; });
          return (
            '<tr data-irv-row="' + esc(it.id) + '" style="' + hiddenStyle + '">' +
            '  <td style="text-align:center;width:36px;"><input type="checkbox" class="rpt-chip-chk" data-irv-chk="' + esc(it.id) + '"' + (isChecked ? ' checked' : '') + ' /></td>' +
            '  <td style="min-width:240px;"><select data-irv-pkg="' + idx + '" class="petty-cell-input">' +
            (hasPkg ? '' : '<option value="' + esc(it.pkg || '') + '" selected>' + esc(it.pkg || '') + '</option>') +
            pkgList.map(function (p) { return '<option value="' + esc(p.itemDescription) + '"' + (p.itemDescription === it.pkg ? ' selected' : '') + '>' + esc(p.itemDescription) + '</option>'; }).join('') +
            '  </select></td>' +
            '  <td style="text-align:right;width:88px;"><input data-irv-qty="' + idx + '" type="number" min="1" class="petty-cell-input font-mono" style="text-align:right;min-width:64px;" value="' + Number(it.qty || 1) + '" /></td>' +
            '  <td style="width:110px;"><input data-irv-unit="' + idx + '" type="text" class="petty-cell-input font-mono" style="min-width:80px;" value="' + esc(it.unit || 'MONTH') + '" /></td>' +
            '  <td style="text-align:right;width:130px;"><input data-irv-rate="' + idx + '" type="number" step="0.01" min="0" class="petty-cell-input font-mono" style="text-align:right;min-width:96px;" value="' + Number(it.rate || 0).toFixed(2) + '" /></td>' +
            '</tr>'
          );
        }).join('');

    els.secondaryModal.innerHTML =
      '<div class="modal-box wide" style="max-width:1060px;height:auto;max-height:calc(100vh - 32px);">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Invoice Return</h2>' +
      '    <button type="button" id="x-irv-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <form id="irv-form" class="modal-body" style="padding:18px 20px;">' +
      '    <div class="ret-top-grid">' +
      '      <div><label class="field-label" for="irv-doc">Doc#</label><input id="irv-doc" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.docNo || '') + '" /></div>' +
      '      <div><label class="field-label" for="irv-date">Date<span class="required-mark">*</span></label><input id="irv-date" required type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(toIsoDate(d.date) || '2026-12-14') + '" /></div>' +
      '      <div><label class="field-label" for="irv-branch">Branch</label><select id="irv-branch" class="form-input" style="height:38px;font-size:12px;">' +
      branchOptions.map(function (b) { return '<option value="' + esc(b) + '"' + (String(d.branch || '').toUpperCase() === b ? ' selected' : '') + '>' + esc(b) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="irv-dept">Department</label><select id="irv-dept" class="form-input" style="height:38px;font-size:12px;">' +
      depts.map(function (dp) { return '<option value="' + esc(dp) + '"' + (d.department === dp ? ' selected' : '') + '>' + esc(dp) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="irv-currency">Currency</label><select id="irv-currency" class="form-input" style="height:38px;font-size:12px;">' +
      currencies.map(function (c) { return '<option value="' + esc(c) + '"' + (cur === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="irv-rate">Rate</label><input id="irv-rate" type="number" step="0.01" min="0.01" class="form-input font-mono" style="height:38px;font-size:12px;text-align:right;" value="' + esc(d.currencyRate || 1) + '" /></div>' +
      '      <div><label class="field-label" for="irv-total">Total</label><input id="irv-total" readonly type="text" class="form-input font-mono" style="height:38px;font-size:12px;font-weight:700;text-align:right;" value="' + totalReturn.toFixed(2) + '" /></div>' +
      '    </div>' +
      '    <div class="ret-mid-grid">' +
      '      <div><label class="field-label" for="irv-type">Document Type</label><select id="irv-type" class="form-input" style="height:38px;font-size:12px;"><option value="CASH"' + (d.docType === 'CASH' ? ' selected' : '') + '>CASH</option><option value="BANK"' + (d.docType === 'BANK' ? ' selected' : '') + '>BANK</option><option value="BANK TRANSFER"' + (d.docType === 'BANK TRANSFER' ? ' selected' : '') + '>BANK TRANSFER</option></select></div>' +
      '      <div><label class="field-label" for="irv-customer">Customer<span class="required-mark">*</span></label><select id="irv-customer" required class="form-input" style="height:38px;font-size:12px;">' +
      custLabels.map(function (lbl) { return '<option value="' + esc(lbl) + '"' + (lbl === d.customerLabel ? ' selected' : '') + '>' + esc(lbl) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="irv-bill">Bill No#</label><input id="irv-bill" list="irv-bill-list" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.billNo || '') + '" placeholder="Pick or enter Bill No#" />' +
      '        <datalist id="irv-bill-list">' +
      custInvs.map(function (inv) { return '<option value="' + esc(inv.docNo) + '">' + esc(inv.pkg + ' · ' + Number(inv.paidAmount || 0).toFixed(2)) + '</option>'; }).join('') +
      '        </datalist>' +
      '      </div>' +
      '    </div>' +
      '    <div style="margin-bottom:10px;"><label class="field-label" for="irv-desc">Description</label><textarea id="irv-desc" class="form-textarea" style="min-height:54px;" placeholder="Reason for invoice return / refund...">' + esc(d.description || '') + '</textarea></div>' +
      '    <div class="petty-quick-actions">' +
      '      <span style="font-size:11px;color:var(--text-muted);">Return Total: <strong id="irv-live-tot-lbl" class="font-mono" style="color:var(--accent);font-size:12.5px;">' + esc(cur) + ' ' + totalReturn.toFixed(2) + '</strong></span>' +
      '      <div style="display:flex;align-items:center;gap:8px;">' +
      '        <button type="button" id="irv-fill-bill-btn" class="petty-icon-btn green" title="Load package item from matching Bill No#">⎘ Fill from Bill</button>' +
      '        <button type="button" id="irv-print-btn" class="petty-icon-btn print" title="Print Invoice Return">⎙ Print Return</button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="petty-items-card">' +
      '      <div class="petty-items-toolbar">' +
      '        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
      '          <input type="search" id="irv-item-search" class="search-input" style="width:210px;height:32px;padding-left:12px;font-size:12px;" value="' + esc(rm.itemSearch || '') + '" placeholder="Search packages..." />' +
      '          <button type="button" id="irv-del-items" class="rpt-tool-btn" style="' + (checkedCount === 0 ? 'opacity:0.55;' : 'color:var(--danger);border-color:rgba(220,38,38,0.35);') + '"' + (checkedCount === 0 ? ' disabled' : '') + '>🗑 Delete Items' + (checkedCount > 0 ? ' (' + checkedCount + ')' : '') + '</button>' +
      '          <button type="button" id="irv-add-item" class="rpt-tool-btn">+ Add Items</button>' +
      '        </div>' +
      '        <div style="display:flex;align-items:center;gap:10px;">' +
      '          <span style="font-size:11.5px;color:var(--text-muted);">Total <strong class="font-mono" style="color:var(--text-primary);">' + (d.items || []).length + '</strong></span>' +
      '          <button type="button" id="irv-reset" class="rpt-tool-btn">↺ Reset</button>' +
      '        </div>' +
      '      </div>' +
      '      <div class="data-table-wrap" style="max-height:220px;overflow:auto;">' +
      '        <table class="data-table compact" style="font-size:11.5px;">' +
      '          <thead><tr>' +
      '            <th style="width:36px;text-align:center;"><input type="checkbox" id="irv-select-all" class="rpt-chip-chk"' + ((d.items || []).length > 0 && checkedCount === (d.items || []).length ? ' checked' : '') + ' /></th>' +
      '            <th style="text-align:left;">Package</th>' +
      '            <th style="text-align:right;">Qty</th>' +
      '            <th style="text-align:left;">Unit</th>' +
      '            <th style="text-align:right;">Item Rate</th>' +
      '          </tr></thead>' +
      '          <tbody>' + itemRowsHtml + '</tbody>' +
      '        </table>' +
      '      </div>' +
      '    </div>' +
      '  </form>' +
      '  <div class="modal-footer">' +
      '    <button type="button" id="irv-cancel" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      (isEdit ? '<button type="button" id="irv-delete-btn" class="btn-danger-soft">Delete</button>' : '') +
      '      <button type="submit" form="irv-form" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">' + (isEdit ? 'Apply Changes' : 'Create') + '</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.secondaryModal.classList.remove('hidden');

    const closeIrv = function () {
      els.secondaryModal.classList.add('hidden');
      state.invoiceReturnModal = null;
    };
    const xBtn = document.getElementById('x-irv-modal');
    if (xBtn) xBtn.onclick = closeIrv;
    const cBtn = document.getElementById('irv-cancel');
    if (cBtn) cBtn.onclick = closeIrv;
    els.secondaryModal.onclick = function (e) {
      if (e.target === els.secondaryModal) closeIrv();
    };

    const custSel = document.getElementById('irv-customer');
    if (custSel instanceof HTMLSelectElement) {
      custSel.onchange = function () {
        syncReturnDraftFromInputs();
        const mc = findCustomerObjForReturn(d.customerLabel);
        if (mc) {
          const invs = findCustomerInvoices(mc);
          if (invs[0]) d.billNo = invs[0].docNo;
        }
        renderInvoiceReturnModal();
      };
    }

    const billInput = document.getElementById('irv-bill');
    const applyBillToItems = function () {
      const bno = billInput instanceof HTMLInputElement ? billInput.value.trim() : '';
      if (!bno) return false;
      const found = (state.invoices || []).find(function (i) { return i.docNo === bno; });
      if (found) {
        d.billNo = found.docNo;
        d.items = [{ id: 'ri-' + Date.now(), pkg: found.pkg, qty: Number(found.qty || 1), unit: found.unit || 'MONTH', rate: Number(found.paidAmount || 0) }];
        return true;
      }
      return false;
    };
    if (billInput instanceof HTMLInputElement) {
      billInput.onchange = function () {
        syncReturnDraftFromInputs();
        if (applyBillToItems()) renderInvoiceReturnModal();
      };
    }

    const fillBillBtn = document.getElementById('irv-fill-bill-btn');
    if (fillBillBtn) {
      fillBillBtn.onclick = function () {
        syncReturnDraftFromInputs();
        if (applyBillToItems()) {
          renderInvoiceReturnModal();
          showToast('Loaded line item from Bill ' + d.billNo + '.');
        } else {
          showToast('No matching invoice found for Bill No# "' + (d.billNo || '') + '".');
        }
      };
    }

    const printBtn = document.getElementById('irv-print-btn');
    if (printBtn) {
      printBtn.onclick = function () {
        syncReturnDraftFromInputs();
        openInvoiceReturnPrintModal(d);
      };
    }

    const refreshLiveTotal = function () {
      let tot = 0;
      els.secondaryModal.querySelectorAll('[data-irv-rate]').forEach(function (inp) {
        if (inp instanceof HTMLInputElement) tot += Math.max(0, Number(inp.value) || 0);
      });
      const totEl = document.getElementById('irv-total');
      if (totEl instanceof HTMLInputElement) totEl.value = tot.toFixed(2);
      const lbl = document.getElementById('irv-live-tot-lbl');
      const curSel = document.getElementById('irv-currency');
      const curCode = curSel instanceof HTMLSelectElement ? curSel.value : cur;
      if (lbl) lbl.textContent = curCode + ' ' + tot.toFixed(2);
    };

    const syncDelBtn = function () {
      const cnt = (d.items || []).filter(function (it) { return Boolean(rm.selectedIds[it.id]); }).length;
      const delItemsBtn = document.getElementById('irv-del-items');
      if (delItemsBtn instanceof HTMLButtonElement) {
        delItemsBtn.disabled = cnt === 0;
        delItemsBtn.style.opacity = cnt === 0 ? '0.55' : '1';
        delItemsBtn.style.color = cnt === 0 ? '' : 'var(--danger)';
        delItemsBtn.style.borderColor = cnt === 0 ? '' : 'rgba(220,38,38,0.35)';
        delItemsBtn.textContent = cnt > 0 ? '🗑 Delete Items (' + cnt + ')' : '🗑 Delete Items';
      }
      const selAll = document.getElementById('irv-select-all');
      if (selAll instanceof HTMLInputElement) {
        selAll.checked = (d.items || []).length > 0 && cnt === (d.items || []).length;
      }
    };

    const selAllChk = document.getElementById('irv-select-all');
    if (selAllChk instanceof HTMLInputElement) {
      selAllChk.onchange = function () {
        const checked = selAllChk.checked;
        (d.items || []).forEach(function (it) { rm.selectedIds[it.id] = checked; });
        els.secondaryModal.querySelectorAll('[data-irv-chk]').forEach(function (cb) {
          if (cb instanceof HTMLInputElement) cb.checked = checked;
        });
        syncDelBtn();
      };
    }

    els.secondaryModal.querySelectorAll('[data-irv-chk]').forEach(function (cb) {
      if (!(cb instanceof HTMLInputElement)) return;
      cb.onchange = function () {
        const id = cb.getAttribute('data-irv-chk');
        rm.selectedIds[id] = cb.checked;
        syncDelBtn();
      };
    });

    const itemSearch = document.getElementById('irv-item-search');
    if (itemSearch instanceof HTMLInputElement) {
      itemSearch.oninput = function () {
        rm.itemSearch = itemSearch.value;
        const fq = rm.itemSearch.trim().toLowerCase();
        els.secondaryModal.querySelectorAll('[data-irv-row]').forEach(function (tr) {
          if (!(tr instanceof HTMLElement)) return;
          const pk = tr.querySelector('[data-irv-pkg]');
          const qt = tr.querySelector('[data-irv-qty]');
          const un = tr.querySelector('[data-irv-unit]');
          const rt = tr.querySelector('[data-irv-rate]');
          const hay = [
            pk && 'value' in pk ? pk.value : '',
            qt && 'value' in qt ? qt.value : '',
            un && 'value' in un ? un.value : '',
            rt && 'value' in rt ? rt.value : '',
          ].join(' ').toLowerCase();
          tr.style.display = !fq || hay.includes(fq) ? '' : 'none';
        });
      };
    }

    const addBtn = document.getElementById('irv-add-item');
    if (addBtn) {
      addBtn.onclick = function () {
        syncReturnDraftFromInputs();
        const fp = pkgList[0] || { itemDescription: 'PER DAY 30', period: 1, unit: 'DAYS', rate: 30 };
        d.items.push({ id: 'ri-' + Date.now() + '-' + d.items.length, pkg: fp.itemDescription, qty: Number(fp.period || 1), unit: fp.unit || 'MONTH', rate: Number(fp.rate || 0) });
        renderInvoiceReturnModal();
      };
    }

    const delItemsBtn = document.getElementById('irv-del-items');
    if (delItemsBtn) {
      delItemsBtn.onclick = function () {
        syncReturnDraftFromInputs();
        d.items = (d.items || []).filter(function (it) { return !rm.selectedIds[it.id]; });
        rm.selectedIds = {};
        renderInvoiceReturnModal();
      };
    }

    const resetBtn = document.getElementById('irv-reset');
    if (resetBtn) {
      resetBtn.onclick = function () {
        syncReturnDraftFromInputs();
        d.items = [];
        rm.selectedIds = {};
        renderInvoiceReturnModal();
      };
    }

    els.secondaryModal.querySelectorAll('[data-irv-rate]').forEach(function (inp) {
      if (inp instanceof HTMLInputElement) inp.oninput = refreshLiveTotal;
    });
    const curSel = document.getElementById('irv-currency');
    if (curSel) curSel.onchange = refreshLiveTotal;

    els.secondaryModal.querySelectorAll('[data-irv-pkg]').forEach(function (sel) {
      sel.onchange = function () {
        syncReturnDraftFromInputs();
        const idx = Number(sel.getAttribute('data-irv-pkg'));
        if (sel instanceof HTMLSelectElement && d.items[idx]) {
          const foundPkg = pkgList.find(function (p) { return p.itemDescription === sel.value; });
          d.items[idx].pkg = sel.value;
          if (foundPkg) {
            d.items[idx].unit = foundPkg.unit || 'MONTH';
            d.items[idx].qty = Number(foundPkg.period || 1);
            d.items[idx].rate = Number(foundPkg.rate || 0);
          }
          renderInvoiceReturnModal();
        }
      };
    });

    const delReturnBtn = document.getElementById('irv-delete-btn');
    if (delReturnBtn && isEdit) {
      delReturnBtn.onclick = function () {
        const next = (state.invoiceReturns || []).filter(function (r) { return r.id !== rm.id; });
        closeIrv();
        commitInvoiceReturns(next);
        showToast('Invoice return deleted.');
      };
    }

    const irvForm = document.getElementById('irv-form');
    if (irvForm) {
      irvForm.onsubmit = function (e) {
        e.preventDefault();
        syncReturnDraftFromInputs();
        if (!d.docNo || !d.date || !d.customerLabel) {
          showToast('Doc#, Date, and Customer are required.');
          return;
        }
        const amt = Number(d.paidAmount || 0);
        if (amt <= 0) {
          showToast('Add an item with an Item Rate greater than 0.');
          return;
        }
        const saved = Object.assign({}, d, {
          id: isEdit ? rm.id : 'ret-' + Date.now(),
          postedBy: d.postedBy || (state.session && state.session.email) || 'admin@eaglefitness.com',
        });
        const nextList = isEdit
          ? (state.invoiceReturns || []).map(function (r) { return r.id === rm.id ? saved : r; })
          : [saved].concat(state.invoiceReturns || []);

        const linkedCust = rm.presetCustomer || findCustomerObjForReturn(saved.customerLabel);
        if (!isEdit && linkedCust && linkedCust.id) {
          linkedCust.paidAmount = Math.max(0, Number(linkedCust.paidAmount || 0) - amt);
          if (linkedCust.paidAmount === 0) linkedCust.status = 'INACTIVE';
          linkedCust.historyLog = (linkedCust.historyLog || []).concat([
            { date: saved.date, docNo: saved.docNo, type: 'INVOICE RETURN', note: saved.description || 'Refund / Return', amount: -amt, balanceAfter: Number(linkedCust.balance || 0) },
          ]);
          commitCustomers((state.customers || []).map(function (c) { return c.id === linkedCust.id ? Object.assign({}, linkedCust) : c; }));
        }

        closeIrv();
        commitInvoiceReturns(nextList);
        if (state.customerProfile) renderCustomerProfileModal();
        showToast('Invoice return ' + saved.docNo + ' saved (' + (saved.currency || cur) + ' ' + amt.toFixed(2) + ').');
      };
    }
  }

  function openInvoiceReturnPrintModal(ret) {
    if (!els.printModal || !ret) return;
    const branch = getBranch();
    const cur = ret.currency || state.defaultCurrency || 'QAR';
    const items = Array.isArray(ret.items) && ret.items.length > 0
      ? ret.items
      : [{ pkg: 'MEMBERSHIP REFUND', qty: 1, unit: ret.duration || 'MONTH', rate: Number(ret.paidAmount || 0) }];
    const totalAmt = items.reduce(function (a, i) { return a + Number(i.rate || 0); }, 0);

    els.printModal.innerHTML =
      '<div class="modal-box wide">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Invoice Return / Credit Note</h2>' +
      '    <button type="button" id="x-rp-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="receipt-print-wrap">' +
      '    <div class="no-print" style="max-width:860px;margin:0 auto 12px;display:flex;justify-content:flex-end;">' +
      '      <button type="button" id="rp-print-btn" class="cust-act-btn slate" style="height:36px;padding:0 18px;border-radius:9999px;">⎙ Print</button>' +
      '    </div>' +
      '    <div class="receipt-print-sheet">' +
      '      <div class="rp-header-grid">' +
      '        <div class="rp-logo-box">' +
      '          <img src="/assets/aistudio/nexilo-logo_7004142c.png" alt="Nexilo" referrerpolicy="no-referrer" />' +
      '          <span style="font-size:9px;font-weight:700;letter-spacing:0.12em;margin-top:4px;color:#2dd4bf;">FITMATE</span>' +
      '        </div>' +
      '        <div style="text-align:center;">' +
      '          <div style="font-size:20px;font-weight:700;letter-spacing:0.03em;color:#111827;">' + esc((branch.company || 'EAGLE FITNESS').toUpperCase()) + ' — ' + esc((ret.branch || branch.branch || 'WUKAIR').toUpperCase()) + '</div>' +
      '          <div style="font-size:12px;color:#374151;margin-top:2px;">Al Mashaf Plaza, Building No. 18, Zone No. 91, DOHA - QATAR</div>' +
      '          <div style="font-size:12px;color:#374151;">Tel: 44696827, Mob: 77720781</div>' +
      '        </div>' +
      '        <div></div>' +
      '      </div>' +
      '      <div class="rp-section-title">INVOICE RETURN / CREDIT NOTE</div>' +
      '      <div class="rp-meta-cols">' +
      '        <table class="rp-box-table">' +
      '          <tr><td class="rp-lbl">Doc#</td><td>' + esc(ret.docNo || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Customer</td><td>' + esc(ret.customerLabel || ((ret.customerCode || '') + '-' + (ret.customerName || ''))) + '</td></tr>' +
      '          <tr><td class="rp-lbl">Bill No#</td><td>' + esc(ret.billNo || '—') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Description</td><td>' + esc(ret.description || '—') + '</td></tr>' +
      '        </table>' +
      '        <table class="rp-box-table">' +
      '          <tr><td class="rp-lbl">Return Date</td><td>' + esc(ret.date || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Document Type</td><td>' + esc(ret.docType || 'CASH') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Department</td><td>' + esc(ret.department || 'GENERAL') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Currency</td><td>' + esc(cur) + ' (Rate: ' + esc(ret.currencyRate || 1) + ')</td></tr>' +
      '        </table>' +
      '      </div>' +
      '      <table class="rp-pricing-table">' +
      '        <thead><tr><th style="width:55px;">Sl No</th><th style="text-align:left;">Package</th><th>Qty</th><th>Unit</th><th style="text-align:right;">Item Rate (' + esc(cur) + ')</th></tr></thead>' +
      '        <tbody>' +
      items.map(function (it, idx) {
        return '<tr><td>' + (idx + 1) + '</td><td style="text-align:left;">' + esc(it.pkg || '') + '</td><td>' + Number(it.qty || 1) + '</td><td>' + esc(it.unit || 'MONTH') + '</td><td style="text-align:right;font-weight:600;">' + Number(it.rate || 0).toFixed(2) + '</td></tr>';
      }).join('') +
      '        </tbody>' +
      '        <tfoot><tr><td colspan="4" style="text-align:right;font-weight:700;background:#f9fafb;">Total Return (' + esc(cur) + ')</td><td style="text-align:right;font-weight:700;background:#f9fafb;">' + totalAmt.toFixed(2) + '</td></tr></tfoot>' +
      '      </table>' +
      '      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:42px;font-size:12px;text-align:center;">' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Prepared By</div>' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Approved By</div>' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Member Signature</div>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.printModal.classList.remove('hidden');
    const closeRp = function () { els.printModal.classList.add('hidden'); };
    const xBtn = document.getElementById('x-rp-modal');
    if (xBtn) xBtn.onclick = closeRp;
    els.printModal.onclick = function (e) { if (e.target === els.printModal) closeRp(); };
    const pBtn = document.getElementById('rp-print-btn');
    if (pBtn) pBtn.onclick = function () { window.print(); };
  }

  function commitJournals(nextList) {
    state.journals = D.saveJournalsData(nextList);
    if (state.activeNav === 'tx-journal' || state.activeNav === 'rep-custom') {
      renderMainViewport();
    }
  }

  function nextJournalDocNo() {
    const seqs = (state.journals || []).map(function (j) {
      const m = /(\d+)$/.exec(String(j.docNo || ''));
      return m ? Number(m[1]) : 6;
    });
    const nextSeq = (seqs.length ? Math.max.apply(null, seqs) : 6) + 1;
    return '0010\\JV\\26\\' + String(nextSeq).padStart(4, '0');
  }

  function openJournalModal(journalId) {
    const existing = journalId ? (state.journals || []).find(function (j) { return j.id === journalId; }) : null;
    const branch = getBranch();
    const accounts = D.JOURNAL_ACCOUNTS || ['CASH IN HAND', 'BANK GYM ACCOUNT'];
    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : {
          id: '',
          docNo: nextJournalDocNo(),
          docDate: '14-DEC-2026',
          branch: String(branch.branch || 'WUKAIR').toUpperCase(),
          currency: state.defaultCurrency || 'QAR',
          currencyRate: 1,
          description: '',
          postedBy: (state.session && state.session.email) || 'admin@eaglefitness.com',
          lines: [
            { id: 'jl-' + Date.now() + '-1', account: accounts[0] || 'CASH IN HAND', description: '', debit: 0, credit: 0 },
            { id: 'jl-' + Date.now() + '-2', account: accounts[1] || 'BANK GYM ACCOUNT', description: '', debit: 0, credit: 0 },
          ],
        };
    if (!Array.isArray(draft.lines) || draft.lines.length === 0) {
      draft.lines = [
        { id: 'jl-' + Date.now() + '-1', account: accounts[0] || 'CASH IN HAND', description: '', debit: 0, credit: 0 },
        { id: 'jl-' + Date.now() + '-2', account: accounts[1] || 'BANK GYM ACCOUNT', description: '', debit: 0, credit: 0 },
      ];
    }
    draft.lines.forEach(function (ln, idx) {
      if (!ln.id) ln.id = 'jl-' + Date.now() + '-' + idx;
    });

    state.journalModal = {
      isEdit: Boolean(existing),
      id: existing ? existing.id : null,
      draft: draft,
      lineSearch: '',
      selectedIds: {},
    };
    renderJournalModal();
  }

  function syncJournalDraftFromInputs() {
    const jm = state.journalModal;
    if (!jm || !els.secondaryModal) return;
    const d = jm.draft;
    const g = function (id) {
      const el = document.getElementById(id);
      return el && 'value' in el ? String(el.value) : '';
    };
    if (document.getElementById('jrn-doc')) d.docNo = g('jrn-doc').trim() || d.docNo;
    const dateIso = g('jrn-date');
    if (dateIso) d.docDate = toDisplayDate(dateIso);
    if (document.getElementById('jrn-branch')) d.branch = g('jrn-branch');
    if (document.getElementById('jrn-currency')) d.currency = g('jrn-currency');
    if (document.getElementById('jrn-rate')) d.currencyRate = Math.max(0.01, Number(g('jrn-rate')) || 1);
    if (document.getElementById('jrn-desc')) d.description = g('jrn-desc').trim();

    (d.lines || []).forEach(function (ln, idx) {
      const accEl = els.secondaryModal.querySelector('[data-jrn-acc="' + idx + '"]');
      const descEl = els.secondaryModal.querySelector('[data-jrn-desc="' + idx + '"]');
      const debEl = els.secondaryModal.querySelector('[data-jrn-deb="' + idx + '"]');
      const crdEl = els.secondaryModal.querySelector('[data-jrn-crd="' + idx + '"]');
      if (accEl && 'value' in accEl) ln.account = String(accEl.value);
      if (descEl && 'value' in descEl) ln.description = String(descEl.value).trim();
      if (debEl && 'value' in debEl) ln.debit = Math.max(0, Number(debEl.value) || 0);
      if (crdEl && 'value' in crdEl) ln.credit = Math.max(0, Number(crdEl.value) || 0);
    });
  }

  function renderJournalModal() {
    const jm = state.journalModal;
    if (!jm || !els.secondaryModal) return;
    const d = jm.draft;
    const isEdit = jm.isEdit;
    const accounts = D.JOURNAL_ACCOUNTS || ['CASH IN HAND', 'BANK GYM ACCOUNT'];
    const branchOptions = ['WUKAIR', 'DOHA CENTRAL', 'AL WAKRAH'];
    if (d.branch && branchOptions.indexOf(String(d.branch).toUpperCase()) === -1) {
      branchOptions.unshift(String(d.branch).toUpperCase());
    }
    const currencies = ['QAR', 'USD', 'AED', 'SAR'];

    const qLine = String(jm.lineSearch || '').trim().toLowerCase();
    const totalDebit = (d.lines || []).reduce(function (s, l) { return s + Math.max(0, Number(l.debit || 0)); }, 0);
    const totalCredit = (d.lines || []).reduce(function (s, l) { return s + Math.max(0, Number(l.credit || 0)); }, 0);
    const diff = Math.abs(totalDebit - totalCredit);
    const isBalanced = totalDebit > 0 && diff < 0.01;
    const checkedCount = (d.lines || []).filter(function (ln) { return Boolean(jm.selectedIds[ln.id]); }).length;

    const lineRowsHtml = (d.lines || []).map(function (ln, idx) {
      const hay = [ln.account, ln.description, ln.debit, ln.credit].join(' ').toLowerCase();
      const hiddenStyle = qLine && !hay.includes(qLine) ? 'display:none;' : '';
      const isChecked = Boolean(jm.selectedIds[ln.id]);
      const accOpts = accounts.indexOf(ln.account) === -1 && ln.account ? [ln.account].concat(accounts) : accounts;
      return (
        '<tr data-jrn-row="' + esc(ln.id) + '" style="' + hiddenStyle + '">' +
        '  <td style="text-align:center;width:36px;"><input type="checkbox" class="rpt-chip-chk" data-jrn-chk="' + esc(ln.id) + '"' + (isChecked ? ' checked' : '') + ' /></td>' +
        '  <td class="font-mono" style="text-align:center;width:54px;color:var(--text-muted);">' + (idx + 1) + '</td>' +
        '  <td style="min-width:230px;"><select class="petty-cell-input" data-jrn-acc="' + idx + '">' +
        accOpts.map(function (a) { return '<option value="' + esc(a) + '"' + (a === ln.account ? ' selected' : '') + '>' + esc(a) + '</option>'; }).join('') +
        '  </select></td>' +
        '  <td style="min-width:220px;"><input type="text" class="petty-cell-input" data-jrn-desc="' + idx + '" value="' + esc(ln.description || '') + '" placeholder="Line narration..." /></td>' +
        '  <td style="min-width:120px;"><input type="number" step="0.01" min="0" class="petty-cell-input font-mono" style="text-align:right;" data-jrn-deb="' + idx + '" value="' + esc(Number(ln.debit || 0).toFixed(2)) + '" /></td>' +
        '  <td style="min-width:120px;"><input type="number" step="0.01" min="0" class="petty-cell-input font-mono" style="text-align:right;" data-jrn-crd="' + idx + '" value="' + esc(Number(ln.credit || 0).toFixed(2)) + '" /></td>' +
        '</tr>'
      );
    }).join('');

    els.secondaryModal.innerHTML =
      '<div class="modal-box wide" style="max-width:1100px;height:auto;max-height:calc(100vh - 32px);">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Journal</h2>' +
      '    <button type="button" id="x-jrn-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <form id="jrn-form" class="modal-body" style="padding:18px 20px;">' +
      '    <div class="petty-top-row-5">' +
      '      <div><label class="field-label" for="jrn-doc">Doc#<span class="required-mark">*</span></label><input id="jrn-doc" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.docNo || '') + '" /></div>' +
      '      <div><label class="field-label" for="jrn-date">Doc Date<span class="required-mark">*</span></label><input id="jrn-date" required type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(toIsoDate(d.docDate) || '2026-12-14') + '" /></div>' +
      '      <div><label class="field-label" for="jrn-branch">Branch</label><select id="jrn-branch" class="form-input" style="height:38px;font-size:12px;">' +
      branchOptions.map(function (b) { return '<option value="' + esc(b) + '"' + (String(d.branch || '').toUpperCase() === b ? ' selected' : '') + '>' + esc(b) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="jrn-currency">Currency</label><select id="jrn-currency" class="form-input" style="height:38px;font-size:12px;">' +
      currencies.map(function (c) { return '<option value="' + esc(c) + '"' + (d.currency === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="jrn-rate">Currency Rate<span class="required-mark">*</span></label><input id="jrn-rate" required type="number" step="0.01" min="0.01" class="form-input font-mono" style="height:38px;font-size:12px;text-align:right;" value="' + esc(d.currencyRate || 1) + '" /></div>' +
      '    </div>' +
      '    <div style="margin-bottom:10px;"><label class="field-label" for="jrn-desc">Description</label><input id="jrn-desc" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(d.description || '') + '" placeholder="Journal voucher summary / narration..." /></div>' +
      '    <div class="petty-quick-actions">' +
      '      <span style="font-size:11px;color:var(--text-muted);">Posted by: <strong style="color:var(--text-primary);">' + esc(d.postedBy || 'admin@eaglefitness.com') + '</strong></span>' +
      '      <div style="display:flex;align-items:center;gap:8px;">' +
      '        <button type="button" id="jrn-fill-desc-btn" class="petty-icon-btn green" title="Copy header Description to all journal lines">⎘ Fill Line Descriptions</button>' +
      '        <button type="button" id="jrn-print-btn" class="petty-icon-btn print" title="Print Journal Voucher">⎙ Print Voucher</button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="petty-items-card">' +
      '      <div class="petty-items-toolbar">' +
      '        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
      '          <input type="search" id="jrn-line-search" class="search-input" style="width:220px;height:32px;padding-left:12px;font-size:12px;" value="' + esc(jm.lineSearch || '') + '" placeholder="Search: All Text Columns..." />' +
      '          <button type="button" id="jrn-del-lines-btn" class="rpt-tool-btn" style="' + (checkedCount === 0 ? 'opacity:0.55;' : 'color:var(--danger);border-color:rgba(220,38,38,0.35);') + '"' + (checkedCount === 0 ? ' disabled' : '') + '>🗑 Delete Record' + (checkedCount > 0 ? ' (' + checkedCount + ')' : '') + '</button>' +
      '          <button type="button" id="jrn-add-line-btn" class="rpt-tool-btn">+ Add Record</button>' +
      '        </div>' +
      '        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:12px;color:var(--text-muted);">' +
      '          <span>Debit: <strong id="jrn-tot-deb" class="font-mono tabular-nums" style="color:var(--text-primary);">' + totalDebit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></span>' +
      '          <span>Credit: <strong id="jrn-tot-crd" class="font-mono tabular-nums" style="color:var(--text-primary);">' + totalCredit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></span>' +
      '          <span id="jrn-bal-tag" class="jrn-bal-tag ' + (isBalanced ? 'ok' : 'err') + '">' + (isBalanced ? '✓ Balanced' : (totalDebit === 0 && totalCredit === 0 ? 'Enter Debit & Credit' : 'Out of balance: ' + diff.toFixed(2))) + '</span>' +
      '        </div>' +
      '      </div>' +
      '      <div class="data-table-wrap" style="max-height:240px;overflow:auto;">' +
      '        <table class="data-table compact" style="font-size:11.5px;">' +
      '          <thead><tr>' +
      '            <th style="text-align:center;width:36px;"><input type="checkbox" id="jrn-select-all" class="rpt-chip-chk"' + ((d.lines || []).length > 0 && checkedCount === (d.lines || []).length ? ' checked' : '') + ' /></th>' +
      '            <th style="text-align:center;width:54px;">Sl No</th>' +
      '            <th style="text-align:left;">Account</th>' +
      '            <th style="text-align:left;">Description</th>' +
      '            <th style="text-align:right;">Debit</th>' +
      '            <th style="text-align:right;">Credit</th>' +
      '          </tr></thead>' +
      '          <tbody>' + lineRowsHtml + '</tbody>' +
      '        </table>' +
      '      </div>' +
      '    </div>' +
      '  </form>' +
      '  <div class="modal-footer">' +
      '    <button type="button" id="jrn-cancel-btn" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      (isEdit ? '<button type="button" id="jrn-delete-btn" class="btn-danger-soft">Delete</button>' : '') +
      '      <button type="submit" form="jrn-form" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">' + (isEdit ? 'Apply Changes' : 'Create') + '</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.secondaryModal.classList.remove('hidden');

    const closeJrn = function () {
      els.secondaryModal.classList.add('hidden');
      state.journalModal = null;
    };
    const xBtn = document.getElementById('x-jrn-modal');
    if (xBtn) xBtn.onclick = closeJrn;
    const cancelBtn = document.getElementById('jrn-cancel-btn');
    if (cancelBtn) cancelBtn.onclick = closeJrn;
    els.secondaryModal.onclick = function (e) {
      if (e.target === els.secondaryModal) closeJrn();
    };

    const refreshLiveBalance = function () {
      let deb = 0;
      let crd = 0;
      els.secondaryModal.querySelectorAll('[data-jrn-deb]').forEach(function (inp) {
        if (inp instanceof HTMLInputElement) deb += Math.max(0, Number(inp.value) || 0);
      });
      els.secondaryModal.querySelectorAll('[data-jrn-crd]').forEach(function (inp) {
        if (inp instanceof HTMLInputElement) crd += Math.max(0, Number(inp.value) || 0);
      });
      const debEl = document.getElementById('jrn-tot-deb');
      const crdEl = document.getElementById('jrn-tot-crd');
      const tagEl = document.getElementById('jrn-bal-tag');
      if (debEl) debEl.textContent = deb.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      if (crdEl) crdEl.textContent = crd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const dDiff = Math.abs(deb - crd);
      const ok = deb > 0 && dDiff < 0.01;
      if (tagEl) {
        tagEl.className = 'jrn-bal-tag ' + (ok ? 'ok' : 'err');
        tagEl.textContent = ok ? '✓ Balanced' : (deb === 0 && crd === 0 ? 'Enter Debit & Credit' : 'Out of balance: ' + dDiff.toFixed(2));
      }
    };

    els.secondaryModal.querySelectorAll('[data-jrn-deb], [data-jrn-crd]').forEach(function (inp) {
      if (inp instanceof HTMLInputElement) inp.oninput = refreshLiveBalance;
    });

    const lineSearchEl = document.getElementById('jrn-line-search');
    if (lineSearchEl instanceof HTMLInputElement) {
      lineSearchEl.oninput = function () {
        jm.lineSearch = lineSearchEl.value;
        const fq = jm.lineSearch.trim().toLowerCase();
        els.secondaryModal.querySelectorAll('[data-jrn-row]').forEach(function (tr) {
          if (!(tr instanceof HTMLElement)) return;
          const acc = tr.querySelector('[data-jrn-acc]');
          const dsc = tr.querySelector('[data-jrn-desc]');
          const deb = tr.querySelector('[data-jrn-deb]');
          const crd = tr.querySelector('[data-jrn-crd]');
          const hay = [
            acc && 'value' in acc ? acc.value : '',
            dsc && 'value' in dsc ? dsc.value : '',
            deb && 'value' in deb ? deb.value : '',
            crd && 'value' in crd ? crd.value : '',
          ].join(' ').toLowerCase();
          tr.style.display = !fq || hay.includes(fq) ? '' : 'none';
        });
      };
    }

    const syncDelLinesBtn = function () {
      const cnt = (d.lines || []).filter(function (ln) { return Boolean(jm.selectedIds[ln.id]); }).length;
      const delBtn = document.getElementById('jrn-del-lines-btn');
      if (delBtn instanceof HTMLButtonElement) {
        delBtn.disabled = cnt === 0;
        delBtn.style.opacity = cnt === 0 ? '0.55' : '1';
        delBtn.style.color = cnt === 0 ? '' : 'var(--danger)';
        delBtn.style.borderColor = cnt === 0 ? '' : 'rgba(220,38,38,0.35)';
        delBtn.textContent = cnt > 0 ? '🗑 Delete Record (' + cnt + ')' : '🗑 Delete Record';
      }
      const selAll = document.getElementById('jrn-select-all');
      if (selAll instanceof HTMLInputElement) {
        selAll.checked = (d.lines || []).length > 0 && cnt === (d.lines || []).length;
      }
    };

    const selAllChk = document.getElementById('jrn-select-all');
    if (selAllChk instanceof HTMLInputElement) {
      selAllChk.onchange = function () {
        const checked = selAllChk.checked;
        (d.lines || []).forEach(function (ln) { jm.selectedIds[ln.id] = checked; });
        els.secondaryModal.querySelectorAll('[data-jrn-chk]').forEach(function (cb) {
          if (cb instanceof HTMLInputElement) cb.checked = checked;
        });
        syncDelLinesBtn();
      };
    }

    els.secondaryModal.querySelectorAll('[data-jrn-chk]').forEach(function (cb) {
      if (!(cb instanceof HTMLInputElement)) return;
      cb.onchange = function () {
        const id = cb.getAttribute('data-jrn-chk');
        jm.selectedIds[id] = cb.checked;
        syncDelLinesBtn();
      };
    });

    const addLineBtn = document.getElementById('jrn-add-line-btn');
    if (addLineBtn) {
      addLineBtn.onclick = function () {
        syncJournalDraftFromInputs();
        d.lines.push({
          id: 'jl-' + Date.now() + '-' + d.lines.length,
          account: accounts[0] || 'CASH IN HAND',
          description: d.description || '',
          debit: 0,
          credit: 0,
        });
        renderJournalModal();
      };
    }

    const delLinesBtn = document.getElementById('jrn-del-lines-btn');
    if (delLinesBtn) {
      delLinesBtn.onclick = function () {
        syncJournalDraftFromInputs();
        const remaining = (d.lines || []).filter(function (ln) { return !jm.selectedIds[ln.id]; });
        if (remaining.length < 2) {
          showToast('Journal voucher requires at least 2 lines.');
          return;
        }
        d.lines = remaining;
        jm.selectedIds = {};
        renderJournalModal();
      };
    }

    const fillDescBtn = document.getElementById('jrn-fill-desc-btn');
    if (fillDescBtn) {
      fillDescBtn.onclick = function () {
        syncJournalDraftFromInputs();
        (d.lines || []).forEach(function (ln) {
          if (d.description) ln.description = d.description;
        });
        renderJournalModal();
        showToast('Applied header description to all journal lines.');
      };
    }

    const printBtn = document.getElementById('jrn-print-btn');
    if (printBtn) {
      printBtn.onclick = function () {
        syncJournalDraftFromInputs();
        openJournalPrintModal(d);
      };
    }

    const delVoucherBtn = document.getElementById('jrn-delete-btn');
    if (delVoucherBtn && isEdit) {
      delVoucherBtn.onclick = function () {
        const next = (state.journals || []).filter(function (j) { return j.id !== jm.id; });
        closeJrn();
        commitJournals(next);
        showToast('Journal voucher deleted.');
      };
    }

    const jrnForm = document.getElementById('jrn-form');
    if (jrnForm) {
      jrnForm.onsubmit = function (e) {
        e.preventDefault();
        syncJournalDraftFromInputs();
        if (!d.docNo || !d.docDate) {
          showToast('Doc# and Doc Date are required.');
          return;
        }
        const sumDeb = (d.lines || []).reduce(function (s, l) { return s + Math.max(0, Number(l.debit || 0)); }, 0);
        const sumCrd = (d.lines || []).reduce(function (s, l) { return s + Math.max(0, Number(l.credit || 0)); }, 0);
        if (sumDeb <= 0) {
          showToast('Total Debit & Credit must be greater than 0.');
          return;
        }
        if (Math.abs(sumDeb - sumCrd) >= 0.01) {
          showToast('Journal voucher is out of balance. Total Debit must equal Total Credit.');
          return;
        }
        const saved = Object.assign({}, d, {
          id: isEdit ? jm.id : 'jrn-' + Date.now(),
          postedBy: d.postedBy || (state.session && state.session.email) || 'admin@eaglefitness.com',
        });
        const nextList = isEdit
          ? (state.journals || []).map(function (j) { return j.id === jm.id ? saved : j; })
          : [saved].concat(state.journals || []);
        closeJrn();
        commitJournals(nextList);
        showToast('Journal voucher ' + saved.docNo + ' saved.');
      };
    }
  }

  function openJournalPrintModal(jrn) {
    if (!els.printModal || !jrn) return;
    const branch = getBranch();
    const cur = jrn.currency || state.defaultCurrency || 'QAR';
    const lines = Array.isArray(jrn.lines) ? jrn.lines : [];
    const totalDeb = lines.reduce(function (s, l) { return s + Number(l.debit || 0); }, 0);
    const totalCrd = lines.reduce(function (s, l) { return s + Number(l.credit || 0); }, 0);

    els.printModal.innerHTML =
      '<div class="modal-box wide">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Journal Voucher Print</h2>' +
      '    <button type="button" id="x-rp-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="receipt-print-wrap">' +
      '    <div class="no-print" style="max-width:860px;margin:0 auto 12px;display:flex;justify-content:flex-end;">' +
      '      <button type="button" id="rp-print-btn" class="cust-act-btn slate" style="height:36px;padding:0 18px;border-radius:9999px;">⎙ Print</button>' +
      '    </div>' +
      '    <div class="receipt-print-sheet">' +
      '      <div class="rp-header-grid">' +
      '        <div class="rp-logo-box">' +
      '          <img src="/assets/aistudio/nexilo-logo_7004142c.png" alt="Nexilo" referrerpolicy="no-referrer" />' +
      '          <span style="font-size:9px;font-weight:700;letter-spacing:0.12em;margin-top:4px;color:#2dd4bf;">FITMATE</span>' +
      '        </div>' +
      '        <div style="text-align:center;">' +
      '          <div style="font-size:20px;font-weight:700;letter-spacing:0.03em;color:#111827;">' + esc((branch.company || 'EAGLE FITNESS').toUpperCase()) + ' — ' + esc((jrn.branch || branch.branch || 'WUKAIR').toUpperCase()) + '</div>' +
      '          <div style="font-size:12px;color:#374151;margin-top:2px;">Al Mashaf Plaza, Building No. 18, Zone No. 91, DOHA - QATAR</div>' +
      '          <div style="font-size:12px;color:#374151;">Tel: 44696827, Mob: 77720781</div>' +
      '        </div>' +
      '        <div></div>' +
      '      </div>' +
      '      <div class="rp-section-title">JOURNAL VOUCHER</div>' +
      '      <div class="rp-meta-cols">' +
      '        <table class="rp-box-table">' +
      '          <tr><td class="rp-lbl">Doc#</td><td>' + esc(jrn.docNo || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Branch</td><td>' + esc(jrn.branch || 'WUKAIR') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Description</td><td>' + esc(jrn.description || '—') + '</td></tr>' +
      '        </table>' +
      '        <table class="rp-box-table">' +
      '          <tr><td class="rp-lbl">Doc Date</td><td>' + esc(jrn.docDate || '') + '</td></tr>' +
      '          <tr><td class="rp-lbl">Currency</td><td>' + esc(cur) + ' (Rate: ' + esc(jrn.currencyRate || 1) + ')</td></tr>' +
      '          <tr><td class="rp-lbl">Posted By</td><td>' + esc(jrn.postedBy || 'admin@eaglefitness.com') + '</td></tr>' +
      '        </table>' +
      '      </div>' +
      '      <table class="rp-pricing-table">' +
      '        <thead><tr><th style="width:55px;">Sl No</th><th style="text-align:left;">Account</th><th style="text-align:left;">Description</th><th style="text-align:right;">Debit (' + esc(cur) + ')</th><th style="text-align:right;">Credit (' + esc(cur) + ')</th></tr></thead>' +
      '        <tbody>' +
      lines.map(function (ln, idx) {
        return '<tr><td>' + (idx + 1) + '</td><td style="text-align:left;">' + esc(ln.account || '') + '</td><td style="text-align:left;">' + esc(ln.description || '') + '</td><td style="text-align:right;font-weight:600;">' + Number(ln.debit || 0).toFixed(2) + '</td><td style="text-align:right;font-weight:600;">' + Number(ln.credit || 0).toFixed(2) + '</td></tr>';
      }).join('') +
      '        </tbody>' +
      '        <tfoot><tr><td colspan="3" style="text-align:right;font-weight:700;background:#f9fafb;">Totals (' + esc(cur) + ')</td><td style="text-align:right;font-weight:700;background:#f9fafb;">' + totalDeb.toFixed(2) + '</td><td style="text-align:right;font-weight:700;background:#f9fafb;">' + totalCrd.toFixed(2) + '</td></tr></tfoot>' +
      '      </table>' +
      '      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:42px;font-size:12px;text-align:center;">' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Prepared By</div>' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Checked By</div>' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Approved By</div>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.printModal.classList.remove('hidden');
    const closeRp = function () { els.printModal.classList.add('hidden'); };
    const xBtn = document.getElementById('x-rp-modal');
    if (xBtn) xBtn.onclick = closeRp;
    els.printModal.onclick = function (e) { if (e.target === els.printModal) closeRp(); };
    const pBtn = document.getElementById('rp-print-btn');
    if (pBtn) pBtn.onclick = function () { window.print(); };
  }

  /* ============================================================
     HR: Employee Profile, Mark Attendance & Payroll Print Modals
     ============================================================ */
  function openEmployeeProfileModal(empId) {
    const existing = empId ? (state.employees || []).find((e) => e.id === empId || e.empCode === empId) : null;
    const nums = (state.employees || []).map((e) => Number(String(e.empCode || '').replace(/\D+/g, '')) || 0);
    const nextNum = (nums.length ? Math.max.apply(null, nums) : 0) + 1;
    const pad3 = nextNum < 10 ? '00' + nextNum : nextNum < 100 ? '0' + nextNum : String(nextNum);

    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : {
          id: '',
          empCode: 'EMP-' + pad3,
          name: '',
          designation: 'Personal Trainer',
          department: 'PERSONAL TRAINING',
          branch: 'WUKAIR',
          shift: '09:00 - 18:00',
          shiftLabel: '09 AM – 06 PM',
          biometricId: 'BIO-' + (100 + nextNum),
          mobile: '',
          email: '',
          qid: '',
          nationality: 'Qatar',
          gender: 'Male',
          joiningDate: toDisplayDate('2026-12-14'),
          basicSalary: 3000,
          allowance: 300,
          ptCommissionPct: 30,
          emergencyContact: '',
          status: 'ACTIVE',
          avatar: '',
          notes: '',
        };

    state.hrEmployeeModal = {
      id: existing ? existing.id : null,
      draft: draft,
      payrollMonth: state.hrPayrollMonth && state.hrPayrollMonth !== 'ALL' ? state.hrPayrollMonth : 'DEC/2026',
    };
    renderEmployeeProfileModal();
  }

  function syncEmployeeModalDraftFromInputs() {
    const m = state.hrEmployeeModal;
    if (!m) return;
    const d = m.draft;
    const gv = (id) => {
      const el = document.getElementById(id);
      return el ? el.value : null;
    };
    if (gv('emp-code') !== null) d.empCode = gv('emp-code').trim().toUpperCase();
    if (gv('emp-name') !== null) d.name = gv('emp-name').trim();
    if (gv('emp-desig') !== null) d.designation = gv('emp-desig').trim();
    if (gv('emp-dept') !== null) d.department = gv('emp-dept');
    if (gv('emp-branch') !== null) d.branch = gv('emp-branch');
    if (gv('emp-status') !== null) d.status = gv('emp-status');
    if (gv('emp-shift') !== null) d.shift = gv('emp-shift').trim();
    if (gv('emp-shift-label') !== null) d.shiftLabel = gv('emp-shift-label').trim();
    if (gv('emp-bio-id') !== null) d.biometricId = gv('emp-bio-id').trim().toUpperCase();
    if (gv('emp-mobile') !== null) d.mobile = gv('emp-mobile').trim();
    if (gv('emp-email') !== null) d.email = gv('emp-email').trim();
    if (gv('emp-qid') !== null) d.qid = gv('emp-qid').trim();
    if (gv('emp-nat') !== null) d.nationality = gv('emp-nat').trim();
    if (gv('emp-gender') !== null) d.gender = gv('emp-gender');
    const joinIso = gv('emp-join-iso');
    if (joinIso) d.joiningDate = toDisplayDate(joinIso);
    if (gv('emp-emerg') !== null) d.emergencyContact = gv('emp-emerg').trim();
    if (gv('emp-salary') !== null) d.basicSalary = Number(gv('emp-salary')) || 0;
    if (gv('emp-allow') !== null) d.allowance = Number(gv('emp-allow')) || 0;
    if (gv('emp-pt-pct') !== null) d.ptCommissionPct = Number(gv('emp-pt-pct')) || 0;
    if (gv('emp-notes') !== null) d.notes = gv('emp-notes').trim();
  }

  function renderEmployeeProfileModal() {
    const m = state.hrEmployeeModal;
    if (!m || !els.actionModal) return;
    const d = m.draft;
    const isEdit = Boolean(m.id);
    const cur = state.defaultCurrency || 'QAR';
    const joinIso = toIsoDate(d.joiningDate) || '2026-12-14';
    const payrollMonths = getAvailablePayrollMonths();
    const activePm = m.payrollMonth || 'DEC/2026';

    const empLogs = (state.staffAttendance || []).filter(
      (l) =>
        (l.empId === (d.id || '__none__') || l.empCode === d.empCode) &&
        String(l.payrollMonth || '').toUpperCase() === String(activePm).toUpperCase()
    );
    let pCnt = 0, lCnt = 0, hCnt = 0, aCnt = 0, lvCnt = 0, totWork = 0, totOt = 0;
    empLogs.forEach((l) => {
      const s = String(l.status || '').toUpperCase();
      if (s === 'PRESENT') pCnt++;
      else if (s === 'LATE') lCnt++;
      else if (s === 'HALF DAY') hCnt++;
      else if (s === 'ABSENT') aCnt++;
      else if (s === 'LEAVE') lvCnt++;
      totWork += Number(l.workHrs || 0);
      totOt += Number(l.otHrs || 0);
    });
    const attPct = empLogs.length > 0 ? (((pCnt + lCnt + hCnt * 0.5) / empLogs.length) * 100).toFixed(1) : '0.0';

    const statusCls = d.status === 'ACTIVE' ? 'active' : d.status === 'ON LEAVE' ? 'warn' : 'inactive';

    const bodyHtml =
      '<div class="customer-action-bar">' +
      '  <div class="customer-action-group">' +
      (isEdit ? '<button type="button" class="cust-act-btn amber" id="emp-mark-att-btn">+ Mark Attendance</button>' : '') +
      (isEdit ? '<button type="button" class="cust-act-btn slate" id="emp-view-att-btn">View Logs (' + esc(activePm) + ')</button>' : '') +
      (isEdit ? '<button type="button" class="cust-act-btn" id="emp-print-btn">⎙ Print Profile</button>' : '') +
      '  </div>' +
      '  <div class="customer-action-group">' +
      '    <span class="status-badge ' + statusCls + '">' + esc(d.status || 'ACTIVE') + '</span>' +
      '    <span class="font-mono tabular-nums" style="font-size:11px;font-weight:700;color:var(--text-muted);">' + esc(d.biometricId || 'NO BIO ID') + '</span>' +
      '  </div>' +
      '</div>' +
      '<form id="emp-profile-form" class="modal-body">' +
      '  <div class="customer-top-grid">' +
      '    <div>' +
      '      <div class="photo-dropzone">' +
      '        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.6"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>' +
      '        <div style="font-size:13px;font-weight:700;color:var(--text-primary);">Staff Photo</div>' +
      '        <div style="font-size:11px;color:var(--text-muted);">Upload employee portrait</div>' +
      '        <label class="btn-primary" style="width:auto;height:28px;padding:0 12px;font-size:11px;cursor:pointer;margin-top:4px;">Choose File<input type="file" id="emp-photo-file" accept="image/*" class="sr-only" /></label>' +
      '      </div>' +
      '      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">' +
      '        <span style="font-size:11px;color:var(--text-muted);">Portrait</span>' +
      (d.avatar ? '<button type="button" id="emp-photo-remove" class="btn-link" style="font-size:11px;color:var(--danger);">Remove</button>' : '') +
      '      </div>' +
      '      <div class="customer-photo-card">' +
      (d.avatar
        ? '<img src="' + esc(d.avatar) + '" alt="' + esc(d.name || 'Employee') + '" referrerpolicy="no-referrer" />'
        : '<span style="font-size:28px;font-weight:700;color:var(--text-muted);">' + esc((d.name || 'E').charAt(0).toUpperCase()) + '</span>') +
      '      </div>' +
      '    </div>' +
      '    <div class="customer-fields-grid">' +
      '      <div><label class="field-label" for="emp-code">Emp Code#<span class="required-mark">*</span></label><input id="emp-code" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.empCode) + '" /></div>' +
      '      <div><label class="field-label" for="emp-name">Full Name<span class="required-mark">*</span></label><input id="emp-name" required type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(d.name) + '" placeholder="Staff full name" /></div>' +
      '      <div><label class="field-label" for="emp-desig">Designation<span class="required-mark">*</span></label><input id="emp-desig" required type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(d.designation || '') + '" /></div>' +
      '      <div><label class="field-label" for="emp-dept">Department</label><select id="emp-dept" class="form-input" style="height:38px;font-size:12px;">' +
      (D.STAFF_DEPARTMENTS || []).map((dp) => '<option value="' + esc(dp) + '"' + (d.department === dp ? ' selected' : '') + '>' + esc(dp) + '</option>').join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="emp-branch">Branch</label><select id="emp-branch" class="form-input" style="height:38px;font-size:12px;">' +
      D.FITMATE_BRANCHES.map((b) => '<option value="' + esc(b.branch.toUpperCase()) + '"' + (String(d.branch || '').toUpperCase() === b.branch.toUpperCase() ? ' selected' : '') + '>' + esc(b.branch.toUpperCase()) + '</option>').join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="emp-status">Employment Status</label><select id="emp-status" class="form-input" style="height:38px;font-size:12px;"><option value="ACTIVE"' + (d.status === 'ACTIVE' ? ' selected' : '') + '>ACTIVE</option><option value="ON LEAVE"' + (d.status === 'ON LEAVE' ? ' selected' : '') + '>ON LEAVE</option><option value="INACTIVE"' + (d.status === 'INACTIVE' ? ' selected' : '') + '>INACTIVE</option></select></div>' +
      '      <div><label class="field-label" for="emp-shift">Shift Window (24h)</label><input id="emp-shift" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.shift || '09:00 - 18:00') + '" placeholder="09:00 - 18:00" /></div>' +
      '      <div><label class="field-label" for="emp-shift-label">Shift Label</label><input id="emp-shift-label" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(d.shiftLabel || '') + '" placeholder="09 AM – 06 PM" /></div>' +
      '      <div><label class="field-label" for="emp-bio-id">Biometric ID#</label><input id="emp-bio-id" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.biometricId || '') + '" /></div>' +
      '      <div><label class="field-label" for="emp-mobile">Mobile<span class="required-mark">*</span></label><input id="emp-mobile" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.mobile || '') + '" /></div>' +
      '      <div><label class="field-label" for="emp-email">Work Email</label><input id="emp-email" type="email" class="form-input" style="height:38px;font-size:12px;" value="' + esc(d.email || '') + '" /></div>' +
      '      <div><label class="field-label" for="emp-qid">QID / Passport</label><input id="emp-qid" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.qid || '') + '" /></div>' +
      '      <div><label class="field-label" for="emp-nat">Nationality</label><input id="emp-nat" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(d.nationality || '') + '" /></div>' +
      '      <div><label class="field-label" for="emp-gender">Gender</label><select id="emp-gender" class="form-input" style="height:38px;font-size:12px;"><option value="Male"' + (d.gender === 'Male' ? ' selected' : '') + '>Male</option><option value="Female"' + (d.gender === 'Female' ? ' selected' : '') + '>Female</option></select></div>' +
      '      <div><label class="field-label" for="emp-join-iso">Joining Date</label><input id="emp-join-iso" type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(joinIso) + '" /></div>' +
      '      <div><label class="field-label" for="emp-emerg">Emergency Contact</label><input id="emp-emerg" type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(d.emergencyContact || '') + '" /></div>' +
      '      <div><label class="field-label" for="emp-salary">Basic Salary (' + esc(cur) + ')</label><input id="emp-salary" type="number" step="0.01" min="0" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + Number(d.basicSalary || 0) + '" /></div>' +
      '      <div><label class="field-label" for="emp-allow">Allowance (' + esc(cur) + ')</label><input id="emp-allow" type="number" step="0.01" min="0" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + Number(d.allowance || 0) + '" /></div>' +
      '      <div><label class="field-label" for="emp-pt-pct">PT Commission %</label><input id="emp-pt-pct" type="number" step="1" min="0" max="100" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + Number(d.ptCommissionPct || 0) + '" /></div>' +
      '      <div style="grid-column:1 / -1;"><label class="field-label" for="emp-notes">HR Notes</label><input id="emp-notes" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(d.notes || '') + '" placeholder="Shift rotation, leave dates, or certifications..." /></div>' +
      '    </div>' +
      '  </div>' +
      (isEdit
        ? '<div class="accordion-section" style="margin-top:16px;">' +
          '  <div style="padding:10px 14px;background:var(--bg-subtle);border-bottom:1px solid var(--border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
          '    <div style="font-size:12px;font-weight:700;color:var(--text-primary);">Monthly Attendance Summary — <span class="font-mono" style="color:var(--accent);">' + esc(activePm) + '</span></div>' +
          '    <div style="display:flex;align-items:center;gap:8px;">' +
          '      <select id="emp-prof-pm" class="filter-select font-mono" style="height:30px;font-size:11px;">' +
          payrollMonths.map((pm) => '<option value="' + esc(pm) + '"' + (activePm === pm ? ' selected' : '') + '>' + esc(pm) + '</option>').join('') +
          '      </select>' +
          '    </div>' +
          '  </div>' +
          '  <div class="accordion-body">' +
          '    <div class="hr-profile-scorecard">' +
          '      <div class="hr-score-item"><div class="hr-score-lbl">Attendance %</div><div class="hr-score-num" style="color:var(--accent);">' + attPct + '%</div></div>' +
          '      <div class="hr-score-item"><div class="hr-score-lbl">Present</div><div class="hr-score-num">' + pCnt + '</div></div>' +
          '      <div class="hr-score-item"><div class="hr-score-lbl">Late / Half Day</div><div class="hr-score-num" style="color:var(--amber);">' + lCnt + ' / ' + hCnt + '</div></div>' +
          '      <div class="hr-score-item"><div class="hr-score-lbl">Absent / Leave</div><div class="hr-score-num" style="color:var(--danger);">' + aCnt + ' / ' + lvCnt + '</div></div>' +
          '      <div class="hr-score-item"><div class="hr-score-lbl">Worked / OT Hrs</div><div class="hr-score-num">' + totWork.toFixed(1) + ' / ' + totOt.toFixed(1) + '</div></div>' +
          '    </div>' +
          '    <div class="data-table-wrap" style="max-height:210px;overflow:auto;">' +
          '      <table class="data-table compact" style="font-size:11px;">' +
          '        <thead><tr><th style="text-align:left;">Date</th><th style="text-align:center;">Day</th><th style="text-align:left;">Gate</th><th style="text-align:center;">In</th><th style="text-align:center;">Out</th><th style="text-align:right;">Work Hrs</th><th style="text-align:right;">OT Hrs</th><th style="text-align:center;">Status</th></tr></thead>' +
          '        <tbody>' +
          (empLogs.length === 0
            ? '<tr><td colspan="8" style="text-align:center;padding:20px;color:var(--text-muted);">No attendance logs recorded for ' + esc(activePm) + '.</td></tr>'
            : empLogs.slice(0, 15).map((l) => {
                const stU = String(l.status || '').toUpperCase();
                const badgeCls = stU === 'PRESENT' ? 'active' : stU === 'LEAVE' ? 'leave' : (stU === 'LATE' || stU === 'HALF DAY') ? 'warn' : 'blocked';
                return '<tr class="clickable-row" data-prof-att-id="' + esc(l.id) + '">' +
                  '<td class="font-mono">' + esc(l.date) + '</td>' +
                  '<td class="font-mono" style="text-align:center;">' + esc(l.dayName) + '</td>' +
                  '<td>' + esc(l.gate) + '</td>' +
                  '<td class="font-mono" style="text-align:center;">' + esc(l.checkIn) + '</td>' +
                  '<td class="font-mono" style="text-align:center;">' + esc(l.checkOut) + '</td>' +
                  '<td class="font-mono tabular-nums" style="text-align:right;">' + Number(l.workHrs || 0).toFixed(2) + '</td>' +
                  '<td class="font-mono tabular-nums" style="text-align:right;">' + Number(l.otHrs || 0).toFixed(2) + '</td>' +
                  '<td style="text-align:center;"><span class="status-badge ' + badgeCls + '">' + esc(l.status) + '</span></td>' +
                  '</tr>';
              }).join('')) +
          '        </tbody>' +
          '      </table>' +
          '    </div>' +
          '  </div>' +
          '</div>'
        : '') +
      '</form>';

    els.actionModal.innerHTML =
      '<div class="modal-box wide">' +
      '  <div class="modal-head">' +
      '    <div style="display:flex;align-items:center;gap:10px;"><h2 style="font-size:16px;font-weight:600;">Employee Profile</h2><span class="font-mono" style="font-size:12px;color:#7fe3f0;">· ' + esc(d.empCode + (d.name ? ' — ' + d.name : ' (New Staff)')) + '</span></div>' +
      '    <button type="button" id="x-emp-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      bodyHtml +
      '  <div class="modal-footer">' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      '      <button type="button" id="cancel-emp-modal" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
      (isEdit ? '<button type="button" id="delete-emp-btn" class="btn-danger-soft">Delete</button>' : '') +
      '    </div>' +
      '    <button type="submit" form="emp-profile-form" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">' + (isEdit ? 'Apply Changes' : 'Create Employee') + '</button>' +
      '  </div>' +
      '</div>';

    els.actionModal.classList.remove('hidden');

    const closeEmp = function () {
      els.actionModal.classList.add('hidden');
      state.hrEmployeeModal = null;
      state.activeModal = null;
    };

    const xBtn = document.getElementById('x-emp-modal');
    if (xBtn) xBtn.onclick = closeEmp;
    const cBtn = document.getElementById('cancel-emp-modal');
    if (cBtn) cBtn.onclick = closeEmp;
    els.actionModal.onclick = function (e) {
      if (e.target === els.actionModal) closeEmp();
    };

    const photoInput = document.getElementById('emp-photo-file');
    if (photoInput instanceof HTMLInputElement) {
      photoInput.onchange = function () {
        const file = photoInput.files && photoInput.files[0];
        if (!file) return;
        handleImageFile(file, function (dataUrl) {
          syncEmployeeModalDraftFromInputs();
          d.avatar = dataUrl;
          renderEmployeeProfileModal();
          showToast('Employee portrait updated.');
        });
      };
    }

    const rmPhoto = document.getElementById('emp-photo-remove');
    if (rmPhoto) {
      rmPhoto.onclick = function () {
        syncEmployeeModalDraftFromInputs();
        d.avatar = '';
        renderEmployeeProfileModal();
      };
    }

    const pmSel = document.getElementById('emp-prof-pm');
    if (pmSel instanceof HTMLSelectElement) {
      pmSel.onchange = function () {
        syncEmployeeModalDraftFromInputs();
        m.payrollMonth = pmSel.value || 'DEC/2026';
        renderEmployeeProfileModal();
      };
    }

    const markBtn = document.getElementById('emp-mark-att-btn');
    if (markBtn) {
      markBtn.onclick = function () {
        syncEmployeeModalDraftFromInputs();
        openStaffAttendanceModal(null, d.empCode);
      };
    }

    const viewAttBtn = document.getElementById('emp-view-att-btn');
    if (viewAttBtn) {
      viewAttBtn.onclick = function () {
        closeEmp();
        state.hrPayrollMonth = activePm;
        state.hrDetailsEmpCode = d.empCode;
        state.activeNav = 'hr-att-details';
        state.hrOpen = true;
        state.tablePage = 1;
        renderAll();
      };
    }

    const printBtn = document.getElementById('emp-print-btn');
    if (printBtn) {
      printBtn.onclick = function () {
        syncEmployeeModalDraftFromInputs();
        openHrPrintModal('employee-profile', { employee: d, payrollMonth: activePm });
      };
    }

    els.actionModal.querySelectorAll('[data-prof-att-id]').forEach((row) => {
      row.onclick = function () {
        openStaffAttendanceModal(row.getAttribute('data-prof-att-id'), null);
      };
    });

    const delBtn = document.getElementById('delete-emp-btn');
    if (delBtn) {
      delBtn.onclick = function () {
        state.employees = (state.employees || []).filter((e) => e.id !== m.id);
        D.saveEmployeesData(state.employees);
        closeEmp();
        renderMainViewport();
        showToast('Removed employee ' + (d.name || d.empCode) + '.');
      };
    }

    const form = document.getElementById('emp-profile-form');
    if (form) {
      form.onsubmit = function (e) {
        e.preventDefault();
        syncEmployeeModalDraftFromInputs();
        if (!d.empCode || !d.name) {
          showToast('Employee Code and Full Name are required.');
          return;
        }
        if (isEdit) {
          state.employees = (state.employees || []).map((item) => (item.id === m.id ? Object.assign({}, d) : item));
          state.staffAttendance = (state.staffAttendance || []).map((log) =>
            log.empId === d.id || log.empCode === d.empCode
              ? Object.assign({}, log, {
                  empCode: d.empCode,
                  empName: d.name,
                  department: d.department,
                  branch: d.branch,
                  shiftLabel: d.shiftLabel || d.shift,
                  biometricId: d.biometricId,
                })
              : log
          );
          D.saveStaffAttendanceData(state.staffAttendance);
        } else {
          d.id = 'emp-' + Date.now();
          state.employees = [Object.assign({}, d)].concat(state.employees || []);
        }
        D.saveEmployeesData(state.employees);
        closeEmp();
        renderMainViewport();
        showToast((isEdit ? 'Updated employee ' : 'Added employee ') + d.name + ' (' + d.empCode + ').');
      };
    }
  }

  function openStaffAttendanceModal(logId, presetEmpCode) {
    if (!els.secondaryModal) return;
    const existing = logId ? (state.staffAttendance || []).find((l) => l.id === logId) : null;
    const empList = state.employees || [];
    const defaultEmp = existing
      ? (empList.find((e) => e.id === existing.empId || e.empCode === existing.empCode) || empList[0])
      : (empList.find((e) => e.empCode === presetEmpCode || e.id === presetEmpCode) || empList[0]);

    const defaultPm = existing
      ? existing.payrollMonth
      : (state.hrPayrollMonth && state.hrPayrollMonth !== 'ALL' ? state.hrPayrollMonth : 'DEC/2026');
    const pmSampleIso = defaultPm === 'NOV/2026' ? '2026-11-30' : defaultPm === 'OCT/2026' ? '2026-10-31' : '2026-12-14';
    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : {
          id: '',
          payrollMonth: defaultPm,
          date: toDisplayDate(pmSampleIso),
          dayName: '',
          empId: defaultEmp ? defaultEmp.id : '',
          empCode: defaultEmp ? defaultEmp.empCode : '',
          empName: defaultEmp ? defaultEmp.name : '',
          department: defaultEmp ? defaultEmp.department : 'PERSONAL TRAINING',
          branch: defaultEmp ? defaultEmp.branch : 'WUKAIR',
          shiftLabel: defaultEmp ? (defaultEmp.shiftLabel || defaultEmp.shift) : '09 AM – 06 PM',
          biometricId: defaultEmp ? defaultEmp.biometricId : '',
          gate: 'MAIN STAFF BIOMETRIC #01',
          checkIn: '09:00',
          checkOut: '18:00',
          workHrs: 9.0,
          lateMin: 0,
          otHrs: 0,
          status: 'PRESENT',
          remarks: 'Manual biometric log',
        };

    const isoDate = toIsoDate(draft.date) || pmSampleIso;
    const isEdit = Boolean(existing);

    els.secondaryModal.innerHTML =
      '<div class="modal-box" style="max-width:660px;">' +
      '  <div class="modal-head">' +
      '    <div style="display:flex;align-items:center;gap:10px;"><h2 style="font-size:16px;font-weight:600;">' + (isEdit ? 'Edit Attendance Entry' : 'Mark Staff Attendance') + '</h2><span class="font-mono" style="font-size:12px;color:#7fe3f0;">· ' + esc(draft.payrollMonth) + '</span></div>' +
      '    <button type="button" id="x-att-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <form id="staff-att-form" class="modal-body" style="display:flex;flex-direction:column;gap:14px;">' +
      '    <div class="btn-grid-2">' +
      '      <div><label class="field-label" for="att-emp-select">Employee<span class="required-mark">*</span></label><select id="att-emp-select" required class="form-input" style="height:38px;font-size:12px;">' +
      empList.map((e) => '<option value="' + esc(e.empCode) + '"' + (draft.empCode === e.empCode ? ' selected' : '') + '>' + esc(e.empCode + ' — ' + e.name + ' (' + e.department + ')') + '</option>').join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="att-gate-select">Biometric Gate</label><select id="att-gate-select" class="form-input" style="height:38px;font-size:12px;">' +
      (D.ATTENDANCE_GATES || []).map((g) => '<option value="' + esc(g) + '"' + (draft.gate === g ? ' selected' : '') + '>' + esc(g) + '</option>').join('') +
      '      </select></div>' +
      '    </div>' +
      '    <div class="petty-row-3">' +
      '      <div><label class="field-label" for="att-date-iso">Attendance Date<span class="required-mark">*</span></label><input id="att-date-iso" required type="date" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(isoDate) + '" /></div>' +
      '      <div><label class="field-label" for="att-payroll-month">Payroll Month<span class="required-mark">*</span></label><input id="att-payroll-month" required type="text" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(draft.payrollMonth) + '" placeholder="DEC/2026" /></div>' +
      '      <div><label class="field-label" for="att-status-select">Status<span class="required-mark">*</span></label><select id="att-status-select" class="form-input" style="height:38px;font-size:12px;">' +
      (D.ATTENDANCE_STATUSES || []).map((st) => '<option value="' + esc(st) + '"' + (draft.status === st ? ' selected' : '') + '>' + esc(st) + '</option>').join('') +
      '      </select></div>' +
      '    </div>' +
      '    <div class="btn-grid-2">' +
      '      <div><label class="field-label" for="att-check-in">Check In (24h)</label><input id="att-check-in" type="time" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(/^\d{2}:\d{2}$/.test(draft.checkIn) ? draft.checkIn : '') + '" /></div>' +
      '      <div><label class="field-label" for="att-check-out">Check Out (24h)</label><input id="att-check-out" type="time" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + esc(/^\d{2}:\d{2}$/.test(draft.checkOut) ? draft.checkOut : '') + '" /></div>' +
      '    </div>' +
      '    <div class="petty-row-3">' +
      '      <div><label class="field-label" for="att-work-hrs">Work Hrs</label><input id="att-work-hrs" type="number" step="0.05" min="0" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + Number(draft.workHrs || 0) + '" /></div>' +
      '      <div><label class="field-label" for="att-late-min">Late (Min)</label><input id="att-late-min" type="number" step="1" min="0" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + Number(draft.lateMin || 0) + '" /></div>' +
      '      <div><label class="field-label" for="att-ot-hrs">Overtime Hrs</label><input id="att-ot-hrs" type="number" step="0.25" min="0" class="form-input font-mono" style="height:38px;font-size:12px;" value="' + Number(draft.otHrs || 0) + '" /></div>' +
      '    </div>' +
      '    <div><label class="field-label" for="att-remarks">Remarks</label><input id="att-remarks" type="text" class="form-input" style="height:38px;font-size:12px;" value="' + esc(draft.remarks || '') + '" placeholder="Optional shift note or leave approval reason" /></div>' +
      '  </form>' +
      '  <div class="modal-footer">' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      '      <button type="button" id="cancel-att-modal" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
      (isEdit ? '<button type="button" id="delete-att-btn" class="btn-danger-soft">Delete</button>' : '') +
      '    </div>' +
      '    <button type="submit" form="staff-att-form" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">' + (isEdit ? 'Apply Changes' : 'Save Attendance') + '</button>' +
      '  </div>' +
      '</div>';

    els.secondaryModal.classList.remove('hidden');

    const closeAtt = function () {
      els.secondaryModal.classList.add('hidden');
      els.secondaryModal.innerHTML = '';
    };

    const xBtn = document.getElementById('x-att-modal');
    if (xBtn) xBtn.onclick = closeAtt;
    const cBtn = document.getElementById('cancel-att-modal');
    if (cBtn) cBtn.onclick = closeAtt;
    els.secondaryModal.onclick = function (e) {
      if (e.target === els.secondaryModal) closeAtt();
    };

    const dateEl = document.getElementById('att-date-iso');
    const pmEl = document.getElementById('att-payroll-month');
    const empSel = document.getElementById('att-emp-select');
    const statusEl = document.getElementById('att-status-select');
    const inEl = document.getElementById('att-check-in');
    const outEl = document.getElementById('att-check-out');
    const workEl = document.getElementById('att-work-hrs');
    const lateEl = document.getElementById('att-late-min');
    const otEl = document.getElementById('att-ot-hrs');

    const recalcAttendanceMetrics = function () {
      const st = statusEl ? statusEl.value : 'PRESENT';
      if (st === 'ABSENT' || st === 'LEAVE') {
        if (inEl) inEl.value = '';
        if (outEl) outEl.value = '';
        if (workEl) workEl.value = '0';
        if (lateEl) lateEl.value = '0';
        if (otEl) otEl.value = '0';
        return;
      }
      const inVal = inEl ? inEl.value : '';
      const outVal = outEl ? outEl.value : '';
      if (/^\d{2}:\d{2}$/.test(inVal) && /^\d{2}:\d{2}$/.test(outVal)) {
        const [ih, im] = inVal.split(':').map(Number);
        const [oh, om] = outVal.split(':').map(Number);
        let diff = (oh * 60 + om) - (ih * 60 + im);
        if (diff < 0) diff += 1440;
        if (workEl) workEl.value = (diff / 60).toFixed(2);

        const selEmp = empList.find((e) => e.empCode === (empSel ? empSel.value : ''));
        if (selEmp && selEmp.shift) {
          const parts = selEmp.shift.split('-');
          const [sh, sm] = parts[0].trim().split(':').map(Number);
          const [eh, em] = parts[1].trim().split(':').map(Number);
          const shiftStart = (sh || 9) * 60 + (sm || 0);
          const shiftEnd = (eh || 18) * 60 + (em || 0);
          const actualIn = ih * 60 + im;
          const actualOut = oh * 60 + om;
          const lateM = Math.max(0, actualIn - shiftStart);
          const otM = Math.max(0, actualOut - shiftEnd);
          if (lateEl) lateEl.value = String(st === 'LATE' ? Math.max(1, lateM) : lateM);
          if (otEl) otEl.value = (otM / 60).toFixed(2);
        }
      }
    };

    if (dateEl && pmEl) {
      dateEl.onchange = function () {
        if (dateEl.value) pmEl.value = dateToPayrollMonth(dateEl.value);
      };
    }
    if (statusEl) statusEl.onchange = recalcAttendanceMetrics;
    if (inEl) inEl.onchange = recalcAttendanceMetrics;
    if (outEl) outEl.onchange = recalcAttendanceMetrics;

    const delBtn = document.getElementById('delete-att-btn');
    if (delBtn) {
      delBtn.onclick = function () {
        state.staffAttendance = (state.staffAttendance || []).filter((l) => l.id !== draft.id);
        D.saveStaffAttendanceData(state.staffAttendance);
        closeAtt();
        if (state.hrEmployeeModal) renderEmployeeProfileModal();
        renderMainViewport();
        showToast('Deleted attendance entry.');
      };
    }

    const form = document.getElementById('staff-att-form');
    if (form) {
      form.onsubmit = function (e) {
        e.preventDefault();
        const empCodeVal = empSel ? empSel.value : '';
        const empObj = empList.find((em) => em.empCode === empCodeVal);
        if (!empObj || !dateEl || !dateEl.value) {
          showToast('Please select an employee and valid date.');
          return;
        }
        const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        const parsedDt = new Date(dateEl.value + 'T00:00:00');
        const stVal = statusEl ? statusEl.value : 'PRESENT';
        const finalRecord = {
          id: isEdit ? draft.id : 'att-' + Date.now(),
          payrollMonth: (pmEl && pmEl.value ? pmEl.value : dateToPayrollMonth(dateEl.value)).trim().toUpperCase(),
          date: toDisplayDate(dateEl.value),
          dayName: Number.isNaN(parsedDt.getTime()) ? 'DAY' : dayNames[parsedDt.getDay()],
          empId: empObj.id,
          empCode: empObj.empCode,
          empName: empObj.name,
          department: empObj.department,
          branch: empObj.branch,
          shiftLabel: empObj.shiftLabel || empObj.shift,
          biometricId: empObj.biometricId,
          gate: document.getElementById('att-gate-select') ? document.getElementById('att-gate-select').value : 'MAIN STAFF BIOMETRIC #01',
          checkIn: (stVal === 'ABSENT' || stVal === 'LEAVE') ? '—' : ((inEl && inEl.value) || '—'),
          checkOut: (stVal === 'ABSENT' || stVal === 'LEAVE') ? '—' : ((outEl && outEl.value) || '—'),
          workHrs: Number(workEl ? workEl.value : 0) || 0,
          lateMin: Number(lateEl ? lateEl.value : 0) || 0,
          otHrs: Number(otEl ? otEl.value : 0) || 0,
          status: stVal,
          remarks: document.getElementById('att-remarks') ? document.getElementById('att-remarks').value.trim() : '',
        };

        if (isEdit) {
          state.staffAttendance = (state.staffAttendance || []).map((item) => (item.id === draft.id ? finalRecord : item));
        } else {
          state.staffAttendance = [finalRecord].concat(state.staffAttendance || []);
        }
        D.saveStaffAttendanceData(state.staffAttendance);
        closeAtt();
        if (state.hrEmployeeModal) renderEmployeeProfileModal();
        renderMainViewport();
        showToast((isEdit ? 'Updated ' : 'Recorded ') + empObj.name + ' (' + finalRecord.date + ' · ' + finalRecord.status + ').');
      };
    }
  }

  function openHrPrintModal(mode, payload) {
    if (!els.printModal) return;
    const branch = getBranch();
    const activePm = (payload && payload.payrollMonth) || state.hrPayrollMonth || 'DEC/2026';

    let sheetTitle = 'STAFF ATTENDANCE REPORT';
    let metaColsHtml = '';
    let tableHtml = '';

    if (mode === 'summary') {
      sheetTitle = 'STAFF ATTENDANCE SUMMARY — ' + activePm;
      const summaryRows = computeEmployeeAttendanceSummary(activePm, state.hrSummaryDept);
      metaColsHtml =
        '<div class="rp-meta-cols">' +
        '  <table class="rp-box-table">' +
        '    <tr><td class="rp-lbl">Payroll Month</td><td class="font-mono">' + esc(activePm) + '</td></tr>' +
        '    <tr><td class="rp-lbl">Department</td><td>' + esc(state.hrSummaryDept === 'ALL' ? 'All Departments' : state.hrSummaryDept) + '</td></tr>' +
        '  </table>' +
        '  <table class="rp-box-table">' +
        '    <tr><td class="rp-lbl">Staff Count</td><td class="font-mono">' + summaryRows.length + '</td></tr>' +
        '    <tr><td class="rp-lbl">Generated By</td><td>' + esc((state.session && state.session.email) || 'admin@eaglefitness.com') + '</td></tr>' +
        '  </table>' +
        '</div>';
      tableHtml =
        '<table class="rp-pricing-table" style="font-size:10.5px;">' +
        '  <thead><tr><th>Emp Code#</th><th style="text-align:left;">Employee</th><th style="text-align:left;">Department</th><th>Days</th><th>Present</th><th>Late</th><th>Half Day</th><th>Absent</th><th>Leave</th><th>OT Hrs</th><th>Work Hrs</th><th>Att %</th></tr></thead>' +
        '  <tbody>' +
        summaryRows.map((s) =>
          '<tr>' +
          '<td class="font-mono" style="text-align:left;">' + esc(s.emp.empCode) + '</td>' +
          '<td style="text-align:left;font-weight:600;">' + esc(s.emp.name) + '</td>' +
          '<td style="text-align:left;">' + esc(s.emp.department) + '</td>' +
          '<td class="font-mono">' + s.workingDays + '</td>' +
          '<td class="font-mono">' + s.present + '</td>' +
          '<td class="font-mono">' + s.late + '</td>' +
          '<td class="font-mono">' + s.halfDay + '</td>' +
          '<td class="font-mono">' + s.absent + '</td>' +
          '<td class="font-mono">' + s.leave + '</td>' +
          '<td class="font-mono">' + s.otHrs.toFixed(2) + '</td>' +
          '<td class="font-mono">' + s.workHrs.toFixed(2) + '</td>' +
          '<td class="font-mono" style="font-weight:700;">' + s.attPct.toFixed(1) + '%</td>' +
          '</tr>'
        ).join('') +
        '  </tbody>' +
        '</table>';
    } else if (mode === 'timesheet') {
      const empFilter = state.hrDetailsEmpCode || 'ALL';
      const empObj = empFilter !== 'ALL' ? (state.employees || []).find((e) => e.empCode === empFilter) : null;
      sheetTitle = 'ATTENDANCE TIMESHEET — ' + activePm;
      const logs = (state.staffAttendance || []).filter((l) => {
        if (activePm !== 'ALL' && String(l.payrollMonth || '').toUpperCase() !== String(activePm).toUpperCase()) return false;
        if (empFilter !== 'ALL' && l.empCode !== empFilter) return false;
        return true;
      });
      metaColsHtml =
        '<div class="rp-meta-cols">' +
        '  <table class="rp-box-table">' +
        '    <tr><td class="rp-lbl">Payroll Month</td><td class="font-mono">' + esc(activePm) + '</td></tr>' +
        '    <tr><td class="rp-lbl">Employee Scope</td><td>' + esc(empObj ? (empObj.empCode + ' — ' + empObj.name) : 'All Employees') + '</td></tr>' +
        '  </table>' +
        '  <table class="rp-box-table">' +
        '    <tr><td class="rp-lbl">Records Printed</td><td class="font-mono">' + logs.length + '</td></tr>' +
        '    <tr><td class="rp-lbl">Total Work Hrs</td><td class="font-mono">' + logs.reduce((a, b) => a + Number(b.workHrs || 0), 0).toFixed(2) + '</td></tr>' +
        '  </table>' +
        '</div>';
      tableHtml =
        '<table class="rp-pricing-table" style="font-size:10px;">' +
        '  <thead><tr><th>Date</th><th>Day</th><th>Emp Code#</th><th style="text-align:left;">Employee</th><th>In</th><th>Out</th><th>Work Hrs</th><th>Late Min</th><th>OT Hrs</th><th>Status</th><th style="text-align:left;">Remarks</th></tr></thead>' +
        '  <tbody>' +
        logs.map((l) =>
          '<tr>' +
          '<td class="font-mono">' + esc(l.date) + '</td>' +
          '<td class="font-mono">' + esc(l.dayName) + '</td>' +
          '<td class="font-mono">' + esc(l.empCode) + '</td>' +
          '<td style="text-align:left;font-weight:600;">' + esc(l.empName) + '</td>' +
          '<td class="font-mono">' + esc(l.checkIn) + '</td>' +
          '<td class="font-mono">' + esc(l.checkOut) + '</td>' +
          '<td class="font-mono">' + Number(l.workHrs || 0).toFixed(2) + '</td>' +
          '<td class="font-mono">' + Number(l.lateMin || 0) + '</td>' +
          '<td class="font-mono">' + Number(l.otHrs || 0).toFixed(2) + '</td>' +
          '<td style="font-weight:700;">' + esc(l.status) + '</td>' +
          '<td style="text-align:left;">' + esc(l.remarks || '') + '</td>' +
          '</tr>'
        ).join('') +
        '  </tbody>' +
        '</table>';
    } else if (mode === 'employee-profile' && payload && payload.employee) {
      const emp = payload.employee;
      sheetTitle = 'EMPLOYEE PROFILE & ATTENDANCE — ' + activePm;
      const logs = (state.staffAttendance || []).filter(
        (l) => (l.empId === emp.id || l.empCode === emp.empCode) && String(l.payrollMonth || '').toUpperCase() === String(activePm).toUpperCase()
      );
      metaColsHtml =
        '<div class="rp-meta-cols">' +
        '  <table class="rp-box-table">' +
        '    <tr><td class="rp-lbl">Emp Code#</td><td class="font-mono">' + esc(emp.empCode) + '</td></tr>' +
        '    <tr><td class="rp-lbl">Full Name</td><td>' + esc(emp.name) + '</td></tr>' +
        '    <tr><td class="rp-lbl">Department</td><td>' + esc(emp.department) + ' · ' + esc(emp.designation) + '</td></tr>' +
        '    <tr><td class="rp-lbl">Shift / Gate</td><td class="font-mono">' + esc(emp.shiftLabel || emp.shift) + ' (' + esc(emp.biometricId) + ')</td></tr>' +
        '  </table>' +
        '  <table class="rp-box-table">' +
        '    <tr><td class="rp-lbl">Payroll Month</td><td class="font-mono">' + esc(activePm) + '</td></tr>' +
        '    <tr><td class="rp-lbl">Mobile / QID</td><td class="font-mono">' + esc(emp.mobile) + ' / ' + esc(emp.qid || '—') + '</td></tr>' +
        '    <tr><td class="rp-lbl">Basic + Allow</td><td class="font-mono">' + Number(emp.basicSalary || 0).toFixed(2) + ' + ' + Number(emp.allowance || 0).toFixed(2) + ' QAR</td></tr>' +
        '    <tr><td class="rp-lbl">Status</td><td>' + esc(emp.status) + '</td></tr>' +
        '  </table>' +
        '</div>';
      tableHtml =
        '<table class="rp-pricing-table" style="font-size:10.5px;">' +
        '  <thead><tr><th>Date</th><th>Day</th><th style="text-align:left;">Biometric Gate</th><th>Check In</th><th>Check Out</th><th>Work Hrs</th><th>OT Hrs</th><th>Status</th></tr></thead>' +
        '  <tbody>' +
        logs.map((l) =>
          '<tr>' +
          '<td class="font-mono">' + esc(l.date) + '</td>' +
          '<td class="font-mono">' + esc(l.dayName) + '</td>' +
          '<td style="text-align:left;">' + esc(l.gate) + '</td>' +
          '<td class="font-mono">' + esc(l.checkIn) + '</td>' +
          '<td class="font-mono">' + esc(l.checkOut) + '</td>' +
          '<td class="font-mono">' + Number(l.workHrs || 0).toFixed(2) + '</td>' +
          '<td class="font-mono">' + Number(l.otHrs || 0).toFixed(2) + '</td>' +
          '<td style="font-weight:700;">' + esc(l.status) + '</td>' +
          '</tr>'
        ).join('') +
        '  </tbody>' +
        '</table>';
    }

    els.printModal.innerHTML =
      '<div class="modal-box wide">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">' + esc(sheetTitle) + '</h2>' +
      '    <button type="button" id="x-rp-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="receipt-print-wrap">' +
      '    <div class="no-print" style="max-width:860px;margin:0 auto 12px;display:flex;justify-content:flex-end;">' +
      '      <button type="button" id="rp-print-btn" class="cust-act-btn slate" style="height:36px;padding:0 18px;border-radius:9999px;">⎙ Print</button>' +
      '    </div>' +
      '    <div class="receipt-print-sheet">' +
      '      <div class="rp-header-grid">' +
      '        <div class="rp-logo-box">' +
      '          <img src="/assets/aistudio/nexilo-logo_7004142c.png" alt="Nexilo" referrerpolicy="no-referrer" />' +
      '          <span style="font-size:9px;font-weight:700;letter-spacing:0.12em;margin-top:4px;color:#2dd4bf;">FITMATE</span>' +
      '        </div>' +
      '        <div style="text-align:center;">' +
      '          <div style="font-size:20px;font-weight:700;letter-spacing:0.03em;color:#111827;">' + esc((branch.company || 'EAGLE FITNESS').toUpperCase()) + ' — ' + esc((branch.branch || 'WUKAIR').toUpperCase()) + '</div>' +
      '          <div style="font-size:12px;color:#374151;margin-top:2px;">Al Mashaf Plaza, Building No. 18, Zone No. 91, DOHA - QATAR</div>' +
      '          <div style="font-size:12px;color:#374151;">Tel: 44696827, Mob: 77720781</div>' +
      '        </div>' +
      '        <div></div>' +
      '      </div>' +
      '      <div class="rp-section-title">' + esc(sheetTitle) + '</div>' +
      metaColsHtml +
      tableHtml +
      '      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:38px;font-size:12px;text-align:center;">' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">HR / Coordinator</div>' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Branch Manager</div>' +
      '        <div style="border-top:1px solid #4b5563;padding-top:6px;">Approved By</div>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.printModal.classList.remove('hidden');
    const closeRp = function () { els.printModal.classList.add('hidden'); };
    const xBtn = document.getElementById('x-rp-modal');
    if (xBtn) xBtn.onclick = closeRp;
    els.printModal.onclick = function (e) { if (e.target === els.printModal) closeRp(); };
    const pBtn = document.getElementById('rp-print-btn');
    if (pBtn) pBtn.onclick = function () { window.print(); };
  }

  function formatQatarWaNumber(mobile) {
    const digits = String(mobile || '').replace(/\D+/g, '');
    if (!digits) return '97455128840';
    if (digits.length === 8) return '974' + digits;
    if (digits.startsWith('00')) return digits.slice(2);
    return digits;
  }

  function buildWaUrl(mobile, text) {
    const phone = formatQatarWaNumber(mobile);
    return 'https://wa.me/' + phone + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  function computeEnquiryStats() {
    const list = state.enquiries || [];
    const total = list.length;
    const newCount = list.filter((e) => e.status === 'NEW').length;
    const followUpOnlyCount = list.filter((e) => e.status === 'FOLLOW-UP').length;
    const trialCount = list.filter((e) => e.status === 'TRIAL BOOKED').length;
    const convertedCount = list.filter((e) => e.status === 'CONVERTED').length;
    const lostCount = list.filter((e) => e.status === 'LOST').length;
    const openCount = newCount + followUpOnlyCount + trialCount;
    const followUpCount = followUpOnlyCount + trialCount;
    const conversionRate = total > 0 ? Math.round((convertedCount / total) * 100) : 0;
    const openPipeline = list
      .filter((e) => e.status !== 'CONVERTED' && e.status !== 'LOST')
      .reduce((acc, e) => acc + Number(e.estimatedValue || 0), 0);

    const statusOrder = ['NEW', 'FOLLOW-UP', 'TRIAL BOOKED', 'CONVERTED', 'LOST'];
    const statusLabels = {
      NEW: 'New Leads',
      'FOLLOW-UP': 'Follow-Up Due',
      'TRIAL BOOKED': 'Trial Booked',
      CONVERTED: 'Converted',
      LOST: 'Lost / Closed',
    };
    const byStatus = statusOrder.map((st) => {
      const cnt = list.filter((e) => e.status === st).length;
      return {
        status: st,
        label: statusLabels[st] || st,
        count: cnt,
        pct: total > 0 ? Math.round((cnt / total) * 100) : 0,
      };
    });

    const sourceList = D.ENQUIRY_SOURCES || ['Walk-In', 'WhatsApp', 'Instagram', 'Referral', 'Website', 'Corporate'];
    const bySource = sourceList
      .map((src) => {
        const cnt = list.filter((e) => e.source === src).length;
        return {
          source: src,
          count: cnt,
          pct: total > 0 ? Math.round((cnt / total) * 100) : 0,
        };
      })
      .sort((a, b) => b.count - a.count);

    const pendingLeads = list.filter((e) => e.status === 'NEW' || e.status === 'FOLLOW-UP' || e.status === 'TRIAL BOOKED');

    return {
      total: total,
      newCount: newCount,
      followUpOnlyCount: followUpOnlyCount,
      followUpCount: followUpCount,
      trialCount: trialCount,
      convertedCount: convertedCount,
      lostCount: lostCount,
      openCount: openCount,
      conversionRate: conversionRate,
      openPipeline: openPipeline,
      byStatus: byStatus,
      bySource: bySource,
      pendingLeads: pendingLeads,
    };
  }

  function getMessageSegmentRecipients(segmentKey) {
    const branch = getBranch();
    const defBranch = (branch && branch.branch) || 'Wukair';
    if (segmentKey === 'ENQUIRIES') {
      return (state.enquiries || [])
        .filter((e) => e.status !== 'CONVERTED' && e.status !== 'LOST' && e.mobile)
        .map((e) => ({
          id: 'enq:' + e.id,
          code: e.enqNo,
          name: e.name,
          mobile: e.mobile,
          branch: e.branch || defBranch,
          packageName: e.interestedPackage || 'Membership Plan',
          balance: Number(e.estimatedValue || 0).toFixed(2),
          expiry: e.followUpDate || e.date || 'This Week',
          detail: e.status + ' · ' + e.source,
        }));
    }
    if (segmentKey === 'STAFF') {
      return (state.employees || [])
        .filter((emp) => emp.status === 'ACTIVE' && emp.mobile)
        .map((emp) => ({
          id: 'emp:' + emp.id,
          code: emp.empCode,
          name: emp.name,
          mobile: emp.mobile,
          branch: emp.branch || defBranch,
          packageName: emp.designation || 'Staff',
          balance: '0.00',
          expiry: state.hrPayrollMonth || 'DEC/2026',
          detail: emp.department || 'Staff',
        }));
    }

    let custList = [];
    if (segmentKey === 'EXPIRING') custList = filterCustomers('EXPIRING', '');
    else if (segmentKey === 'BALANCE_DUE') custList = filterCustomers('BALANCE', '');
    else if (segmentKey === 'INACTIVE') custList = filterCustomers('INACTIVE', '');
    else if (segmentKey === 'PT_CLIENTS') custList = filterCustomers('PT', '');
    else custList = filterCustomers('ACTIVE', '');

    return (custList || [])
      .filter((c) => c.mobile)
      .map((c) => ({
        id: 'cust:' + c.id,
        code: c.code,
        name: c.name,
        mobile: c.mobile,
        branch: c.branch || defBranch,
        packageName: c.trainer && c.trainer !== 'N/A' ? 'PT (' + c.trainer + ')' : 'Gym Membership',
        balance: Number(c.balance || 0).toFixed(2),
        expiry: c.expiryDate || 'Soon',
        detail: Number(c.balance || 0) > 0 ? 'Due ' + Number(c.balance).toFixed(0) + ' QAR' : 'Exp ' + (c.expiryDate || 'N/A'),
      }));
  }

  function resolveMessageTokens(templateText, recipient) {
    const r = recipient || {};
    return String(templateText || '')
      .replace(/\{name\}/gi, r.name || 'Member')
      .replace(/\{code\}/gi, r.code || 'EG-MEMBER')
      .replace(/\{branch\}/gi, r.branch || 'Wukair')
      .replace(/\{package\}/gi, r.packageName || 'Gym Membership')
      .replace(/\{balance\}/gi, r.balance != null ? String(r.balance) : '0.00')
      .replace(/\{expiry\}/gi, r.expiry || 'Soon');
  }

  function nextEnquiryCode() {
    let maxNum = 41;
    (state.enquiries || []).forEach((e) => {
      const m = String(e.enqNo || '').match(/(\d+)$/);
      if (m) {
        const n = parseInt(m[1], 10);
        if (n > maxNum) maxNum = n;
      }
    });
    return 'ENQ-2026-' + String(maxNum + 1).padStart(3, '0');
  }

  function openEnquiryModal(enqId) {
    const branch = getBranch();
    const existing = enqId ? (state.enquiries || []).find((e) => e.id === enqId) : null;
    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : {
          id: '',
          enqNo: nextEnquiryCode(),
          date: '14-DEC-2026',
          name: '',
          mobile: '',
          email: '',
          gender: 'Male',
          source: 'Walk-In',
          interestedPackage: '2 MONTH SPECIAL OFFER-350',
          estimatedValue: 350,
          assignedStaff: 'Neda',
          followUpDate: '16-DEC-2026',
          branch: (branch.branch || 'WUKAIR').toUpperCase(),
          status: 'NEW',
          notes: '',
        };
    state.enqModal = { id: existing ? existing.id : null, draft: draft };
    renderEnquiryModal();
  }

  function renderEnquiryModal() {
    const em = state.enqModal;
    if (!em || !els.actionModal) return;
    const d = em.draft;
    const isEdit = Boolean(em.id);
    const cur = state.defaultCurrency;
    const packagesList = (state.masters && Array.isArray(state.masters.packages) ? state.masters.packages : []).map((p) => p.name);
    if (d.interestedPackage && packagesList.indexOf(d.interestedPackage) === -1) packagesList.unshift(d.interestedPackage);
    const staffList = (state.employees || []).map((e) => e.name);
    if (d.assignedStaff && staffList.indexOf(d.assignedStaff) === -1) staffList.unshift(d.assignedStaff);

    const dateIso = toIsoDate(d.date) || '2026-12-14';
    const followIso = toIsoDate(d.followUpDate) || '2026-12-16';
    const waUrl = buildWaUrl(d.mobile, 'Hi ' + (d.name || 'there') + ', thank you for contacting Eagle Fitness regarding ' + (d.interestedPackage || 'our membership plans') + '. Would you like to book a complimentary trial visit?');

    els.actionModal.innerHTML =
      '<div class="modal-box" style="max-width:680px;">' +
      '  <div class="modal-head">' +
      '    <div>' +
      '      <h3 style="font-size:15px;font-weight:600;">' + (isEdit ? 'Manage Enquiry · ' + esc(d.enqNo) : 'Log New Walk-In / Lead Enquiry') + '</h3>' +
      '      <p style="margin:2px 0 0;font-size:11px;color:rgba(255,255,255,0.72);">Capture prospect details, schedule follow-up, chat on WhatsApp, or convert directly to Customer</p>' +
      '    </div>' +
      '    <button type="button" id="x-enq-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <form id="enq-modal-form" class="modal-body" style="display:flex;flex-direction:column;gap:14px;font-size:12px;">' +
      '    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px;">' +
      '      <div><label class="field-label" for="enq-no">Enquiry #</label><input id="enq-no" type="text" class="form-input font-mono" style="height:38px;" value="' + esc(d.enqNo) + '" required /></div>' +
      '      <div><label class="field-label" for="enq-date">Enquiry Date</label><input id="enq-date" type="date" class="form-input font-mono" style="height:38px;" value="' + esc(dateIso) + '" required /></div>' +
      '      <div><label class="field-label" for="enq-followup">Follow-Up Date</label><input id="enq-followup" type="date" class="form-input font-mono" style="height:38px;" value="' + esc(followIso) + '" /></div>' +
      '      <div><label class="field-label" for="enq-name">Prospect Name<span class="required-mark">*</span></label><input id="enq-name" type="text" class="form-input" style="height:38px;" value="' + esc(d.name) + '" placeholder="Full name" required /></div>' +
      '      <div><label class="field-label" for="enq-mobile">Mobile / WhatsApp<span class="required-mark">*</span></label><input id="enq-mobile" type="text" class="form-input font-mono" style="height:38px;" value="' + esc(d.mobile) + '" placeholder="55123456" required /></div>' +
      '      <div><label class="field-label" for="enq-email">Email</label><input id="enq-email" type="email" class="form-input" style="height:38px;" value="' + esc(d.email || '') + '" placeholder="prospect@mail.com" /></div>' +
      '      <div><label class="field-label" for="enq-gender">Gender</label><select id="enq-gender" class="form-input" style="height:38px;"><option value="Male"' + (d.gender === 'Male' ? ' selected' : '') + '>Male</option><option value="Female"' + (d.gender === 'Female' ? ' selected' : '') + '>Female</option></select></div>' +
      '      <div><label class="field-label" for="enq-source">Lead Source</label><select id="enq-source" class="form-input" style="height:38px;">' +
      (D.ENQUIRY_SOURCES || ['Walk-In', 'WhatsApp', 'Instagram', 'Referral', 'Website', 'Corporate'])
        .map((s) => '<option value="' + esc(s) + '"' + (d.source === s ? ' selected' : '') + '>' + esc(s) + '</option>')
        .join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="enq-status">Stage / Status</label><select id="enq-status" class="form-input" style="height:38px;">' +
      (D.ENQUIRY_STATUSES || ['NEW', 'FOLLOW-UP', 'TRIAL BOOKED', 'CONVERTED', 'LOST'])
        .map((st) => '<option value="' + esc(st) + '"' + (d.status === st ? ' selected' : '') + '>' + esc(st) + '</option>')
        .join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="enq-package">Interested Package</label><select id="enq-package" class="form-input" style="height:38px;">' +
      packagesList.map((pk) => '<option value="' + esc(pk) + '"' + (d.interestedPackage === pk ? ' selected' : '') + '>' + esc(pk) + '</option>').join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="enq-value">Est. Package Value (' + esc(cur) + ')</label><input id="enq-value" type="number" min="0" step="10" class="form-input font-mono" style="height:38px;" value="' + esc(String(d.estimatedValue || 0)) + '" /></div>' +
      '      <div><label class="field-label" for="enq-staff">Assigned Staff</label><select id="enq-staff" class="form-input" style="height:38px;">' +
      staffList.map((sn) => '<option value="' + esc(sn) + '"' + (d.assignedStaff === sn ? ' selected' : '') + '>' + esc(sn) + '</option>').join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="enq-branch">Branch</label><select id="enq-branch" class="form-input" style="height:38px;">' +
      D.FITMATE_BRANCHES.map((b) => '<option value="' + esc(b.branch.toUpperCase()) + '"' + (String(d.branch || '').toUpperCase() === b.branch.toUpperCase() ? ' selected' : '') + '>' + esc(b.branch.toUpperCase()) + '</option>').join('') +
      '      </select></div>' +
      '    </div>' +
      '    <div>' +
      '      <label class="field-label" for="enq-notes">Discussion Notes / Next Action</label>' +
      '      <textarea id="enq-notes" class="form-input" rows="3" style="height:auto;padding:8px 12px;font-size:12px;" placeholder="Goal, preferred training shift, callback notes...">' + esc(d.notes || '') + '</textarea>' +
      '    </div>' +
      '    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:10px;border-top:1px solid var(--border-soft);">' +
      '      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
      (d.mobile ? '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="wa-quick-link" style="height:34px;padding:0 12px;font-size:11.5px;">WhatsApp Prospect ↗</a>' : '') +
      (isEdit && d.status !== 'CONVERTED'
        ? '<button type="button" id="enq-convert-btn" class="btn-outline" style="height:34px;padding:0 12px;font-size:11.5px;border-color:var(--accent);color:var(--accent);">Convert to Customer →</button>'
        : '') +
      (isEdit
        ? '<button type="button" id="enq-delete-btn" class="btn-outline" style="height:34px;padding:0 12px;font-size:11.5px;color:var(--danger);border-color:rgba(220,38,38,0.35);">Delete</button>'
        : '') +
      '      </div>' +
      '      <div style="display:flex;align-items:center;gap:8px;margin-left:auto;">' +
      '        <button type="button" id="enq-cancel-btn" class="btn-outline" style="height:36px;padding:0 14px;font-size:12px;">Cancel</button>' +
      '        <button type="submit" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">' + (isEdit ? 'Update Enquiry' : 'Save Enquiry') + '</button>' +
      '      </div>' +
      '    </div>' +
      '  </form>' +
      '</div>';

    els.actionModal.classList.remove('hidden');

    const closeEnqModal = function () {
      els.actionModal.classList.add('hidden');
      state.enqModal = null;
    };
    const xBtn = document.getElementById('x-enq-modal');
    if (xBtn) xBtn.onclick = closeEnqModal;
    const cancelBtn = document.getElementById('enq-cancel-btn');
    if (cancelBtn) cancelBtn.onclick = closeEnqModal;
    els.actionModal.onclick = function (e) { if (e.target === els.actionModal) closeEnqModal(); };

    const readEnqForm = function () {
      const valOf = (id) => {
        const el = document.getElementById(id);
        return el && 'value' in el ? el.value : '';
      };
      return {
        id: em.id || 'enq-' + Date.now(),
        enqNo: valOf('enq-no').trim() || d.enqNo,
        date: toDisplayDate(valOf('enq-date')) || d.date,
        followUpDate: toDisplayDate(valOf('enq-followup')) || d.followUpDate,
        name: valOf('enq-name').trim(),
        mobile: valOf('enq-mobile').trim(),
        email: valOf('enq-email').trim(),
        gender: valOf('enq-gender') || 'Male',
        source: valOf('enq-source') || 'Walk-In',
        status: valOf('enq-status') || 'NEW',
        interestedPackage: valOf('enq-package') || '2 MONTH SPECIAL OFFER-350',
        estimatedValue: Number(valOf('enq-value') || 0),
        assignedStaff: valOf('enq-staff') || 'Neda',
        branch: valOf('enq-branch') || 'WUKAIR',
        notes: valOf('enq-notes').trim(),
      };
    };

    const form = document.getElementById('enq-modal-form');
    if (form) {
      form.onsubmit = function (e) {
        e.preventDefault();
        const saved = readEnqForm();
        if (!saved.name || !saved.mobile) {
          showToast('Please enter prospect name and mobile number.');
          return;
        }
        if (em.id) {
          state.enquiries = (state.enquiries || []).map((item) => (item.id === em.id ? saved : item));
        } else {
          state.enquiries = [saved].concat(state.enquiries || []);
        }
        D.saveEnquiriesData(state.enquiries);
        closeEnqModal();
        showToast((em.id ? 'Updated ' : 'Logged ') + saved.enqNo + ' (' + saved.name + ').');
        renderAll();
      };
    }

    const delBtn = document.getElementById('enq-delete-btn');
    if (delBtn) {
      delBtn.onclick = function () {
        state.enquiries = (state.enquiries || []).filter((item) => item.id !== em.id);
        D.saveEnquiriesData(state.enquiries);
        closeEnqModal();
        showToast('Enquiry removed.');
        renderAll();
      };
    }

    const convBtn = document.getElementById('enq-convert-btn');
    if (convBtn) {
      convBtn.onclick = function () {
        const updated = readEnqForm();
        updated.status = 'CONVERTED';
        state.enquiries = (state.enquiries || []).map((item) => (item.id === em.id ? updated : item));
        D.saveEnquiriesData(state.enquiries);
        closeEnqModal();
        openCustomerProfile(null, {
          name: updated.name,
          mobile: updated.mobile,
          email: updated.email,
          gender: updated.gender,
          branch: updated.branch,
          packageAmount: updated.estimatedValue || 350,
          paidAmount: updated.estimatedValue || 350,
          balance: 0,
        });
        showToast('Enquiry ' + updated.enqNo + ' marked Converted — finalize member profile.');
      };
    }
  }

  function openActionModal(type) {
    if (type === 'customer') {
      openCustomerProfile(null);
      return;
    }
    if (type === 'enquiry') {
      openEnquiryModal(null);
      return;
    }
    state.activeModal = type;
    if (!els.actionModal) return;
    const branch = getBranch();
    const snap = getSnapshot();
    const cur = state.defaultCurrency;

    let title = 'Action';
    let body = '';

    if (type === 'profile') {
      title = 'Profile Management';
      const av = state.session.avatar || '';
      body =
        '<form id="modal-profile-form" style="display:flex;flex-direction:column;gap:14px;font-size:12px;">' +
        '  <div style="display:flex;align-items:center;gap:14px;padding:12px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border);">' +
        renderAvatarHtml(av, state.session.name, 'lg') +
        '    <div style="min-width:0;flex:1;">' +
        '      <div style="font-weight:600;color:var(--text-primary);">' + esc(state.session.email) + '</div>' +
        '      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">' +
        '        <label class="btn-chip" style="cursor:pointer;"><span>Upload Photo</span><input type="file" id="modal-avatar-file" accept="image/*" class="sr-only" /></label>' +
        (av ? '<button type="button" id="modal-remove-avatar" class="btn-link" style="color:var(--text-muted);">Use Initials</button>' : '') +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <div>' +
        '    <div style="font-size:11px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Select Profile Portrait</div>' +
        '    <div style="display:flex;gap:10px;">' +
        D.USER_AVATAR_PRESETS.map((p) => '<button type="button" class="preset-avatar-btn' + (av === p.src ? ' selected' : '') + '" data-modal-preset="' + esc(p.src) + '" title="' + esc(p.label) + '"><img src="' + esc(p.src) + '" alt="' + esc(p.label) + '" referrerpolicy="no-referrer" /></button>').join('') +
        '    </div>' +
        '  </div>' +
        '  <div><label class="field-label">Full Name</label><input id="modal-prof-name" required type="text" class="form-input" style="height:40px;" value="' + esc(state.session.name) + '" /></div>' +
        '  <div class="btn-grid-2">' +
        '    <div><label class="field-label">Role</label><input id="modal-prof-role" required type="text" class="form-input" style="height:40px;font-size:12px;" value="' + esc(state.session.role) + '" /></div>' +
        '    <div><label class="field-label">Phone</label><input id="modal-prof-phone" type="text" class="form-input font-mono" style="height:40px;font-size:12px;" value="' + esc(state.session.phone || '') + '" /></div>' +
        '  </div>' +
        '  <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">' +
        '    <button type="button" class="btn-outline" id="close-action-modal" style="padding:0 16px;">Cancel</button>' +
        '    <button type="submit" class="btn-primary" style="width:auto;height:36px;padding:0 16px;font-size:12px;">Save Profile</button>' +
        '  </div>' +
        '</form>';
    } else if (type === 'statement') {
      title = 'Cash in Hand Statement';
      body =
        '<div style="display:flex;flex-direction:column;gap:10px;font-size:12px;">' +
        '  <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border-soft);"><span style="color:var(--text-muted);">Total Collection</span><span class="font-mono tabular-nums" style="font-weight:600;">' + cur + ' ' + snap.totalCollection.toLocaleString() + '</span></div>' +
        '  <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border-soft);"><span style="color:var(--text-muted);">Renewals</span><span class="font-mono tabular-nums" style="font-weight:600;">' + cur + ' ' + snap.renewals.toLocaleString() + '</span></div>' +
        '  <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border-soft);"><span style="color:var(--text-muted);">Cash in Hand</span><span class="font-mono tabular-nums" style="font-weight:700;color:var(--accent);">' + cur + ' ' + snap.cashInHand.toLocaleString() + '</span></div>' +
        '  <button type="button" id="close-action-modal" class="btn-primary" style="margin-top:8px;">Close</button>' +
        '</div>';
    } else if (type === 'unauthorized') {
      title = 'Unauthorized Gate Access Log';
      body =
        '<div style="display:flex;flex-direction:column;gap:10px;font-size:12px;">' +
        '  <div style="padding:12px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border);"><div style="font-weight:600;">Yousef Al-Dosari</div><div style="color:var(--text-muted);font-size:11px;margin-top:2px;">13 Dec · 06:42 PM · Membership expired (02 Nov)</div></div>' +
        '  <div style="padding:12px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border);"><div style="font-weight:600;">Unknown RFID #4109</div><div style="color:var(--text-muted);font-size:11px;margin-top:2px;">12 Dec · 08:15 PM · Unassigned pass at ' + esc(branch.branch) + ' turnstile</div></div>' +
        '  <button type="button" id="close-action-modal" class="btn-primary" style="margin-top:6px;">Acknowledge</button>' +
        '</div>';
    } else if (type === 'reminders') {
      title = 'Send Renewal Reminders';
      body =
        '<div style="font-size:12px;">' +
        '  <p style="margin:0 0 14px;color:var(--text-secondary);">Queue automated WhatsApp renewal notices for <strong>' + snap.expiringCount + ' expiring members</strong> in ' + esc(branch.branch) + ', or open the Bulk WhatsApp workspace to customize templates.</p>' +
        '  <div style="display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;">' +
        '    <button type="button" id="close-action-modal" class="btn-outline" style="padding:0 14px;">Cancel</button>' +
        '    <button type="button" id="open-bulk-from-rem-btn" class="btn-outline" style="padding:0 14px;border-color:var(--accent);color:var(--accent);">Open Bulk WhatsApp</button>' +
        '    <button type="button" id="send-reminders-btn" class="btn-primary" style="width:auto;height:36px;padding:0 16px;font-size:12px;">Quick Send</button>' +
        '  </div>' +
        '</div>';
    } else {
      title = type === 'customer' ? 'Register New Customer' : type === 'transfer' ? 'Record Bank Transfer' : 'Log Walk-in Enquiry';
      body =
        '<form id="generic-action-form" style="display:flex;flex-direction:column;gap:14px;font-size:12px;">' +
        '  <div><label class="field-label">' + (type === 'transfer' ? 'Bank Reference' : 'Full Name') + '</label><input required type="text" class="form-input" placeholder="' + (type === 'transfer' ? 'QNB Corporate #4410' : 'Customer name') + '" /></div>' +
        '  <div><label class="field-label">' + (type === 'transfer' ? 'Amount (' + cur + ')' : 'Phone Number') + '</label><input required type="text" class="form-input font-mono" placeholder="' + (type === 'transfer' ? '5,000' : '+974 5550 0192') + '" /></div>' +
        '  <div style="display:flex;justify-content:flex-end;gap:8px;">' +
        '    <button type="button" id="close-action-modal" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
        '    <button type="submit" class="btn-primary" style="width:auto;height:36px;padding:0 16px;font-size:12px;">Save Entry</button>' +
        '  </div>' +
        '</form>';
    }

    els.actionModal.innerHTML =
      '<div class="modal-box">' +
      '  <div class="modal-head"><h3 style="font-size:15px;font-weight:600;">' + esc(title) + '</h3><button type="button" id="x-action-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button></div>' +
      '  <div class="modal-body">' + body + '</div>' +
      '</div>';
    els.actionModal.classList.remove('hidden');

    const closeAll = () => { els.actionModal.classList.add('hidden'); state.activeModal = null; };
    const xBtn = document.getElementById('x-action-modal');
    if (xBtn) xBtn.onclick = closeAll;
    const cBtn = document.getElementById('close-action-modal');
    if (cBtn) cBtn.onclick = closeAll;
    els.actionModal.onclick = (e) => { if (e.target === els.actionModal) closeAll(); };

    const openBulkFromRem = document.getElementById('open-bulk-from-rem-btn');
    if (openBulkFromRem) {
      openBulkFromRem.onclick = () => {
        closeAll();
        state.msgSegment = 'EXPIRING';
        state.msgSelectedIds = null;
        state.activeNav = 'crm-messaging';
        state.crmOpen = true;
        renderAll();
      };
    }

    const sendRem = document.getElementById('send-reminders-btn');
    if (sendRem) {
      sendRem.onclick = () => {
        closeAll();
        showToast('Queued renewal reminders for ' + snap.expiringCount + ' members.');
      };
    }

    const genForm = document.getElementById('generic-action-form');
    if (genForm) {
      genForm.onsubmit = (e) => {
        e.preventDefault();
        closeAll();
        showToast('Entry saved to branch workspace.');
      };
    }

    const mFile = document.getElementById('modal-avatar-file');
    if (mFile) {
      mFile.onchange = () => handleImageFile(mFile.files && mFile.files[0], (url) => { updateProfile({ avatar: url }); openActionModal('profile'); });
    }
    const mRem = document.getElementById('modal-remove-avatar');
    if (mRem) {
      mRem.onclick = () => { updateProfile({ avatar: '' }); openActionModal('profile'); };
    }
    els.actionModal.querySelectorAll('[data-modal-preset]').forEach((b) => {
      b.onclick = () => { updateProfile({ avatar: b.getAttribute('data-modal-preset') }); openActionModal('profile'); };
    });
    const mProfForm = document.getElementById('modal-profile-form');
    if (mProfForm) {
      mProfForm.onsubmit = (e) => {
        e.preventDefault();
        updateProfile({
          name: document.getElementById('modal-prof-name').value.trim() || state.session.name,
          role: document.getElementById('modal-prof-role').value.trim() || state.session.role,
          phone: document.getElementById('modal-prof-phone').value.trim(),
        });
        closeAll();
        showToast('Profile details and photo updated.');
        if (state.activeNav.startsWith('admin-')) renderMainViewport();
      };
    }
  }

  function openDrilldown(cfg) {
    state.drilldown = cfg;
    state.drillSearch = '';
    state.drillPage = 1;
    renderDrilldownModal();
  }

  function renderDrilldownModal() {
    const cfg = state.drilldown;
    if (!cfg || !els.drilldownModal) {
      if (els.drilldownModal) els.drilldownModal.classList.add('hidden');
      return;
    }

    const branch = getBranch();
    const snap = getSnapshot();
    const cur = state.defaultCurrency;
    const q = state.drillSearch.trim().toLowerCase();
    const compactCls = state.compactTables ? ' compact' : '';

    let title = '';
    let toolbarHtml = '';
    let contentHtml = '';
    let paginationHtml = '';

    if (cfg.type === 'customers') {
      title = 'Customers';
      const ds = getReportDataset('drill-customers', { customerFilter: cfg.filter });
      const allCount = (state.customers || []).length;
      const activeCount = (state.customers || []).filter((c) => c.status === 'ACTIVE').length;
      const newCount = (state.customers || []).filter((c) => c.isNew).length;
      const inactiveCount = (state.customers || []).filter((c) => c.status === 'INACTIVE').length;

      const built = buildInteractiveReportMarkup({
        scopeKey: 'drill-customers',
        baseKey: 'drill-customers',
        dataset: ds,
        searchValue: state.drillSearch,
        page: state.drillPage,
        pageSize: state.drillPageSize,
        hideSearch: true,
        leadingActionHeader: 'Edit',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-open-customer="' + esc(row._rawCustomer.id) + '" tabindex="0"',
        renderLeadingCell: () => '<td style="text-align:center;"><button type="button" class="row-edit-btn" title="Open Customer Profile">' + EDIT_ICON_SVG + '</button></td>',
        extraButtonsHtml: '<button type="button" id="drill-create-cust-btn" class="btn-primary" style="width:auto;height:32px;padding:0 12px;font-size:11px;">+ Create</button>',
      });
      state.drillPage = built.meta.safePage;

      const tabs = [
        ['ALL', 'All (' + allCount + ')'],
        ['ACTIVE', 'Active (' + activeCount + ')'],
        ['NEW', 'New (' + newCount + ')'],
        ['INACTIVE', 'Inactive (' + inactiveCount + ')'],
        ['BALANCE', 'Balance Due'],
        ['PT', 'Personal Training'],
        ['EXPIRING', 'Expiring'],
      ];

      toolbarHtml =
        '<div class="modal-toolbar">' +
        '  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">' +
        '    <input type="search" id="drill-search-input" class="search-input" style="width:230px;padding-left:12px;" value="' + esc(state.drillSearch) + '" placeholder="Search code#, name, mobile, trainer..." />' +
        '    <div class="seg-group" style="flex-wrap:wrap;">' +
        tabs.map((t) => '<button type="button" class="seg-btn' + (cfg.filter === t[0] ? ' active' : '') + '" data-cust-tab="' + t[0] + '">' + t[1] + '</button>').join('') +
        '    </div>' +
        '  </div>' +
        '</div>' +
        built.toolbarHtml +
        built.rulesStripHtml;

      contentHtml = '<div class="report-scroll-area">' + built.tableHtml + '</div>';
      paginationHtml = renderPaginationBar(built.meta, built.cfg.pageSize || state.drillPageSize, 'drill');
    } else if (cfg.type === 'invoice') {
      title = 'Invoice Report';
      const ds = getReportDataset('drill-invoice', { invFilter: cfg.filter, packageFilter: cfg.packageFilter });
      const built = buildInteractiveReportMarkup({
        scopeKey: 'drill-invoice',
        baseKey: 'drill-invoice',
        dataset: ds,
        searchValue: state.drillSearch,
        page: state.drillPage,
        pageSize: state.drillPageSize,
        hideSearch: true,
        leadingActionHeader: 'Action',
        rowClass: 'clickable-row',
        getRowAttrs: (row) => ' data-drill-inv-id="' + esc(row._rawInvoice.id) + '" tabindex="0"',
        renderLeadingCell: (row) =>
          '<td style="text-align:center;white-space:nowrap;">' +
          '  <button type="button" class="row-edit-btn" title="Open Invoice Receipt">' + EDIT_ICON_SVG + '</button>' +
          '  <button type="button" class="row-edit-btn" data-drill-print-inv="' + esc(row._rawInvoice.id) + '" title="Receipt Print" style="color:var(--accent);">⎙</button>' +
          '</td>',
        extraButtonsHtml: '<button type="button" id="drill-create-inv-btn" class="btn-primary" style="width:auto;height:32px;padding:0 12px;font-size:11px;">+ Receipt</button>',
      });
      state.drillPage = built.meta.safePage;

      toolbarHtml =
        '<div class="modal-toolbar">' +
        '  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;font-size:12px;">' +
        '    <div style="display:flex;align-items:center;gap:12px;">' +
        [['ALL', 'All'], ['NEW', 'New Registration'], ['RENEWAL', 'Renewal']]
          .map((o) => '<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-weight:500;"><input type="radio" name="inv-mode" value="' + o[0] + '"' + (cfg.filter === o[0] ? ' checked' : '') + ' style="accent-color:#0d9488;" /><span>' + o[1] + '</span></label>')
          .join('') +
        '    </div>' +
        '    <input type="search" id="drill-search-input" class="search-input" style="width:220px;padding-left:12px;" value="' + esc(state.drillSearch) + '" placeholder="Search invoice, customer, doc#..." />' +
        '  </div>' +
        '  <div style="display:flex;align-items:center;gap:8px;font-size:11px;">' +
        '    <input type="date" id="drill-from-date" class="filter-select font-mono" value="' + esc(state.drillFromDate) + '" />' +
        '    <span style="color:var(--text-muted);">to</span>' +
        '    <input type="date" id="drill-to-date" class="filter-select font-mono" value="' + esc(state.drillToDate) + '" />' +
        '  </div>' +
        '</div>' +
        built.toolbarHtml +
        built.rulesStripHtml;

      contentHtml = '<div class="report-scroll-area">' + built.tableHtml + '</div>';
      paginationHtml = renderPaginationBar(built.meta, built.cfg.pageSize || state.drillPageSize, 'drill');
    } else if (cfg.type === 'pnl') {
      title = 'Profit & Loss Report';
      toolbarHtml =
        '<div class="modal-toolbar">' +
        '  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;font-size:12px;">' +
        '    <div style="display:flex;align-items:center;gap:8px;">' +
        '      <input type="date" id="drill-from-date" class="filter-select font-mono" value="' + esc(state.drillFromDate) + '" />' +
        '      <span style="color:var(--text-muted);">to</span>' +
        '      <input type="date" id="drill-to-date" class="filter-select font-mono" value="' + esc(state.drillToDate) + '" />' +
        '    </div>' +
        '    <div class="font-display tabular-nums" style="font-size:15px;font-weight:700;color:var(--text-primary);">Net Profit : ' + cur + ' ' + snap.profit.toLocaleString() + '.00</div>' +
        '    <div style="display:flex;align-items:center;gap:12px;">' +
        ['SUMMARY', 'DETAILED']
          .map((m) => '<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="radio" name="pnl-mode" value="' + m + '"' + (cfg.mode === m ? ' checked' : '') + ' style="accent-color:#0d9488;" /><span style="text-transform:capitalize;">' + m.toLowerCase() + '</span></label>')
          .join('') +
        '    </div>' +
        '  </div>' +
        '  <div style="display:flex;gap:8px;">' +
        '    <input type="search" id="drill-search-input" class="search-input" style="width:200px;padding-left:12px;" value="' + esc(state.drillSearch) + '" placeholder="Search doc#, description..." />' +
        (cfg.mode === 'SUMMARY' ? '    <button type="button" id="drill-export-btn" class="btn-chip">Export</button>' : '') +
        '  </div>' +
        '</div>';

      if (cfg.mode === 'SUMMARY') {
        const summaryRows = [
          { group: '4-REVENUE', color: 'var(--accent)', ledger: 'FITNESS INCOME-411000001', debit: 0, credit: snap.profit + snap.expenses },
          { group: '5-EXPENSE', color: 'var(--amber)', ledger: 'BRANCH OPERATING EXPENSES', debit: snap.expenses, credit: 0 },
        ].filter((sr) => (!q ? true : sr.group.toLowerCase().includes(q) || sr.ledger.toLowerCase().includes(q)));
        const meta = paginateRows(summaryRows, state.drillPage, state.drillPageSize);
        state.drillPage = meta.safePage;

        contentHtml =
          '<div class="report-scroll-area">' +
          '  <table class="data-table' + compactCls + '">' +
          '    <thead><tr><th style="text-align:left;">Account Group</th><th style="text-align:left;">Ledger</th><th style="text-align:right;">Debit (' + cur + ')</th><th style="text-align:right;">Credit (' + cur + ')</th></tr></thead>' +
          '    <tbody>' +
          (meta.pageRows.length === 0
            ? '<tr><td colspan="4" style="text-align:center;padding:28px;color:var(--text-muted);">No matching ledger groups.</td></tr>'
            : meta.pageRows
                .map(
                  (sr) =>
                    '<tr><td class="font-mono" style="text-align:left;color:' + sr.color + ';">' + esc(sr.group) + '</td><td style="text-align:left;font-weight:500;">' + esc(sr.ledger) + '</td><td class="font-mono tabular-nums" style="text-align:right;">' + sr.debit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</td><td class="font-mono tabular-nums" style="text-align:right;font-weight:600;">' + sr.credit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</td></tr>'
                )
                .join('')) +
          '    </tbody>' +
          '    <tfoot><tr style="font-weight:700;"><td colspan="2" style="text-align:right;">Net Profit</td><td class="font-mono tabular-nums" style="text-align:right;">' + snap.expenses.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</td><td class="font-mono tabular-nums" style="text-align:right;color:var(--accent);">' + snap.profit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</td></tr></tfoot>' +
          '  </table>' +
          '</div>';

        paginationHtml = renderPaginationBar(meta, state.drillPageSize, 'drill');
      } else {
        const ds = getReportDataset('drill-pnl');
        const built = buildInteractiveReportMarkup({
          scopeKey: 'drill-pnl',
          baseKey: 'drill-pnl',
          dataset: ds,
          searchValue: state.drillSearch,
          page: state.drillPage,
          pageSize: state.drillPageSize,
          hideSearch: true,
        });
        state.drillPage = built.meta.safePage;
        toolbarHtml += built.toolbarHtml + built.rulesStripHtml;
        contentHtml = '<div class="report-scroll-area">' + built.tableHtml + '</div>';
        paginationHtml = renderPaginationBar(built.meta, built.cfg.pageSize || state.drillPageSize, 'drill');
      }
    } else if (cfg.type === 'trainer') {
      const mTrainer = (state.masters.trainers || []).find((t) => t.name.toUpperCase() === String(cfg.trainerName || '').toUpperCase());
      const prof = mTrainer || D.TRAINER_PROFILES[cfg.trainerName] || { name: cfg.trainerName, avatar: D.DEFAULT_USER_AVATAR, specialty: 'Personal Training', shift: 'Full Shift' };
      const clients = (state.customers || []).filter((c) => String(c.trainer || '').toLowerCase() === cfg.trainerName.toLowerCase());
      const meta = paginateRows(clients, state.drillPage, state.drillPageSize);
      state.drillPage = meta.safePage;

      title = 'Trainer Details — ' + prof.name;
      toolbarHtml =
        '<div class="modal-toolbar">' +
        '  <div style="display:flex;align-items:center;gap:14px;">' +
        '    <img src="' + esc(prof.avatar) + '" alt="' + esc(prof.name) + '" referrerpolicy="no-referrer" style="width:52px;height:52px;border-radius:12px;object-fit:cover;object-position:top;border:1px solid var(--border);" />' +
        '    <div><h3 style="font-size:16px;font-weight:700;margin:0;">' + esc(prof.name) + '</h3><p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">' + esc(prof.specialty) + ' · ' + esc(prof.shift) + '</p></div>' +
        '  </div>' +
        '  <div style="display:flex;align-items:center;gap:8px;">' +
        (mTrainer ? '<button type="button" id="drill-edit-trainer-btn" class="btn-chip" data-trainer-id="' + esc(mTrainer.id) + '">Edit in Trainer Master</button>' : '') +
        '    <button type="button" id="drill-export-btn" class="btn-chip">Export Roster</button>' +
        '  </div>' +
        '</div>';

      contentHtml =
        '<div class="report-scroll-area">' +
        '  <table class="data-table' + compactCls + '">' +
        '    <thead><tr><th style="text-align:left;">Member</th><th style="text-align:left;">Code#</th><th style="text-align:left;">PT Start</th><th style="text-align:left;">PT Expiry</th><th style="text-align:left;">PT Inv No</th><th style="text-align:right;">PT Amount</th></tr></thead>' +
        '    <tbody>' +
        (meta.pageRows.length === 0
          ? '<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--text-muted);">Active PT roster assigned via branch desk.</td></tr>'
          : meta.pageRows
              .map(
                (c) =>
                  '<tr><td style="text-align:left;font-weight:600;">' + esc(c.name) + '</td><td class="font-mono" style="text-align:left;color:var(--accent);">' + esc(c.code) + '</td><td class="font-mono" style="text-align:left;">' + esc(c.ptJoin) + '</td><td class="font-mono" style="text-align:left;">' + esc(c.ptExpiry) + '</td><td class="font-mono" style="text-align:left;">' + esc(c.ptInvoiceNo) + '</td><td class="font-mono tabular-nums" style="text-align:right;font-weight:600;">' + cur + ' ' + Number(c.ptAmount || 0).toFixed(2) + '</td></tr>'
              )
              .join('')) +
        '    </tbody>' +
        '  </table>' +
        '</div>';

      paginationHtml = renderPaginationBar(meta, state.drillPageSize, 'drill');
    } else if (cfg.type === 'attendance') {
      const logs = (state.customers || []).slice(0, 12).map((c, idx) => ({
        name: c.name,
        code: c.code,
        gate: idx % 3 === 0 ? 'VIP RFID Turnstile' : 'Main RFID Turnstile',
        time: (idx < 9 ? '0' : '') + ((idx % 2) + 1) + ':' + String((idx * 7 + 12) % 60).padStart(2, '0'),
        status: c.status === 'INACTIVE' || c.biometricBlocked ? 'FLAGGED' : 'GRANTED',
      }));
      const meta = paginateRows(logs, state.drillPage, state.drillPageSize);
      state.drillPage = meta.safePage;

      title = 'Attendance Log — ' + cfg.day + ' (' + cfg.slot + ')';
      toolbarHtml =
        '<div class="modal-toolbar">' +
        '  <div style="display:flex;align-items:center;gap:12px;">' +
        '    <span style="font-size:13px;font-weight:600;color:var(--text-primary);">Turnstile Check-Ins Recorded:</span>' +
        '    <span class="font-display tabular-nums" style="font-size:16px;font-weight:700;color:var(--accent);">' + cfg.count + ' Members</span>' +
        '  </div>' +
        '  <button type="button" id="drill-export-btn" class="btn-chip">Export Log</button>' +
        '</div>';

      contentHtml =
        '<div class="report-scroll-area">' +
        '  <table class="data-table' + compactCls + '">' +
        '    <thead><tr><th style="text-align:left;">Member</th><th style="text-align:left;">Code#</th><th style="text-align:left;">Slot</th><th style="text-align:left;">Gate</th><th style="text-align:center;">Status</th></tr></thead>' +
        '    <tbody>' +
        meta.pageRows
          .map(
            (l) =>
              '<tr><td style="text-align:left;font-weight:600;">' + esc(l.name) + '</td><td class="font-mono" style="text-align:left;color:var(--accent);">' + esc(l.code) + '</td><td class="font-mono tabular-nums" style="text-align:left;">' + esc(cfg.slot) + '</td><td style="text-align:left;">' + esc(l.gate) + '</td><td style="text-align:center;font-weight:600;color:' + (l.status === 'GRANTED' ? '#059669' : 'var(--amber)') + ';">' + esc(l.status) + '</td></tr>'
          )
          .join('') +
        '    </tbody>' +
        '  </table>' +
        '</div>';

      paginationHtml = renderPaginationBar(meta, state.drillPageSize, 'drill');
    }

    els.drilldownModal.innerHTML =
      '<div class="modal-box wide">' +
      '  <div class="modal-head">' +
      '    <div style="display:flex;align-items:center;gap:10px;"><h2 style="font-size:16px;font-weight:600;">' + esc(title) + '</h2><span style="font-size:12px;color:#7fe3f0;">· ' + esc(branch.company + ' / ' + branch.branch) + '</span></div>' +
      '    <button type="button" id="close-drilldown-btn" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close report">✕</button>' +
      '  </div>' +
      toolbarHtml +
      contentHtml +
      paginationHtml +
      '</div>';

    els.drilldownModal.classList.remove('hidden');

    const closeBtn = document.getElementById('close-drilldown-btn');
    if (closeBtn) closeBtn.onclick = () => { state.drilldown = null; renderDrilldownModal(); };
    els.drilldownModal.onclick = (e) => { if (e.target === els.drilldownModal) { state.drilldown = null; renderDrilldownModal(); } };

    const sInput = document.getElementById('drill-search-input');
    if (sInput) {
      sInput.oninput = function () {
        const pos = sInput.selectionStart;
        state.drillSearch = sInput.value;
        state.drillPage = 1;
        renderDrilldownModal();
        const nextInput = document.getElementById('drill-search-input');
        if (nextInput instanceof HTMLInputElement) {
          nextInput.focus();
          if (typeof pos === 'number') nextInput.setSelectionRange(pos, pos);
        }
      };
    }

    els.drilldownModal.querySelectorAll('[data-cust-tab]').forEach((b) => {
      b.onclick = () => {
        state.drilldown = { type: 'customers', filter: b.getAttribute('data-cust-tab') };
        state.drillPage = 1;
        renderDrilldownModal();
      };
    });

    els.drilldownModal.querySelectorAll('input[name="inv-mode"]').forEach((r) => {
      r.onchange = () => {
        state.drilldown = { type: 'invoice', filter: r.value };
        state.drillPage = 1;
        renderDrilldownModal();
      };
    });

    els.drilldownModal.querySelectorAll('input[name="pnl-mode"]').forEach((r) => {
      r.onchange = () => {
        state.drilldown = Object.assign({}, state.drilldown, { mode: r.value });
        state.drillPage = 1;
        renderDrilldownModal();
      };
    });

    if (cfg.type === 'customers' || cfg.type === 'invoice' || (cfg.type === 'pnl' && cfg.mode !== 'SUMMARY')) {
      const scopeKey = 'drill-' + cfg.type;
      const ds = cfg.type === 'customers'
        ? getReportDataset('drill-customers', { customerFilter: cfg.filter })
        : cfg.type === 'invoice'
        ? getReportDataset('drill-invoice', { invFilter: cfg.filter, packageFilter: cfg.packageFilter })
        : getReportDataset('drill-pnl');
      bindInteractiveReportEvents(els.drilldownModal, {
        scopeKey: scopeKey,
        baseKey: scopeKey,
        dataset: ds,
        searchValue: state.drillSearch,
        onRefresh: function (resetPage) {
          if (resetPage) state.drillPage = 1;
          renderDrilldownModal();
        },
      });
    }

    bindPaginationControls(
      els.drilldownModal,
      'drill',
      function (nextPage) {
        state.drillPage = nextPage;
        renderDrilldownModal();
      },
      function (nextSize) {
        state.drillPageSize = nextSize;
        const sk = 'drill-' + cfg.type;
        if (state.reportConfigs[sk]) state.reportConfigs[sk].pageSize = nextSize;
        state.drillPage = 1;
        renderDrilldownModal();
      }
    );

    const fromEl = document.getElementById('drill-from-date');
    if (fromEl) fromEl.onchange = () => { state.drillFromDate = fromEl.value; };
    const toEl = document.getElementById('drill-to-date');
    if (toEl) toEl.onchange = () => { state.drillToDate = toEl.value; };

    const expBtn = document.getElementById('drill-export-btn');
    if (expBtn) {
      expBtn.onclick = () => {
        if (cfg.type === 'customers') {
          exportCustomersCsv(filterCustomers(cfg.filter, state.drillSearch), 'fitmate-customers-report.csv');
        } else {
          showToast(title + ' exported to CSV.');
        }
      };
    }

    const editTrBtn = document.getElementById('drill-edit-trainer-btn');
    if (editTrBtn) {
      editTrBtn.onclick = () => {
        const tid = editTrBtn.getAttribute('data-trainer-id');
        state.drilldown = null;
        renderDrilldownModal();
        if (tid) openMasterModal('trainer', tid);
      };
    }

    els.drilldownModal.querySelectorAll('[data-open-customer]').forEach((el) => {
      el.onclick = () => openCustomerProfile(el.getAttribute('data-open-customer'));
      el.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCustomerProfile(el.getAttribute('data-open-customer'));
        }
      };
    });

    const createCustBtn = document.getElementById('drill-create-cust-btn');
    if (createCustBtn) {
      createCustBtn.onclick = () => {
        openCustomerProfile(null);
      };
    }

    const createInvBtn = document.getElementById('drill-create-inv-btn');
    if (createInvBtn) {
      createInvBtn.onclick = () => {
        openInvoiceReceiptModal(null, null);
      };
    }

    els.drilldownModal.querySelectorAll('[data-drill-print-inv]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const inv = (state.invoices || []).find((i) => i.id === btn.getAttribute('data-drill-print-inv'));
        if (inv) openReceiptPrintModal(inv);
      };
    });

    els.drilldownModal.querySelectorAll('[data-drill-inv-id]').forEach((row) => {
      row.onclick = () => openInvoiceReceiptModal(row.getAttribute('data-drill-inv-id'), null);
    });
  }

  /* ============================================================
     Modern Interactive Report Engine (UI, Filters, Highlights)
     ============================================================ */
  const R = window.FitmateReportEngine;

  const REPORT_SOURCE_CATALOG = [
    { key: 'tx-customers', label: 'Customers Directory (Live)', desc: 'Live members, packages, balances & status' },
    { key: 'tx-receipt', label: 'Cash/Bank Receipt & Invoices (Live)', desc: 'Live cash/bank receipts & package invoices' },
    { key: 'tx-petty-cash', label: 'Petty Cash (Live)', desc: 'Branch petty cash vouchers, expense accounts & totals' },
    { key: 'tx-bank', label: 'Bank Transactions', desc: 'Bank deposits, POS batches & transfers' },
    { key: 'tx-invoice-return', label: 'Invoice Return', desc: 'Processed refunds & credit notes' },
    { key: 'tx-journal', label: 'Journal', desc: 'Accounting journal entries & adjustments' },
    { key: 'hr-employees', label: 'Employee List (HR)', desc: 'Staff & trainer directory, shifts, biometric IDs & salary structure' },
    { key: 'hr-att-summary', label: 'Attendance Summary (Payroll Month)', desc: 'Monthly per-employee present, late, absent, leave & OT totals' },
    { key: 'hr-att-details', label: 'Attendance Details (Payroll Month)', desc: 'Daily biometric check-in/out logs by payroll month' },
    { key: 'crm-enquiries', label: 'Enquiry List (CRM)', desc: 'Walk-in, WhatsApp, Instagram & referral leads with follow-up pipeline' },
    { key: 'crm-campaigns', label: 'Bulk WhatsApp Campaigns', desc: 'Sent customer WhatsApp broadcasts & delivery logs' },
    { key: 'rep-soa', label: 'Statement of Accounts', desc: 'Running branch ledger & balances' },
    { key: 'rep-pt', label: 'Personal Training Report', desc: 'Trainer revenue, sessions & active clients' },
    { key: 'rep-package-summary', label: 'Package wise summary Report', desc: 'Package sales volume & tier share' },
    { key: 'rep-pnl', label: 'Profit & Loss Report', desc: 'Revenue vs branch operating expenses' },
    { key: 'rep-absent', label: 'Absent Report', desc: 'Members with zero recent check-ins' },
    { key: 'rep-pt-allocation', label: 'Personal Training Allocation', desc: 'PT sessions completed vs remaining' },
  ];

  function getAvailablePayrollMonths() {
    const set = new Set(D.PAYROLL_MONTHS || ['DEC/2026', 'NOV/2026', 'OCT/2026']);
    (state.staffAttendance || []).forEach((log) => {
      if (log.payrollMonth) set.add(String(log.payrollMonth).toUpperCase());
    });
    const mOrder = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6, JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12 };
    return Array.from(set).sort((a, b) => {
      const [ma, ya] = a.split('/');
      const [mb, yb] = b.split('/');
      const va = (Number(ya) || 0) * 100 + (mOrder[ma] || 0);
      const vb = (Number(yb) || 0) * 100 + (mOrder[mb] || 0);
      return vb - va;
    });
  }

  function dateToPayrollMonth(dispOrIso) {
    if (!dispOrIso) return state.hrPayrollMonth || 'DEC/2026';
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const s = String(dispOrIso).trim().toUpperCase();
    const m1 = s.match(/^\d{2}-([A-Z]{3})-(\d{4})$/);
    if (m1) return m1[1] + '/' + m1[2];
    const m2 = s.match(/^(\d{4})-(\d{2})-\d{2}$/);
    if (m2) {
      const mi = Math.max(0, Math.min(11, Number(m2[2]) - 1));
      return months[mi] + '/' + m2[1];
    }
    return state.hrPayrollMonth || 'DEC/2026';
  }

  function computeEmployeeAttendanceSummary(payrollMonth, deptFilter) {
    const month = payrollMonth || state.hrPayrollMonth || 'DEC/2026';
    const dept = deptFilter && deptFilter !== 'ALL' ? deptFilter : null;
    const staffList = (state.employees || []).filter((e) => !dept || String(e.department || '').toUpperCase() === dept);
    const logs = (state.staffAttendance || []).filter((l) => String(l.payrollMonth || '').toUpperCase() === String(month).toUpperCase());

    return staffList.map((emp) => {
      const empLogs = logs.filter((l) => l.empId === emp.id || l.empCode === emp.empCode);
      let present = 0;
      let late = 0;
      let halfDay = 0;
      let absent = 0;
      let leave = 0;
      let workHrs = 0;
      let otHrs = 0;
      let lateMin = 0;
      empLogs.forEach((l) => {
        const st = String(l.status || '').toUpperCase();
        if (st === 'PRESENT') present += 1;
        else if (st === 'LATE') late += 1;
        else if (st === 'HALF DAY') halfDay += 1;
        else if (st === 'ABSENT') absent += 1;
        else if (st === 'LEAVE') leave += 1;
        workHrs += Number(l.workHrs || 0);
        otHrs += Number(l.otHrs || 0);
        lateMin += Number(l.lateMin || 0);
      });
      const workingDays = empLogs.length;
      const earnedUnits = present + late + halfDay * 0.5;
      const attPct = workingDays > 0 ? Number(((earnedUnits / workingDays) * 100).toFixed(1)) : 0;
      return {
        emp: emp,
        payrollMonth: month,
        workingDays: workingDays,
        present: present,
        late: late,
        halfDay: halfDay,
        absent: absent,
        leave: leave,
        workHrs: Number(workHrs.toFixed(2)),
        otHrs: Number(otHrs.toFixed(2)),
        lateMin: lateMin,
        attPct: attPct,
      };
    });
  }

  function shouldSumColumn(colName) {
    return /amount|amt|debit|credit|balance|revenue|paid|discount|refund|units|clients|sessions|completed|remaining|qty|rate|days|present|late|absent|leave|hrs|hours|salary|allowance/i.test(String(colName || '')) &&
      !/%|share|id|no|#|min/i.test(String(colName || ''));
  }

  function isMonoColumn(colName) {
    return /date|ref|doc|invoice|voucher|return|entry|code|mobile|id|finger|expiry|visit|debit|credit|balance|amount|amt|refund|rate|share|%|units|clients|sessions|completed|remaining|discount|paid|qty|month|shift|check|hrs|hours|days|salary|allowance|late/i.test(String(colName || ''));
  }

  function getReportDataset(sourceKey, extraOpts) {
    const opts = extraOpts || {};
    if (sourceKey === 'src-customers' || sourceKey === 'tx-customers' || sourceKey === 'drill-customers') {
      const baseList = (sourceKey === 'drill-customers' || sourceKey === 'tx-customers')
        ? filterCustomers(opts.customerFilter || 'ALL', '')
        : (state.customers || []);
      const columns = [
        { key: 'Registration', label: 'Registration', align: 'left', mono: true },
        { key: 'Finger ID', label: 'Finger ID', align: 'left', mono: true },
        { key: 'Code#', label: 'Code#', align: 'left', mono: true },
        { key: 'Name', label: 'Name', align: 'left', bold: true, isAvatarName: true },
        { key: 'Mobile', label: 'Mobile', align: 'left', mono: true },
        { key: 'Gender', label: 'Gender', align: 'left' },
        { key: 'Package Amount', label: 'Package Amount', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Paid Amount', label: 'Paid Amount', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Balance', label: 'Balance', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'PT Join', label: 'PT Join', align: 'left', mono: true },
        { key: 'Trainer', label: 'Trainer', align: 'left' },
        { key: 'PT Expiry', label: 'PT Expiry', align: 'left', mono: true },
        { key: 'PT Invoice No', label: 'PT Invoice No', align: 'left', mono: true },
        { key: 'PT Amount', label: 'PT Amount', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'PT Balance', label: 'PT Balance', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Expiry Date', label: 'Expiry Date', align: 'left', mono: true },
        { key: 'Status', label: 'Status', align: 'center', isStatus: true },
      ];
      const rows = baseList.map((c) => ({
        Registration: c.registration || '—',
        'Finger ID': c.biometricId || '—',
        'Code#': c.code || '',
        Name: c.name || '',
        Mobile: c.mobile || '',
        Gender: c.gender || '—',
        'Package Amount': Number(c.packageAmount || 0).toFixed(2),
        'Paid Amount': Number(c.paidAmount || 0).toFixed(2),
        Balance: Number(c.balance || 0).toFixed(2),
        'PT Join': c.ptJoin || 'N/A',
        Trainer: c.trainer || 'N/A',
        'PT Expiry': c.ptExpiry || 'N/A',
        'PT Invoice No': c.ptInvoiceNo || 'N/A',
        'PT Amount': Number(c.ptAmount || 0).toFixed(2),
        'PT Balance': Number(c.ptBalance || 0).toFixed(2),
        'Expiry Date': c.expiryDate || '—',
        Status: c.status || 'ACTIVE',
        _rawCustomer: c,
      }));
      return {
        key: sourceKey,
        title: 'Customers',
        subtitle: 'Registered club members, active packages, PT assignments, and balances',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'src-invoices' || sourceKey === 'tx-receipt' || sourceKey === 'drill-invoice') {
      const baseList = (state.invoices || []).filter((inv) => {
        if (sourceKey === 'drill-invoice') {
          if (opts.invFilter && opts.invFilter !== 'ALL' && inv.renewal !== opts.invFilter) return false;
          if (opts.packageFilter && !String(inv.pkg || '').toLowerCase().includes(String(opts.packageFilter).toLowerCase())) return false;
        }
        return true;
      });
      const columns = [
        { key: 'Date', label: 'Date', align: 'left', mono: true },
        { key: 'Period', label: 'Period', align: 'right', mono: true },
        { key: 'Customer', label: 'Customer', align: 'left', bold: true },
        { key: 'Doc#', label: 'Doc#', align: 'left', mono: true },
        { key: 'Invoice No', label: 'Invoice No', align: 'left', mono: true },
        { key: 'Transaction', label: 'Transaction', align: 'left' },
        { key: 'Type', label: 'Type', align: 'center' },
        { key: 'Package', label: 'Package', align: 'left' },
        { key: 'Start Date', label: 'Start Date', align: 'left', mono: true },
        { key: 'Expiry Date', label: 'Expiry Date', align: 'left', mono: true },
        { key: 'Duration', label: 'Duration', align: 'left' },
        { key: 'Package Amt', label: 'Package Amt', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Discount', label: 'Discount', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Paid Amt', label: 'Paid Amt', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Balance', label: 'Balance', align: 'right', mono: true, sum: true, decimals: 2 },
      ];
      const rows = baseList.map((inv) => ({
        Date: inv.date || '',
        Period: String(inv.period || 1),
        Customer: (inv.customerCode || '') + '-' + (inv.customerName || ''),
        'Doc#': inv.docNo || '',
        'Invoice No': inv.invoiceNo || '',
        Transaction: inv.transaction || 'CASH',
        Type: inv.renewal || 'NEW',
        Package: inv.pkg || '',
        'Start Date': inv.startDate || '',
        'Expiry Date': inv.expiryDate || '',
        Duration: inv.duration || '',
        'Package Amt': Number(inv.packageAmount || 0).toFixed(2),
        Discount: Number(inv.discount || 0).toFixed(2),
        'Paid Amt': Number(inv.paidAmount || 0).toFixed(2),
        Balance: Number(inv.balance || 0).toFixed(2),
        _rawInvoice: inv,
      }));
      return {
        key: sourceKey,
        title: sourceKey === 'tx-receipt' ? 'Cash / Bank Receipt' : 'Invoice Report',
        subtitle: 'Live membership & personal training invoices and collections',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'tx-petty-cash') {
      const fromIso = opts.fromDate != null ? opts.fromDate : state.pettyFromDate;
      const toIso = opts.toDate != null ? opts.toDate : state.pettyToDate;
      const baseList = (state.pettyCash || []).filter((v) => {
        const iso = toIsoDate(v.docDate);
        if (fromIso && iso && iso < fromIso) return false;
        if (toIso && iso && iso > toIso) return false;
        return true;
      });
      const columns = [
        { key: 'Doc#', label: 'Doc#', align: 'left', mono: true },
        { key: 'Date', label: 'Date', align: 'left', mono: true },
        { key: 'Description', label: 'Description', align: 'left', bold: true },
        { key: 'Posted by', label: 'Posted by', align: 'left' },
        { key: 'Narration', label: 'Narration', align: 'left' },
        { key: 'Amount', label: 'Amount', align: 'right', mono: true, sum: true, decimals: 2 },
      ];
      const rows = baseList.map((v) => ({
        'Doc#': v.docNo || '',
        Date: v.docDate || '',
        Description: v.description || '',
        'Posted by': v.postedBy || 'admin@eaglefitness.com',
        Narration: v.narration || v.description || '',
        Amount: Number(v.amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        _rawPetty: v,
      }));
      return {
        key: sourceKey,
        title: 'Petty Cash Report',
        subtitle: 'Click any voucher row or edit icon to view, edit, add line items, or print voucher',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'tx-bank') {
      const columns = [
        { key: 'Doc Code', label: 'Doc Code', align: 'left', mono: true },
        { key: 'Date', label: 'Date', align: 'left', mono: true },
        { key: 'Chq No', label: 'Chq No', align: 'left', mono: true },
        { key: 'Chq Date', label: 'Chq Date', align: 'left', mono: true },
        { key: 'Amount', label: 'Amount', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Description', label: 'Description', align: 'left', bold: true },
      ];
      const rows = (state.bankTx || []).map((b) => ({
        'Doc Code': b.docCode || '',
        Date: b.date || '',
        'Chq No': b.chqNo || '',
        'Chq Date': b.chqDate || '',
        Amount: Number(b.amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        Description: b.description || '',
        _rawBank: b,
      }));
      return {
        key: sourceKey,
        title: 'Bank Transactions',
        subtitle: 'Contra entries, branch cash deposits & POS settlements — click any row to edit or print',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'tx-invoice-return') {
      const fromIso = opts.fromDate != null ? opts.fromDate : state.returnFromDate;
      const toIso = opts.toDate != null ? opts.toDate : state.returnToDate;
      const baseList = (state.invoiceReturns || []).filter((r) => {
        const iso = toIsoDate(r.date);
        if (fromIso && iso && iso < fromIso) return false;
        if (toIso && iso && iso > toIso) return false;
        return true;
      });
      const columns = [
        { key: 'Date', label: 'Date', align: 'left', mono: true },
        { key: 'Customer', label: 'Customer', align: 'left', bold: true },
        { key: 'Doc#', label: 'Doc#', align: 'left', mono: true },
        { key: 'Transaction', label: 'Transaction', align: 'left' },
        { key: 'Duration', label: 'Duration', align: 'left' },
        { key: 'Discount', label: 'Discount', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Paid Amount', label: 'Paid Amount', align: 'right', mono: true, sum: true, decimals: 2 },
      ];
      const rows = baseList.map((r) => ({
        Date: r.date || '',
        Customer: r.customerLabel || ((r.customerCode || '') + '-' + (r.customerName || '')),
        'Doc#': r.docNo || '',
        Transaction: r.docType || 'CASH',
        Duration: r.duration || '1 MONTH',
        Discount: Number(r.discount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        'Paid Amount': Number(r.paidAmount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        _rawReturn: r,
      }));
      return {
        key: sourceKey,
        title: 'Invoice Return',
        subtitle: 'Processed refunds & credit notes — click any return row to edit packages or print',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'tx-journal') {
      const fromIso = opts.fromDate != null ? opts.fromDate : state.journalFromDate;
      const toIso = opts.toDate != null ? opts.toDate : state.journalToDate;
      const baseList = (state.journals || []).filter((j) => {
        const iso = toIsoDate(j.docDate);
        if (fromIso && iso && iso < fromIso) return false;
        if (toIso && iso && iso > toIso) return false;
        return true;
      });
      const columns = [
        { key: 'Doc#', label: 'Doc#', align: 'left', mono: true },
        { key: 'Doc Date', label: 'Doc Date', align: 'left', mono: true },
        { key: 'Branch', label: 'Branch', align: 'left' },
        { key: 'Description', label: 'Description', align: 'left', bold: true },
        { key: 'Total Debit', label: 'Total Debit', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Total Credit', label: 'Total Credit', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Posted by', label: 'Posted by', align: 'left' },
      ];
      const rows = baseList.map((j) => {
        const deb = (j.lines || []).reduce((s, l) => s + Number(l.debit || 0), 0);
        const crd = (j.lines || []).reduce((s, l) => s + Number(l.credit || 0), 0);
        return {
          'Doc#': j.docNo || '',
          'Doc Date': j.docDate || '',
          Branch: j.branch || 'WUKAIR',
          Description: j.description || '',
          'Total Debit': deb.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          'Total Credit': crd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          'Posted by': j.postedBy || 'admin@eaglefitness.com',
          _rawJournal: j,
        };
      });
      return {
        key: sourceKey,
        title: 'Journal Report',
        subtitle: 'Double-entry journal vouchers — click any entry to edit debit/credit lines or print',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'modal-cust-tx') {
      const targetCust = opts.customer || (state.txListModal && state.txListModal.customer);
      const list = targetCust ? findCustomerInvoices(targetCust) : (state.invoices || []);
      const columns = [
        { key: 'Doc#', label: 'Doc#', align: 'left', mono: true },
        { key: 'Date', label: 'Date', align: 'left', mono: true },
        { key: 'Transaction Type', label: 'Transaction Type', align: 'left' },
        { key: 'Package', label: 'Package', align: 'left', bold: true },
        { key: 'Qty', label: 'Qty', align: 'right', mono: true, sum: true, decimals: 0 },
        { key: 'Rate', label: 'Rate', align: 'right', mono: true, sum: true, decimals: 2 },
      ];
      const rows = list.map((inv) => ({
        'Doc#': inv.docNo || '',
        Date: inv.date || '',
        'Transaction Type': inv.transaction || 'CASH',
        Package: inv.pkg || '',
        Qty: String(Number(inv.qty || 1)),
        Rate: Number(inv.packageAmount || 0).toFixed(2),
        _rawInvoice: inv,
      }));
      return {
        key: sourceKey,
        title: targetCust ? 'Transactions — ' + targetCust.code + ' ' + targetCust.name : 'Customer Transactions',
        subtitle: 'Customer invoice receipts and payment history',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'hr-employees') {
      const columns = [
        { key: 'Emp Code#', label: 'Emp Code#', align: 'left', mono: true },
        { key: 'Name', label: 'Name', align: 'left', bold: true, isAvatarName: true },
        { key: 'Designation', label: 'Designation', align: 'left' },
        { key: 'Department', label: 'Department', align: 'left' },
        { key: 'Branch', label: 'Branch', align: 'left' },
        { key: 'Shift', label: 'Shift', align: 'left', mono: true },
        { key: 'Biometric ID', label: 'Biometric ID', align: 'left', mono: true },
        { key: 'Mobile', label: 'Mobile', align: 'left', mono: true },
        { key: 'Joining Date', label: 'Joining Date', align: 'left', mono: true },
        { key: 'Basic Salary', label: 'Basic Salary', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'PT %', label: 'PT %', align: 'right', mono: true },
        { key: 'Status', label: 'Status', align: 'center', isStatus: true },
      ];
      const rows = (state.employees || []).map((emp) => ({
        'Emp Code#': emp.empCode || '',
        Name: emp.name || '',
        Designation: emp.designation || '',
        Department: emp.department || '',
        Branch: emp.branch || 'WUKAIR',
        Shift: emp.shiftLabel || emp.shift || '',
        'Biometric ID': emp.biometricId || '—',
        Mobile: emp.mobile || '',
        'Joining Date': emp.joiningDate || '',
        'Basic Salary': Number(emp.basicSalary || 0).toFixed(2),
        'PT %': (Number(emp.ptCommissionPct || 0)) + '%',
        Status: emp.status || 'ACTIVE',
        _rawEmployee: emp,
      }));
      return {
        key: sourceKey,
        title: 'Employee List',
        subtitle: 'Staff & trainer profiles, shift schedules, biometric IDs, and compensation structure',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'hr-att-summary') {
      const payrollMonth = opts.payrollMonth || state.hrPayrollMonth || 'DEC/2026';
      const deptFilter = opts.department != null ? opts.department : state.hrSummaryDept;
      const summaryRows = computeEmployeeAttendanceSummary(payrollMonth, deptFilter);
      const columns = [
        { key: 'Emp Code#', label: 'Emp Code#', align: 'left', mono: true },
        { key: 'Name', label: 'Employee', align: 'left', bold: true, isAvatarName: true },
        { key: 'Department', label: 'Department', align: 'left' },
        { key: 'Shift', label: 'Shift', align: 'left', mono: true },
        { key: 'Payroll Month', label: 'Payroll Month', align: 'center', mono: true },
        { key: 'Working Days', label: 'Working Days', align: 'right', mono: true, sum: true, decimals: 0 },
        { key: 'Present', label: 'Present', align: 'right', mono: true, sum: true, decimals: 0 },
        { key: 'Late', label: 'Late', align: 'right', mono: true, sum: true, decimals: 0 },
        { key: 'Half Day', label: 'Half Day', align: 'right', mono: true, sum: true, decimals: 0 },
        { key: 'Absent', label: 'Absent', align: 'right', mono: true, sum: true, decimals: 0 },
        { key: 'Leave', label: 'Leave', align: 'right', mono: true, sum: true, decimals: 0 },
        { key: 'OT Hrs', label: 'OT Hrs', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Worked Hrs', label: 'Worked Hrs', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Attendance %', label: 'Attendance %', align: 'right', mono: true },
      ];
      const rows = summaryRows.map((s) => ({
        'Emp Code#': s.emp.empCode || '',
        Name: s.emp.name || '',
        Department: s.emp.department || '',
        Shift: s.emp.shiftLabel || s.emp.shift || '',
        'Payroll Month': s.payrollMonth,
        'Working Days': String(s.workingDays),
        Present: String(s.present),
        Late: String(s.late),
        'Half Day': String(s.halfDay),
        Absent: String(s.absent),
        Leave: String(s.leave),
        'OT Hrs': s.otHrs.toFixed(2),
        'Worked Hrs': s.workHrs.toFixed(2),
        'Attendance %': s.attPct.toFixed(1) + '%',
        _rawEmployee: s.emp,
        _rawSummary: s,
      }));
      return {
        key: sourceKey,
        title: 'Attendance Summary — ' + payrollMonth,
        subtitle: 'Monthly staff attendance rollup by payroll month — click any employee row to inspect daily logs',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'hr-att-details') {
      const payrollMonth = opts.payrollMonth || state.hrPayrollMonth || 'DEC/2026';
      const empFilter = opts.empCode != null ? opts.empCode : state.hrDetailsEmpCode;
      const empMap = {};
      (state.employees || []).forEach((e) => { empMap[e.empCode] = e; empMap[e.id] = e; });
      const logs = (state.staffAttendance || []).filter((l) => {
        if (payrollMonth && payrollMonth !== 'ALL' && String(l.payrollMonth || '').toUpperCase() !== String(payrollMonth).toUpperCase()) return false;
        if (empFilter && empFilter !== 'ALL' && l.empCode !== empFilter && l.empId !== empFilter) return false;
        return true;
      });
      const columns = [
        { key: 'Date', label: 'Date', align: 'left', mono: true },
        { key: 'Day', label: 'Day', align: 'center', mono: true },
        { key: 'Payroll Month', label: 'Payroll Month', align: 'center', mono: true },
        { key: 'Emp Code#', label: 'Emp Code#', align: 'left', mono: true },
        { key: 'Name', label: 'Employee', align: 'left', bold: true, isAvatarName: true },
        { key: 'Department', label: 'Department', align: 'left' },
        { key: 'Shift', label: 'Shift', align: 'left', mono: true },
        { key: 'Biometric Gate', label: 'Biometric Gate', align: 'left' },
        { key: 'Check In', label: 'Check In', align: 'center', mono: true },
        { key: 'Check Out', label: 'Check Out', align: 'center', mono: true },
        { key: 'Work Hrs', label: 'Work Hrs', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Late (Min)', label: 'Late (Min)', align: 'right', mono: true, sum: true, decimals: 0 },
        { key: 'OT Hrs', label: 'OT Hrs', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Status', label: 'Status', align: 'center', isStatus: true },
        { key: 'Remarks', label: 'Remarks', align: 'left' },
      ];
      const rows = logs.map((l) => ({
        Date: l.date || '',
        Day: l.dayName || '',
        'Payroll Month': l.payrollMonth || '',
        'Emp Code#': l.empCode || '',
        Name: l.empName || '',
        Department: l.department || '',
        Shift: l.shiftLabel || '',
        'Biometric Gate': l.gate || '—',
        'Check In': l.checkIn || '—',
        'Check Out': l.checkOut || '—',
        'Work Hrs': Number(l.workHrs || 0).toFixed(2),
        'Late (Min)': String(Number(l.lateMin || 0)),
        'OT Hrs': Number(l.otHrs || 0).toFixed(2),
        Status: l.status || 'PRESENT',
        Remarks: l.remarks || '',
        _rawAttendance: l,
        _rawEmployee: empMap[l.empCode] || empMap[l.empId] || null,
      }));
      return {
        key: sourceKey,
        title: 'Attendance Details — ' + payrollMonth,
        subtitle: 'Daily biometric punch records and shift hours by payroll month — click any row to edit',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'crm-enquiries') {
      const statusTab = opts.statusTab || 'ALL';
      const list = (state.enquiries || []).filter((e) => statusTab === 'ALL' || e.status === statusTab);
      const columns = [
        { key: 'Enq#', label: 'Enq#', align: 'left', mono: true },
        { key: 'Date', label: 'Date', align: 'left', mono: true },
        { key: 'Prospect Name', label: 'Prospect Name', align: 'left', bold: true },
        { key: 'Mobile', label: 'Mobile', align: 'left', mono: true },
        { key: 'Source', label: 'Source', align: 'left' },
        { key: 'Interested Package', label: 'Interested Package', align: 'left' },
        { key: 'Est. Value', label: 'Est. Value', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Follow-Up Date', label: 'Follow-Up Date', align: 'left', mono: true },
        { key: 'Assigned Staff', label: 'Assigned Staff', align: 'left' },
        { key: 'Branch', label: 'Branch', align: 'left' },
        { key: 'Status', label: 'Status', align: 'center', isStatus: true },
        { key: 'Notes', label: 'Notes', align: 'left' },
      ];
      const rows = list.map((e) => ({
        'Enq#': e.enqNo,
        Date: e.date,
        'Prospect Name': e.name,
        Mobile: e.mobile,
        Source: e.source,
        'Interested Package': e.interestedPackage,
        'Est. Value': Number(e.estimatedValue || 0).toFixed(2),
        'Follow-Up Date': e.followUpDate || '—',
        'Assigned Staff': e.assignedStaff || '—',
        Branch: e.branch || 'WUKAIR',
        Status: e.status || 'NEW',
        Notes: e.notes || '',
        _rawEnquiry: e,
      }));
      return {
        key: sourceKey,
        title: 'Enquiry List',
        subtitle: 'Prospective member pipeline, lead sources & follow-up tracking — click any row to edit or convert',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'crm-campaigns') {
      const columns = [
        { key: 'Sent At', label: 'Sent At', align: 'left', mono: true },
        { key: 'Campaign Title', label: 'Campaign Title', align: 'left', bold: true },
        { key: 'Channel', label: 'Channel', align: 'left' },
        { key: 'WhatsApp Sender', label: 'WhatsApp Sender', align: 'left', mono: true },
        { key: 'Audience Segment', label: 'Audience Segment', align: 'left' },
        { key: 'Recipients', label: 'Recipients', align: 'right', mono: true, sum: true, decimals: 0 },
        { key: 'Delivered', label: 'Delivered', align: 'right', mono: true, sum: true, decimals: 0 },
        { key: 'Sent By', label: 'Sent By', align: 'left' },
        { key: 'Status', label: 'Status', align: 'center', isStatus: true },
        { key: 'Message Preview', label: 'Message Preview', align: 'left' },
      ];
      const rows = (state.campaigns || []).map((c) => ({
        'Sent At': c.sentAt,
        'Campaign Title': c.title,
        Channel: 'WhatsApp',
        'WhatsApp Sender': c.senderNumber || '+974 5512 8840',
        'Audience Segment': c.segment,
        Recipients: String(Number(c.recipientCount || 0)),
        Delivered: String(Number(c.deliveredCount || 0)),
        'Sent By': c.sentBy || 'admin@eaglefitness.com',
        Status: 'DELIVERED',
        'Message Preview': c.messagePreview || '',
      }));
      return {
        key: sourceKey,
        title: 'Bulk WhatsApp Campaign Log',
        subtitle: 'WhatsApp broadcast history across membership renewals, enquiries, and win-back lists',
        columns: columns,
        rows: rows,
      };
    }

    if (sourceKey === 'drill-pnl') {
      const columns = [
        { key: 'Type', label: 'Type', align: 'left', mono: true },
        { key: 'Class', label: 'Class', align: 'left' },
        { key: 'Ledger', label: 'Ledger', align: 'left' },
        { key: 'Account', label: 'Account', align: 'left', mono: true },
        { key: 'Doc#', label: 'Doc#', align: 'left', mono: true },
        { key: 'Date', label: 'Date', align: 'left', mono: true },
        { key: 'Description', label: 'Description', align: 'left', bold: true },
        { key: 'Debit', label: 'Debit', align: 'right', mono: true, sum: true, decimals: 2 },
        { key: 'Credit', label: 'Credit', align: 'right', mono: true, sum: true, decimals: 2 },
      ];
      const rows = (D.PNL_DATASET || []).map((r) => ({
        Type: r.type,
        Class: r.cls,
        Ledger: r.ledger,
        Account: r.account,
        'Doc#': r.docNo,
        Date: r.date,
        Description: r.description,
        Debit: Number(r.debit || 0).toFixed(2),
        Credit: Number(r.credit || 0).toFixed(2),
      }));
      return {
        key: sourceKey,
        title: 'Profit & Loss Report',
        subtitle: 'Detailed branch revenue & expense ledger',
        columns: columns,
        rows: rows,
      };
    }

    const sec = D.SECTION_DATA[sourceKey] || D.SECTION_DATA['rep-soa'];
    const columns = sec.columns.map((cName) => ({
      key: cName,
      label: cName,
      align: isNumericColumn(cName) ? 'right' : 'left',
      mono: isMonoColumn(cName),
      sum: shouldSumColumn(cName),
      decimals: /amount|amt|debit|credit|balance|revenue|rate/i.test(cName) ? 2 : 0,
    }));
    const rows = sec.rows.map((arr) => {
      const obj = {};
      sec.columns.forEach((col, i) => {
        obj[col] = arr[i] != null ? arr[i] : '';
      });
      return obj;
    });
    return {
      key: sourceKey,
      title: sec.title,
      subtitle: sec.subtitle,
      columns: columns,
      rows: rows,
    };
  }

  function getReportConfig(scopeKey, columns, defaultPageSize) {
    if (!state.reportConfigs[scopeKey]) {
      state.reportConfigs[scopeKey] = R.createDefaultConfig(columns, defaultPageSize || 10);
    }
    return state.reportConfigs[scopeKey];
  }

  function closeReportPopovers() {
    if (els.reportPopoverLayer) {
      els.reportPopoverLayer.classList.add('hidden');
      els.reportPopoverLayer.innerHTML = '';
    }
  }

  function getScopedPrivateReports(baseKey) {
    return R.getPrivateReports(state.session && state.session.email, baseKey);
  }

  function getAllUserPrivateReports() {
    return R.getPrivateReports(state.session && state.session.email, null);
  }

  function openPrivateReport(reportObj) {
    if (!reportObj) return;
    closeReportPopovers();
    const baseKey = reportObj.baseKey || 'rep-soa';
    if (state.drilldown && (baseKey === 'drill-customers' || baseKey === 'drill-invoice' || baseKey === 'drill-pnl')) {
      const ds = getReportDataset(baseKey);
      state.reportConfigs[baseKey] = R.cloneConfig(reportObj.config, ds.columns);
      state.reportActivePrivateId[baseKey] = reportObj.id;
      state.drillPageSize = state.reportConfigs[baseKey].pageSize || state.drillPageSize;
      state.drillPage = 1;
      renderDrilldownModal();
      return;
    }
    if (state.txListModal && baseKey === 'modal-cust-tx') {
      const ds = getReportDataset('modal-cust-tx', { customer: state.txListModal.customer });
      state.reportConfigs['modal-cust-tx'] = R.cloneConfig(reportObj.config, ds.columns);
      state.reportActivePrivateId['modal-cust-tx'] = reportObj.id;
      state.txListModal.page = 1;
      renderTransactionsModal();
      return;
    }
    state.drilldown = null;
    if (els.drilldownModal) els.drilldownModal.classList.add('hidden');
    state.txListModal = null;

    const normalizedKey = baseKey === 'src-customers' ? 'tx-customers' : baseKey === 'src-invoices' ? 'tx-receipt' : baseKey;
    if (normalizedKey.startsWith('rep-') || normalizedKey.startsWith('tx-') || normalizedKey.startsWith('hr-') || normalizedKey.startsWith('crm-')) {
      const ds = getReportDataset(normalizedKey);
      state.activeNav = normalizedKey;
      if (normalizedKey.startsWith('rep-')) state.reportsOpen = true;
      if (normalizedKey.startsWith('tx-')) state.transactionsOpen = true;
      if (normalizedKey.startsWith('hr-')) state.hrOpen = true;
      if (normalizedKey.startsWith('crm-')) state.crmOpen = true;
      state.reportCustomView = null;
      state.reportConfigs[normalizedKey] = R.cloneConfig(reportObj.config, ds.columns);
      state.reportActivePrivateId[normalizedKey] = reportObj.id;
      state.tablePageSize = state.reportConfigs[normalizedKey].pageSize || state.tablePageSize;
      state.tablePage = 1;
      renderAll();
    } else {
      const scopeKey = 'rep-custom';
      const ds = getReportDataset(baseKey);
      state.activeNav = 'rep-custom';
      state.reportsOpen = true;
      state.reportCustomView = { baseKey: baseKey, privateId: reportObj.id, title: reportObj.name, description: reportObj.description || ds.subtitle };
      state.reportConfigs[scopeKey] = R.cloneConfig(reportObj.config, ds.columns);
      state.reportActivePrivateId[scopeKey] = reportObj.id;
      state.tablePageSize = state.reportConfigs[scopeKey].pageSize || state.tablePageSize;
      state.tablePage = 1;
      renderAll();
    }
  }

  function buildInteractiveReportMarkup(opts) {
    const scopeKey = opts.scopeKey;
    const baseKey = opts.baseKey || scopeKey;
    const dataset = opts.dataset;
    const cfg = getReportConfig(scopeKey, dataset.columns, opts.pageSize || 10);
    const searchVal = opts.searchValue != null ? opts.searchValue : (state.reportSearch[scopeKey] || '');
    const processedRows = R.applyReportConfig(dataset.rows, dataset.columns, cfg, searchVal);
    const visibleCols = R.getVisibleColumnDefs(dataset.columns, cfg);

    const curPage = opts.page != null ? opts.page : state.tablePage;
    const curSize = opts.pageSize != null ? opts.pageSize : (cfg.pageSize || state.tablePageSize);
    const meta = paginateRows(processedRows, curPage, curSize);

    const scopedPrivates = getScopedPrivateReports(baseKey);
    const allPrivates = getAllUserPrivateReports();
    const activePrivId = state.reportActivePrivateId[scopeKey] || '';
    const activePrivObj = allPrivates.find((p) => p.id === activePrivId) || null;
    const filterCount = R.countActiveFilters(cfg);
    const hlCount = R.countActiveHighlights(cfg);
    const compactCls = state.compactTables ? ' compact' : '';

    // Toolbar HTML
    const toolbarHtml =
      '<div class="rpt-toolbar">' +
      '  <div class="rpt-toolbar-left">' +
      '    <div class="rpt-switcher-wrap">' +
      '      <select class="rpt-saved-select" data-rpt-switcher="' + esc(scopeKey) + '" title="Switch saved report view">' +
      '        <option value="__PRIMARY__"' + (!activePrivId ? ' selected' : '') + '>Primary Report (Default)</option>' +
      (scopedPrivates.length > 0
        ? '<optgroup label="Private Reports (This View)">' +
          scopedPrivates.map((pr) => '<option value="' + esc(pr.id) + '"' + (activePrivId === pr.id ? ' selected' : '') + '>🔒 ' + esc(pr.name) + '</option>').join('') +
          '</optgroup>'
        : '') +
      (allPrivates.filter((p) => p.baseKey !== baseKey).length > 0
        ? '<optgroup label="Other Saved Private Reports">' +
          allPrivates.filter((p) => p.baseKey !== baseKey).map((pr) => '<option value="' + esc(pr.id) + '"' + (activePrivId === pr.id ? ' selected' : '') + '>📄 ' + esc(pr.name) + '</option>').join('') +
          '</optgroup>'
        : '') +
      '      </select>' +
      '    </div>' +
      (opts.hideSearch
        ? ''
        : '<input type="search" class="search-input" style="width:210px;padding-left:12px;height:32px;font-size:12px;" data-rpt-search="' + esc(scopeKey) + '" value="' + esc(searchVal) + '" placeholder="Search all columns..." />') +
      '    <button type="button" class="rpt-tool-btn' + (cfg.showInlineColumnFilters ? ' active' : '') + '" data-rpt-toggle-inline="' + esc(scopeKey) + '" title="Toggle per-column filter inputs">' +
      '      <span>Column Filters</span>' +
      '    </button>' +
      '    <button type="button" class="rpt-tool-btn' + (filterCount > 0 ? ' active' : '') + '" data-rpt-open-adv="' + esc(scopeKey) + '">' +
      '      <span>Filter</span>' + (filterCount > 0 ? '<span class="rpt-count-num">(' + filterCount + ')</span>' : '') +
      '    </button>' +
      '    <button type="button" class="rpt-tool-btn' + (hlCount > 0 ? ' active' : '') + '" data-rpt-open-hl="' + esc(scopeKey) + '">' +
      '      <span>Highlight</span>' + (hlCount > 0 ? '<span class="rpt-count-num">(' + hlCount + ')</span>' : '') +
      '    </button>' +
      '  </div>' +
      '  <div class="rpt-toolbar-right">' +
      (opts.extraButtonsHtml || '') +
      '    <button type="button" class="rpt-tool-btn" data-rpt-actions="' + esc(scopeKey) + '">Actions ▾</button>' +
      '    <button type="button" class="rpt-tool-btn" data-rpt-save-private="' + esc(scopeKey) + '">' + (activePrivObj ? 'Update Private' : 'Save Private') + '</button>' +
      '    <button type="button" class="rpt-tool-btn primary" data-rpt-create-custom="' + esc(scopeKey) + '">+ Create Report</button>' +
      '    <button type="button" class="rpt-tool-btn" data-rpt-my-reports="' + esc(scopeKey) + '">My Reports <span class="rpt-count-num">(' + allPrivates.length + ')</span></button>' +
      '  </div>' +
      '</div>';

    const rulesStripHtml = R.buildActiveRulesChipsHtml(dataset.columns, cfg);

    // Table Headers
    const leadingActionTh = opts.leadingActionHeader ? '<th style="width:70px;text-align:center;">' + esc(opts.leadingActionHeader) + '</th>' : '';
    const leadingFilterTh = opts.leadingActionHeader ? '<th></th>' : '';

    const colHeadersHtml = visibleCols
      .map((col) => {
        const alignCls = col.align === 'right' ? ' align-right' : col.align === 'center' ? ' align-center' : '';
        const isFiltered = R.isColumnFilterActive((cfg.columnFilters || {})[col.key]);
        const sortObj = (cfg.sorts || []).find((s) => s.column === col.key);
        const sortIcon = sortObj ? (sortObj.dir === 'desc' ? '↓' : '↑') : '';
        const filterIcon = isFiltered ? '⧩' : '▾';
        return (
          '<th style="text-align:' + (col.align || 'left') + ';">' +
          '  <button type="button" class="rpt-th-btn' + alignCls + (isFiltered ? ' filtered' : '') + (sortObj ? ' sorted' : '') + '" data-rpt-col-menu="' + esc(col.key) + '" title="Filter or sort ' + esc(col.label) + '">' +
          '    <span>' + esc(col.label) + '</span>' +
          '    <span class="rpt-th-icons">' + (sortIcon ? '<span>' + sortIcon + '</span>' : '') + '<span>' + filterIcon + '</span></span>' +
          '  </button>' +
          '</th>'
        );
      })
      .join('');

    const inlineFilterRowHtml = cfg.showInlineColumnFilters
      ? '<tr class="rpt-col-filter-row">' +
        leadingFilterTh +
        visibleCols
          .map((col) => {
            const cf = (cfg.columnFilters || {})[col.key];
            const val = cf && typeof cf.val === 'string' ? cf.val : '';
            const hasVal = val.trim() !== '' || (cf && Array.isArray(cf.values) && cf.values.length > 0);
            return (
              '<th>' +
              '  <input type="search" class="rpt-col-filter-input' + (hasVal ? ' has-val' : '') + '" data-rpt-col-input="' + esc(col.key) + '" value="' + esc(val) + '" placeholder="Filter ' + esc(col.label) + '..." aria-label="Filter ' + esc(col.label) + '" />' +
              '</th>'
            );
          })
          .join('') +
        '</tr>'
      : '';

    const colSpanTotal = visibleCols.length + (opts.leadingActionHeader ? 1 : 0);

    const bodyRowsHtml =
      meta.pageRows.length === 0
        ? '<tr><td colspan="' + colSpanTotal + '" style="text-align:center;padding:28px;color:var(--text-muted);">No matching records for current column or advanced filters.</td></tr>'
        : meta.pageRows
            .map((row) => {
              const hl = R.evaluateRowHighlights(row, cfg);
              const rowHlClass = hl.rowColor ? ' hl-row-' + hl.rowColor : '';
              const rowAttr = opts.getRowAttrs ? opts.getRowAttrs(row) : '';
              const rowTitle = hl.rowRuleTitle ? ' title="' + esc('Highlight: ' + hl.rowRuleTitle) + '"' : '';
              const leadingCell = opts.renderLeadingCell ? opts.renderLeadingCell(row) : '';
              const cellsHtml = visibleCols
                .map((col) => {
                  const val = row[col.key] != null ? String(row[col.key]) : '';
                  const cellHl = hl.cellColors[col.key] ? ' hl-cell-' + hl.cellColors[col.key] : '';
                  const cellTitle = hl.cellTitles[col.key] ? ' title="' + esc('Highlight: ' + hl.cellTitles[col.key]) + '"' : '';
                  const clsList = ['tabular-nums'];
                  if (col.mono) clsList.push('font-mono');
                  if (cellHl) clsList.push(cellHl.trim());
                  let extraStyle = 'text-align:' + (col.align || 'left') + ';';
                  if (col.bold) extraStyle += 'font-weight:600;';
                  if (col.key === 'Doc#' || col.key === 'Doc Code' || col.key === 'Ref #' || col.key === 'Code#' || col.key === 'Emp Code#' || col.key === 'Enq#' || col.key === 'Member ID' || col.key === 'Voucher #' || col.key === 'Return #' || col.key === 'Entry #') {
                    extraStyle += 'font-weight:600;color:var(--accent);';
                  }
                  if (col.key === 'Balance' && R.parseNumeric(val) > 0) {
                    extraStyle += 'color:var(--amber);font-weight:600;';
                  }
                  if (col.key === 'Attendance %') {
                    const pctNum = parseFloat(val);
                    if (!Number.isNaN(pctNum) && pctNum < 75) extraStyle += 'color:var(--danger);font-weight:700;';
                    else if (!Number.isNaN(pctNum) && pctNum < 90) extraStyle += 'color:var(--amber);font-weight:700;';
                    else extraStyle += 'color:var(--accent);font-weight:700;';
                  }
                  let innerHtml = esc(val);
                  if (col.isAvatarName && (row._rawCustomer || row._rawEmployee)) {
                    const photoUrl = row._rawCustomer
                      ? (row._rawCustomer.photo || '')
                      : (row._rawEmployee && row._rawEmployee.avatar ? row._rawEmployee.avatar : '');
                    const avatarHtml = photoUrl
                      ? '<img src="' + esc(photoUrl) + '" alt="' + esc(val) + '" referrerpolicy="no-referrer" style="width:22px;height:22px;border-radius:9999px;object-fit:cover;object-position:top;border:1px solid var(--border);flex-shrink:0;" />'
                      : '<span style="width:22px;height:22px;border-radius:9999px;background:var(--bg-subtle);border:1px solid var(--border);display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:var(--text-muted);flex-shrink:0;">' + esc(String(val || '?').charAt(0)) + '</span>';
                    innerHtml = '<span style="display:inline-flex;align-items:center;gap:7px;">' + avatarHtml + '<span>' + esc(val) + '</span></span>';
                  } else if (col.isStatus) {
                    const u = String(val).toUpperCase();
                    let stCls = 'inactive';
                    if (u === 'ACTIVE' || u === 'PRESENT' || u === 'GRANTED' || u === 'CONVERTED' || u === 'DELIVERED') stCls = 'active';
                    else if (u === 'LATE' || u === 'HALF DAY' || u === 'ON LEAVE' || u === 'FOLLOW-UP' || u === 'TRIAL BOOKED') stCls = 'warn';
                    else if (u === 'LEAVE' || u === 'NEW') stCls = 'leave';
                    else if (u === 'ABSENT' || u === 'BLOCKED') stCls = 'blocked';
                    innerHtml = '<span class="status-badge ' + stCls + '">' + esc(val) + '</span>';
                  }
                  return '<td class="' + clsList.join(' ') + '" style="' + extraStyle + '"' + cellTitle + '>' + innerHtml + '</td>';
                })
                .join('');
              return '<tr class="' + (opts.rowClass || '') + rowHlClass + '"' + rowAttr + rowTitle + '>' + leadingCell + cellsHtml + '</tr>';
            })
            .join('');

    // Totals Footer
    const hasSumCols = visibleCols.some((c) => c.sum);
    let tfootHtml = '';
    if (hasSumCols && processedRows.length > 0) {
      tfootHtml =
        '<tfoot><tr style="font-weight:700;">' +
        (opts.leadingActionHeader ? '<td></td>' : '') +
        visibleCols
          .map((col, idx) => {
            if (idx === 0 && !col.sum) {
              return '<td style="text-align:left;">Total (' + processedRows.length + ' rows)</td>';
            }
            if (!col.sum) return '<td></td>';
            const total = processedRows.reduce((acc, r) => acc + (R.parseNumeric(r[col.key]) || 0), 0);
            const dec = col.decimals != null ? col.decimals : 2;
            const formatted = total.toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec });
            return '<td class="font-mono tabular-nums" style="text-align:right;color:var(--accent);">' + formatted + '</td>';
          })
          .join('') +
        '</tr></tfoot>';
    }

    const tableHtml =
      '<table class="data-table' + compactCls + '" style="font-size:11.5px;">' +
      '  <thead>' +
      '    <tr>' + leadingActionTh + colHeadersHtml + '</tr>' +
      inlineFilterRowHtml +
      '  </thead>' +
      '  <tbody>' + bodyRowsHtml + '</tbody>' +
      tfootHtml +
      '</table>';

    return {
      cfg: cfg,
      meta: meta,
      processedRows: processedRows,
      visibleCols: visibleCols,
      activePrivObj: activePrivObj,
      toolbarHtml: toolbarHtml,
      rulesStripHtml: rulesStripHtml,
      tableHtml: tableHtml,
    };
  }

  function bindInteractiveReportEvents(container, opts) {
    if (!container) return;
    const scopeKey = opts.scopeKey;
    const baseKey = opts.baseKey || scopeKey;
    const dataset = opts.dataset;
    const cfg = getReportConfig(scopeKey, dataset.columns, opts.pageSize || 10);
    const onRefresh = opts.onRefresh;

    const switcher = container.querySelector('[data-rpt-switcher="' + scopeKey + '"]');
    if (switcher instanceof HTMLSelectElement) {
      switcher.onchange = function () {
        if (switcher.value === '__PRIMARY__') {
          state.reportActivePrivateId[scopeKey] = null;
          state.reportConfigs[scopeKey] = R.createDefaultConfig(dataset.columns, cfg.pageSize || 10);
          onRefresh(true);
          return;
        }
        const found = getAllUserPrivateReports().find((p) => p.id === switcher.value);
        if (found) openPrivateReport(found);
      };
    }

    const rSearch = container.querySelector('[data-rpt-search="' + scopeKey + '"]');
    if (rSearch instanceof HTMLInputElement) {
      rSearch.oninput = function () {
        const pos = rSearch.selectionStart;
        state.reportSearch[scopeKey] = rSearch.value;
        onRefresh(true);
        const nextEl = container.querySelector('[data-rpt-search="' + scopeKey + '"]');
        if (nextEl instanceof HTMLInputElement) {
          nextEl.focus();
          if (typeof pos === 'number') nextEl.setSelectionRange(pos, pos);
        }
      };
    }

    const inlineToggle = container.querySelector('[data-rpt-toggle-inline="' + scopeKey + '"]');
    if (inlineToggle) {
      inlineToggle.onclick = function () {
        cfg.showInlineColumnFilters = !cfg.showInlineColumnFilters;
        onRefresh(false);
      };
    }

    const advBtn = container.querySelector('[data-rpt-open-adv="' + scopeKey + '"]');
    if (advBtn) advBtn.onclick = () => openReportFilterModal(scopeKey, dataset, () => onRefresh(true));

    const hlBtn = container.querySelector('[data-rpt-open-hl="' + scopeKey + '"]');
    if (hlBtn) hlBtn.onclick = () => openReportHighlightModal(scopeKey, dataset, () => onRefresh(false));

    const savePrivBtn = container.querySelector('[data-rpt-save-private="' + scopeKey + '"]');
    if (savePrivBtn) savePrivBtn.onclick = () => openSavePrivateReportModal(scopeKey, baseKey, dataset, () => onRefresh(false));

    const createCustomBtn = container.querySelector('[data-rpt-create-custom="' + scopeKey + '"]');
    if (createCustomBtn) createCustomBtn.onclick = () => openCreateCustomReportModal(baseKey);

    const myRepBtn = container.querySelector('[data-rpt-my-reports="' + scopeKey + '"]');
    if (myRepBtn) myRepBtn.onclick = () => openMyPrivateReportsModal(baseKey);

    const actionsBtn = container.querySelector('[data-rpt-actions="' + scopeKey + '"]');
    if (actionsBtn) {
      actionsBtn.onclick = function (e) {
        e.stopPropagation();
        openReportActionsMenu(actionsBtn, scopeKey, baseKey, dataset, opts.searchValue, onRefresh);
      };
    }

    // Per-column header popovers
    container.querySelectorAll('[data-rpt-col-menu]').forEach((btn) => {
      btn.onclick = function (e) {
        e.stopPropagation();
        const colKey = btn.getAttribute('data-rpt-col-menu');
        openColumnFilterPopover(btn, scopeKey, dataset, colKey, () => onRefresh(true));
      };
    });

    // Inline column filter inputs with focus restoration
    container.querySelectorAll('[data-rpt-col-input]').forEach((inp) => {
      if (!(inp instanceof HTMLInputElement)) return;
      inp.oninput = function () {
        const colKey = inp.getAttribute('data-rpt-col-input');
        const pos = inp.selectionStart;
        cfg.columnFilters = cfg.columnFilters || {};
        const prev = cfg.columnFilters[colKey] || { enabled: true, op: 'contains', val: '', val2: '', values: null };
        prev.val = inp.value;
        prev.enabled = true;
        if (!prev.op) prev.op = 'contains';
        cfg.columnFilters[colKey] = prev;
        onRefresh(true);
        const nextInp = container.querySelector('[data-rpt-col-input="' + CSS.escape(colKey) + '"]');
        if (nextInp instanceof HTMLInputElement) {
          nextInp.focus();
          if (typeof pos === 'number') nextInp.setSelectionRange(pos, pos);
        }
      };
    });

    // Active rule strip handlers
    container.querySelectorAll('[data-rpt-toggle-colfilter]').forEach((chk) => {
      chk.onchange = function () {
        const k = chk.getAttribute('data-rpt-toggle-colfilter');
        if (cfg.columnFilters && cfg.columnFilters[k] && chk instanceof HTMLInputElement) {
          cfg.columnFilters[k].enabled = chk.checked;
          onRefresh(true);
        }
      };
    });
    container.querySelectorAll('[data-rpt-edit-colfilter]').forEach((btn) => {
      btn.onclick = function (e) {
        e.stopPropagation();
        const k = btn.getAttribute('data-rpt-edit-colfilter');
        const thBtn = container.querySelector('[data-rpt-col-menu="' + CSS.escape(k) + '"]');
        openColumnFilterPopover(thBtn || btn, scopeKey, dataset, k, () => onRefresh(true));
      };
    });
    container.querySelectorAll('[data-rpt-remove-colfilter]').forEach((btn) => {
      btn.onclick = function () {
        const k = btn.getAttribute('data-rpt-remove-colfilter');
        if (cfg.columnFilters) delete cfg.columnFilters[k];
        onRefresh(true);
      };
    });

    container.querySelectorAll('[data-rpt-toggle-adv]').forEach((chk) => {
      chk.onchange = function () {
        const id = chk.getAttribute('data-rpt-toggle-adv');
        const rule = (cfg.advancedFilters || []).find((r) => r.id === id);
        if (rule && chk instanceof HTMLInputElement) {
          rule.enabled = chk.checked;
          onRefresh(true);
        }
      };
    });
    container.querySelectorAll('[data-rpt-remove-adv]').forEach((btn) => {
      btn.onclick = function () {
        const id = btn.getAttribute('data-rpt-remove-adv');
        cfg.advancedFilters = (cfg.advancedFilters || []).filter((r) => r.id !== id);
        onRefresh(true);
      };
    });

    container.querySelectorAll('[data-rpt-remove-sort]').forEach((btn) => {
      btn.onclick = function () {
        const col = btn.getAttribute('data-rpt-remove-sort');
        cfg.sorts = (cfg.sorts || []).filter((s) => s.column !== col);
        onRefresh(true);
      };
    });

    container.querySelectorAll('[data-rpt-toggle-hl]').forEach((chk) => {
      chk.onchange = function () {
        const id = chk.getAttribute('data-rpt-toggle-hl');
        const h = (cfg.highlights || []).find((x) => x.id === id);
        if (h && chk instanceof HTMLInputElement) {
          h.enabled = chk.checked;
          onRefresh(false);
        }
      };
    });
    container.querySelectorAll('[data-rpt-remove-hl]').forEach((btn) => {
      btn.onclick = function () {
        const id = btn.getAttribute('data-rpt-remove-hl');
        cfg.highlights = (cfg.highlights || []).filter((h) => h.id !== id);
        onRefresh(false);
      };
    });

    container.querySelectorAll('[data-rpt-open-modal]').forEach((btn) => {
      btn.onclick = function () {
        const m = btn.getAttribute('data-rpt-open-modal');
        if (m === 'filter') openReportFilterModal(scopeKey, dataset, () => onRefresh(true));
        if (m === 'sort') openReportSortModal(scopeKey, dataset, () => onRefresh(true));
        if (m === 'highlight') openReportHighlightModal(scopeKey, dataset, () => onRefresh(false));
      };
    });

    const clearAllBtn = container.querySelector('[data-rpt-clear-all]');
    if (clearAllBtn) {
      clearAllBtn.onclick = function () {
        cfg.columnFilters = {};
        cfg.advancedFilters = [];
        cfg.sorts = [];
        cfg.highlights = [];
        onRefresh(true);
      };
    }
  }

  function positionFloatingBox(boxEl, anchorEl, widthPx) {
    if (!anchorEl || !boxEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const w = boxEl.offsetWidth || widthPx || 300;
    const h = boxEl.offsetHeight || 400;
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - w - 12));
    const top = Math.max(12, Math.min(rect.bottom + 6, window.innerHeight - h - 12));
    boxEl.style.left = left + 'px';
    boxEl.style.top = top + 'px';
  }

  function openColumnFilterPopover(anchorEl, scopeKey, dataset, colKey, onDone) {
    if (!els.reportPopoverLayer) return;
    const cfg = getReportConfig(scopeKey, dataset.columns);
    const colDef = dataset.columns.find((c) => c.key === colKey) || { key: colKey, label: colKey };
    const existingFilter = (cfg.columnFilters && cfg.columnFilters[colKey]) || { enabled: true, op: 'contains', val: '', val2: '', values: null };
    const existingSort = (cfg.sorts || []).find((s) => s.column === colKey);
    const distinct = R.getDistinctValues(dataset.rows, colKey);
    const selectedSet = new Set(Array.isArray(existingFilter.values) ? existingFilter.values : []);

    els.reportPopoverLayer.innerHTML =
      '<div id="rpt-col-popover" class="rpt-popover">' +
      '  <div class="rpt-pop-head">' +
      '    <span>' + esc(colDef.label) + '</span>' +
      '    <button type="button" id="pop-close-x" style="border:0;background:transparent;color:#fff;cursor:pointer;">✕</button>' +
      '  </div>' +
      '  <div class="rpt-pop-body">' +
      '    <div class="rpt-pop-sort-row">' +
      '      <button type="button" class="rpt-pop-sort-btn' + (existingSort && existingSort.dir === 'asc' ? ' active' : '') + '" id="pop-sort-asc">↑ Sort Asc</button>' +
      '      <button type="button" class="rpt-pop-sort-btn' + (existingSort && existingSort.dir === 'desc' ? ' active' : '') + '" id="pop-sort-desc">↓ Sort Desc</button>' +
      '      <button type="button" class="rpt-pop-sort-btn" id="pop-hide-col" title="Hide column">Hide</button>' +
      '    </div>' +
      '    <div>' +
      '      <label class="field-label" style="margin-bottom:3px;">Filter Condition</label>' +
      '      <select id="pop-op" class="form-input" style="height:30px;font-size:11px;">' +
      R.OPERATORS.map((o) => '<option value="' + esc(o.id) + '"' + ((existingFilter.op || 'contains') === o.id ? ' selected' : '') + '>' + esc(o.label) + '</option>').join('') +
      '      </select>' +
      '    </div>' +
      '    <div id="pop-val-wrap" style="display:flex;gap:6px;width:100%;">' +
      '      <input type="text" id="pop-val" class="form-input" style="height:30px;font-size:11px;flex:1;min-width:0;" value="' + esc(existingFilter.val || '') + '" placeholder="Value..." />' +
      '      <input type="text" id="pop-val2" class="form-input' + (existingFilter.op === 'between' ? '' : ' hidden') + '" style="height:30px;font-size:11px;flex:1;min-width:0;" value="' + esc(existingFilter.val2 || '') + '" placeholder="And..." />' +
      '    </div>' +
      '    <div>' +
      '      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">' +
      '        <span style="font-size:11px;font-weight:600;color:var(--text-secondary);">Values (' + distinct.length + ')</span>' +
      '        <div style="display:flex;gap:8px;font-size:11px;">' +
      '          <button type="button" id="pop-vals-all" class="btn-link">All</button>' +
      '          <button type="button" id="pop-vals-none" class="btn-link" style="color:var(--text-muted);">None</button>' +
      '        </div>' +
      '      </div>' +
      '      <input type="search" id="pop-vals-search" class="form-input" style="height:28px;font-size:11px;margin-bottom:5px;" placeholder="Find value..." />' +
      '      <div id="pop-vals-list" class="rpt-pop-values-list">' +
      distinct
        .map((d) => {
          const isChk = selectedSet.size === 0 ? false : selectedSet.has(d.value);
          return (
            '<label class="rpt-pop-val-item" data-pop-val-row="' + esc(d.value.toLowerCase()) + '">' +
            '  <span style="display:flex;align-items:center;gap:6px;min-width:0;"><input type="checkbox" class="rpt-chip-chk" data-pop-val-chk="' + esc(d.value) + '"' + (isChk ? ' checked' : '') + ' /><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(d.value || '(Empty)') + '</span></span>' +
            '  <span class="font-mono" style="color:var(--text-muted);font-size:10px;">' + d.count + '</span>' +
            '</label>'
          );
        })
        .join('') +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="rpt-pop-footer">' +
      '    <button type="button" id="pop-clear" class="btn-link" style="color:var(--danger);">Clear Filter</button>' +
      '    <div style="display:flex;gap:6px;">' +
      '      <button type="button" id="pop-cancel" class="btn-outline" style="height:28px;padding:0 10px;font-size:11px;">Cancel</button>' +
      '      <button type="button" id="pop-apply" class="btn-primary" style="width:auto;height:28px;padding:0 12px;font-size:11px;">Apply</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.reportPopoverLayer.classList.remove('hidden');
    const popBox = document.getElementById('rpt-col-popover');
    positionFloatingBox(popBox, anchorEl, 290);

    els.reportPopoverLayer.onclick = function (e) {
      if (e.target === els.reportPopoverLayer) closeReportPopovers();
    };
    const closeX = document.getElementById('pop-close-x');
    if (closeX) closeX.onclick = closeReportPopovers;
    const cancelBtn = document.getElementById('pop-cancel');
    if (cancelBtn) cancelBtn.onclick = closeReportPopovers;

    const opSel = document.getElementById('pop-op');
    const val1 = document.getElementById('pop-val');
    const val2 = document.getElementById('pop-val2');
    const syncOpUi = function () {
      if (!(opSel instanceof HTMLSelectElement)) return;
      const opMeta = R.OPERATORS.find((o) => o.id === opSel.value);
      if (val1) val1.classList.toggle('hidden', Boolean(opMeta && !opMeta.needsVal));
      if (val2) val2.classList.toggle('hidden', !(opMeta && opMeta.needsVal2));
    };
    if (opSel) opSel.onchange = syncOpUi;
    syncOpUi();

    const vSearch = document.getElementById('pop-vals-search');
    if (vSearch instanceof HTMLInputElement) {
      vSearch.oninput = function () {
        const fq = vSearch.value.trim().toLowerCase();
        els.reportPopoverLayer.querySelectorAll('[data-pop-val-row]').forEach((row) => {
          row.style.display = !fq || row.getAttribute('data-pop-val-row').includes(fq) ? 'flex' : 'none';
        });
      };
    }

    const allBtn = document.getElementById('pop-vals-all');
    if (allBtn) {
      allBtn.onclick = function () {
        els.reportPopoverLayer.querySelectorAll('[data-pop-val-chk]').forEach((c) => {
          if (c instanceof HTMLInputElement) c.checked = true;
        });
      };
    }
    const noneBtn = document.getElementById('pop-vals-none');
    if (noneBtn) {
      noneBtn.onclick = function () {
        els.reportPopoverLayer.querySelectorAll('[data-pop-val-chk]').forEach((c) => {
          if (c instanceof HTMLInputElement) c.checked = false;
        });
      };
    }

    const sortAsc = document.getElementById('pop-sort-asc');
    if (sortAsc) {
      sortAsc.onclick = function () {
        cfg.sorts = [{ column: colKey, dir: 'asc' }];
        closeReportPopovers();
        onDone();
      };
    }
    const sortDesc = document.getElementById('pop-sort-desc');
    if (sortDesc) {
      sortDesc.onclick = function () {
        cfg.sorts = [{ column: colKey, dir: 'desc' }];
        closeReportPopovers();
        onDone();
      };
    }
    const hideBtn = document.getElementById('pop-hide-col');
    if (hideBtn) {
      hideBtn.onclick = function () {
        if ((cfg.visibleColumns || []).length <= 1) {
          showToast('At least one column must remain visible.');
          return;
        }
        cfg.visibleColumns = cfg.visibleColumns.filter((k) => k !== colKey);
        closeReportPopovers();
        onDone();
      };
    }

    const clearBtn = document.getElementById('pop-clear');
    if (clearBtn) {
      clearBtn.onclick = function () {
        if (cfg.columnFilters) delete cfg.columnFilters[colKey];
        cfg.sorts = (cfg.sorts || []).filter((s) => s.column !== colKey);
        closeReportPopovers();
        onDone();
      };
    }

    const applyBtn = document.getElementById('pop-apply');
    if (applyBtn) {
      applyBtn.onclick = function () {
        const picked = [];
        els.reportPopoverLayer.querySelectorAll('[data-pop-val-chk]').forEach((c) => {
          if (c instanceof HTMLInputElement && c.checked) picked.push(c.getAttribute('data-pop-val-chk'));
        });
        const opVal = opSel instanceof HTMLSelectElement ? opSel.value : 'contains';
        const v1 = val1 instanceof HTMLInputElement ? val1.value : '';
        const v2 = val2 instanceof HTMLInputElement ? val2.value : '';
        cfg.columnFilters = cfg.columnFilters || {};
        if (picked.length === 0 && !v1.trim() && !v2.trim() && opVal !== 'is_empty' && opVal !== 'is_not_empty') {
          delete cfg.columnFilters[colKey];
        } else {
          cfg.columnFilters[colKey] = {
            enabled: true,
            op: opVal,
            val: v1,
            val2: v2,
            values: picked.length > 0 && picked.length < distinct.length ? picked : null,
          };
        }
        closeReportPopovers();
        onDone();
      };
    }
  }

  function openReportActionsMenu(anchorEl, scopeKey, baseKey, dataset, searchVal, onRefresh) {
    if (!els.reportPopoverLayer) return;
    const cfg = getReportConfig(scopeKey, dataset.columns);

    els.reportPopoverLayer.innerHTML =
      '<div id="rpt-actions-pop" class="rpt-actions-menu">' +
      '  <button type="button" class="dropdown-item" data-act-cmd="columns"><span>☷ Columns (Show / Reorder)</span></button>' +
      '  <button type="button" class="dropdown-item" data-act-cmd="filter"><span>⧩ Advanced Filter Builder</span></button>' +
      '  <button type="button" class="dropdown-item" data-act-cmd="sort"><span>⇅ Multi-Column Sort</span></button>' +
      '  <button type="button" class="dropdown-item" data-act-cmd="highlight"><span>◈ Conditional Highlight</span></button>' +
      '  <button type="button" class="dropdown-item" data-act-cmd="inline"><span>' + (cfg.showInlineColumnFilters ? '✓ ' : '') + 'Inline Column Filters</span></button>' +
      '  <div class="rpt-actions-sep"></div>' +
      '  <button type="button" class="dropdown-item" data-act-cmd="save"><span>🔒 Save Private Report</span></button>' +
      '  <button type="button" class="dropdown-item" data-act-cmd="create"><span>+ Create Own Report</span></button>' +
      '  <button type="button" class="dropdown-item" data-act-cmd="library"><span>📂 My Private Reports</span></button>' +
      '  <div class="rpt-actions-sep"></div>' +
      '  <button type="button" class="dropdown-item" data-act-cmd="csv"><span>⬇ Download CSV</span></button>' +
      '  <button type="button" class="dropdown-item" data-act-cmd="print"><span>⎙ Print Report</span></button>' +
      '  <button type="button" class="dropdown-item danger" data-act-cmd="reset"><span>↺ Reset to Primary</span></button>' +
      '</div>';

    els.reportPopoverLayer.classList.remove('hidden');
    const menuEl = document.getElementById('rpt-actions-pop');
    positionFloatingBox(menuEl, anchorEl, 240);

    els.reportPopoverLayer.onclick = function (e) {
      if (e.target === els.reportPopoverLayer) closeReportPopovers();
    };

    els.reportPopoverLayer.querySelectorAll('[data-act-cmd]').forEach((btn) => {
      btn.onclick = function () {
        const cmd = btn.getAttribute('data-act-cmd');
        closeReportPopovers();
        if (cmd === 'columns') openReportColumnsModal(scopeKey, dataset, () => onRefresh(false));
        if (cmd === 'filter') openReportFilterModal(scopeKey, dataset, () => onRefresh(true));
        if (cmd === 'sort') openReportSortModal(scopeKey, dataset, () => onRefresh(true));
        if (cmd === 'highlight') openReportHighlightModal(scopeKey, dataset, () => onRefresh(false));
        if (cmd === 'inline') { cfg.showInlineColumnFilters = !cfg.showInlineColumnFilters; onRefresh(false); }
        if (cmd === 'save') openSavePrivateReportModal(scopeKey, baseKey, dataset, () => onRefresh(false));
        if (cmd === 'create') openCreateCustomReportModal(baseKey);
        if (cmd === 'library') openMyPrivateReportsModal(baseKey);
        if (cmd === 'csv') {
          const vis = R.getVisibleColumnDefs(dataset.columns, cfg);
          const proc = R.applyReportConfig(dataset.rows, dataset.columns, cfg, searchVal);
          R.exportReportCsv(vis, proc, (dataset.key || 'report') + '.csv');
          showToast('Filtered report exported to CSV.');
        }
        if (cmd === 'print') {
          const vis = R.getVisibleColumnDefs(dataset.columns, cfg);
          const proc = R.applyReportConfig(dataset.rows, dataset.columns, cfg, searchVal);
          const priv = getAllUserPrivateReports().find((p) => p.id === state.reportActivePrivateId[scopeKey]);
          openReportPrintModal(priv ? priv.name : dataset.title, dataset.subtitle, vis, proc, cfg);
        }
        if (cmd === 'reset') {
          state.reportActivePrivateId[scopeKey] = null;
          state.reportConfigs[scopeKey] = R.createDefaultConfig(dataset.columns, cfg.pageSize || 10);
          onRefresh(true);
          showToast('Report reset to Primary default view.');
        }
      };
    });
  }

  function openReportColumnsModal(scopeKey, dataset, onDone) {
    if (!els.reportBuilderModal) return;
    const cfg = getReportConfig(scopeKey, dataset.columns);
    const visSet = new Set(cfg.visibleColumns || dataset.columns.map((c) => c.key));
    const orderedKeys = (cfg.visibleColumns || []).concat(
      dataset.columns.map((c) => c.key).filter((k) => !visSet.has(k))
    );
    const colMap = new Map(dataset.columns.map((c) => [c.key, c]));

    function renderColsBody() {
      els.reportBuilderModal.innerHTML =
        '<div class="modal-box" style="max-width:540px;">' +
        '  <div class="modal-head">' +
        '    <h2 style="font-size:15px;font-weight:600;">Select & Reorder Columns</h2>' +
        '    <button type="button" id="x-rcol-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;">✕</button>' +
        '  </div>' +
        '  <div class="modal-body">' +
        '    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
        '      <span style="font-size:12px;color:var(--text-muted);">Choose which columns appear and move them up or down.</span>' +
        '      <button type="button" id="rcol-show-all" class="btn-link">Show All</button>' +
        '    </div>' +
        '    <div class="rpt-col-list">' +
        orderedKeys
          .map((k, idx) => {
            const col = colMap.get(k);
            if (!col) return '';
            const checked = visSet.has(k);
            return (
              '<div class="rpt-col-item">' +
              '  <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600;">' +
              '    <input type="checkbox" class="rpt-chip-chk" data-rcol-chk="' + esc(k) + '"' + (checked ? ' checked' : '') + ' />' +
              '    <span>' + esc(col.label) + '</span>' +
              '  </label>' +
              '  <div style="display:flex;gap:4px;">' +
              '    <button type="button" class="page-btn" style="height:26px;min-width:26px;" data-rcol-up="' + idx + '"' + (idx === 0 ? ' disabled' : '') + '>↑</button>' +
              '    <button type="button" class="page-btn" style="height:26px;min-width:26px;" data-rcol-down="' + idx + '"' + (idx === orderedKeys.length - 1 ? ' disabled' : '') + '>↓</button>' +
              '  </div>' +
              '</div>'
            );
          })
          .join('') +
        '    </div>' +
        '  </div>' +
        '  <div class="modal-footer">' +
        '    <button type="button" id="rcol-cancel" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
        '    <button type="button" id="rcol-apply" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">Apply Columns</button>' +
        '  </div>' +
        '</div>';

      const close = () => { els.reportBuilderModal.classList.add('hidden'); };
      document.getElementById('x-rcol-modal').onclick = close;
      document.getElementById('rcol-cancel').onclick = close;
      els.reportBuilderModal.onclick = (e) => { if (e.target === els.reportBuilderModal) close(); };

      document.getElementById('rcol-show-all').onclick = () => {
        dataset.columns.forEach((c) => visSet.add(c.key));
        renderColsBody();
      };
      els.reportBuilderModal.querySelectorAll('[data-rcol-chk]').forEach((cb) => {
        cb.onchange = () => {
          const k = cb.getAttribute('data-rcol-chk');
          if (cb instanceof HTMLInputElement && cb.checked) visSet.add(k);
          else visSet.delete(k);
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rcol-up]').forEach((b) => {
        b.onclick = () => {
          const i = Number(b.getAttribute('data-rcol-up'));
          if (i > 0) {
            const tmp = orderedKeys[i - 1];
            orderedKeys[i - 1] = orderedKeys[i];
            orderedKeys[i] = tmp;
            renderColsBody();
          }
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rcol-down]').forEach((b) => {
        b.onclick = () => {
          const i = Number(b.getAttribute('data-rcol-down'));
          if (i < orderedKeys.length - 1) {
            const tmp = orderedKeys[i + 1];
            orderedKeys[i + 1] = orderedKeys[i];
            orderedKeys[i] = tmp;
            renderColsBody();
          }
        };
      });
      document.getElementById('rcol-apply').onclick = () => {
        const nextVis = orderedKeys.filter((k) => visSet.has(k));
        if (nextVis.length === 0) {
          showToast('Select at least one column.');
          return;
        }
        cfg.visibleColumns = nextVis;
        close();
        onDone();
      };
    }

    els.reportBuilderModal.classList.remove('hidden');
    renderColsBody();
  }

  function openReportFilterModal(scopeKey, dataset, onDone) {
    if (!els.reportBuilderModal) return;
    const cfg = getReportConfig(scopeKey, dataset.columns);
    let draftMode = cfg.advancedFilterMode || 'AND';
    let draftRules = JSON.parse(JSON.stringify(cfg.advancedFilters || []));
    if (draftRules.length === 0) {
      draftRules.push({
        id: 'af-' + Date.now(),
        enabled: true,
        column: dataset.columns[0].key,
        op: 'contains',
        val: '',
        val2: '',
      });
    }

    function renderFilterBody() {
      const previewCfg = Object.assign({}, cfg, { advancedFilterMode: draftMode, advancedFilters: draftRules });
      const matchCount = R.applyReportConfig(dataset.rows, dataset.columns, previewCfg, '').length;

      els.reportBuilderModal.innerHTML =
        '<div class="modal-box wide" style="max-width:780px;height:auto;max-height:85vh;">' +
        '  <div class="modal-head">' +
        '    <h2 style="font-size:15px;font-weight:600;">Advanced Filter Builder</h2>' +
        '    <button type="button" id="x-rflt-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;">✕</button>' +
        '  </div>' +
        '  <div class="modal-body">' +
        '    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
        '      <div style="display:flex;align-items:center;gap:10px;font-size:12px;">' +
        '        <span style="font-weight:600;">Match Condition:</span>' +
        '        <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;"><input type="radio" name="af-mode" value="AND"' + (draftMode === 'AND' ? ' checked' : '') + ' style="accent-color:#0d9488;" /><span>ALL rules (AND)</span></label>' +
        '        <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;"><input type="radio" name="af-mode" value="OR"' + (draftMode === 'OR' ? ' checked' : '') + ' style="accent-color:#0d9488;" /><span>ANY rule (OR)</span></label>' +
        '      </div>' +
        '      <div class="font-mono tabular-nums" style="font-size:12px;color:var(--accent);font-weight:600;">' + matchCount + ' of ' + dataset.rows.length + ' rows match</div>' +
        '    </div>' +
        '    <div class="rpt-builder-list">' +
        draftRules
          .map((r, idx) => {
            const opMeta = R.OPERATORS.find((o) => o.id === r.op) || R.OPERATORS[0];
            return (
              '<div class="rpt-rule-row">' +
              '  <select class="form-input" style="height:34px;font-size:12px;" data-af-col="' + idx + '">' +
              dataset.columns.map((c) => '<option value="' + esc(c.key) + '"' + (r.column === c.key ? ' selected' : '') + '>' + esc(c.label) + '</option>').join('') +
              '  </select>' +
              '  <select class="form-input" style="height:34px;font-size:12px;" data-af-op="' + idx + '">' +
              R.OPERATORS.map((o) => '<option value="' + esc(o.id) + '"' + (r.op === o.id ? ' selected' : '') + '>' + esc(o.label) + '</option>').join('') +
              '  </select>' +
              '  <div style="display:flex;gap:6px;">' +
              (opMeta.needsVal
                ? '<input type="text" class="form-input" style="height:34px;font-size:12px;" data-af-val="' + idx + '" value="' + esc(r.val || '') + '" placeholder="Value..." />'
                : '<span style="font-size:11px;color:var(--text-muted);padding:8px 0;">No value needed</span>') +
              (opMeta.needsVal2
                ? '<input type="text" class="form-input" style="height:34px;font-size:12px;" data-af-val2="' + idx + '" value="' + esc(r.val2 || '') + '" placeholder="To..." />'
                : '') +
              '  </div>' +
              '  <button type="button" class="cust-act-btn" style="height:34px;color:var(--danger);" data-af-del="' + idx + '">✕</button>' +
              '</div>'
            );
          })
          .join('') +
        '    </div>' +
        '    <div style="margin-top:12px;display:flex;gap:8px;">' +
        '      <button type="button" id="af-add-btn" class="cust-act-btn slate">+ Add Filter Rule</button>' +
        '      <button type="button" id="af-clear-btn" class="cust-act-btn">Clear Rules</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="modal-footer">' +
        '    <button type="button" id="af-cancel" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
        '    <button type="button" id="af-apply" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">Apply Filters</button>' +
        '  </div>' +
        '</div>';

      const close = () => { els.reportBuilderModal.classList.add('hidden'); };
      document.getElementById('x-rflt-modal').onclick = close;
      document.getElementById('af-cancel').onclick = close;
      els.reportBuilderModal.onclick = (e) => { if (e.target === els.reportBuilderModal) close(); };

      els.reportBuilderModal.querySelectorAll('input[name="af-mode"]').forEach((r) => {
        r.onchange = () => { draftMode = r.value; renderFilterBody(); };
      });
      els.reportBuilderModal.querySelectorAll('[data-af-col]').forEach((s) => {
        s.onchange = () => {
          const i = Number(s.getAttribute('data-af-col'));
          if (s instanceof HTMLSelectElement && draftRules[i]) draftRules[i].column = s.value;
          renderFilterBody();
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-af-op]').forEach((s) => {
        s.onchange = () => {
          const i = Number(s.getAttribute('data-af-op'));
          if (s instanceof HTMLSelectElement && draftRules[i]) draftRules[i].op = s.value;
          renderFilterBody();
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-af-val]').forEach((inp) => {
        inp.oninput = () => {
          const i = Number(inp.getAttribute('data-af-val'));
          if (inp instanceof HTMLInputElement && draftRules[i]) draftRules[i].val = inp.value;
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-af-val2]').forEach((inp) => {
        inp.oninput = () => {
          const i = Number(inp.getAttribute('data-af-val2'));
          if (inp instanceof HTMLInputElement && draftRules[i]) draftRules[i].val2 = inp.value;
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-af-del]').forEach((b) => {
        b.onclick = () => {
          const i = Number(b.getAttribute('data-af-del'));
          draftRules.splice(i, 1);
          renderFilterBody();
        };
      });
      document.getElementById('af-add-btn').onclick = () => {
        draftRules.push({
          id: 'af-' + Date.now() + '-' + draftRules.length,
          enabled: true,
          column: dataset.columns[0].key,
          op: 'contains',
          val: '',
          val2: '',
        });
        renderFilterBody();
      };
      document.getElementById('af-clear-btn').onclick = () => {
        draftRules = [];
        renderFilterBody();
      };
      document.getElementById('af-apply').onclick = () => {
        cfg.advancedFilterMode = draftMode;
        cfg.advancedFilters = draftRules.filter((r) => {
          const opMeta = R.OPERATORS.find((o) => o.id === r.op);
          return (opMeta && !opMeta.needsVal) || String(r.val || '').trim() !== '' || String(r.val2 || '').trim() !== '';
        });
        close();
        onDone();
      };
    }

    els.reportBuilderModal.classList.remove('hidden');
    renderFilterBody();
  }

  function openReportSortModal(scopeKey, dataset, onDone) {
    if (!els.reportBuilderModal) return;
    const cfg = getReportConfig(scopeKey, dataset.columns);
    let draftSorts = JSON.parse(JSON.stringify(cfg.sorts || []));
    if (draftSorts.length === 0) draftSorts.push({ column: dataset.columns[0].key, dir: 'asc' });

    function renderSortBody() {
      els.reportBuilderModal.innerHTML =
        '<div class="modal-box" style="max-width:520px;">' +
        '  <div class="modal-head">' +
        '    <h2 style="font-size:15px;font-weight:600;">Multi-Column Sort</h2>' +
        '    <button type="button" id="x-rsort-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;">✕</button>' +
        '  </div>' +
        '  <div class="modal-body">' +
        '    <div class="rpt-builder-list">' +
        draftSorts
          .map((s, idx) => (
            '<div style="display:grid;grid-template-columns:1fr 130px auto;gap:8px;align-items:center;">' +
            '  <select class="form-input" style="height:34px;font-size:12px;" data-rsort-col="' + idx + '">' +
            dataset.columns.map((c) => '<option value="' + esc(c.key) + '"' + (s.column === c.key ? ' selected' : '') + '>' + esc(c.label) + '</option>').join('') +
            '  </select>' +
            '  <select class="form-input" style="height:34px;font-size:12px;" data-rsort-dir="' + idx + '">' +
            '    <option value="asc"' + (s.dir === 'asc' ? ' selected' : '') + '>Ascending ↑</option>' +
            '    <option value="desc"' + (s.dir === 'desc' ? ' selected' : '') + '>Descending ↓</option>' +
            '  </select>' +
            '  <button type="button" class="cust-act-btn" style="height:34px;color:var(--danger);" data-rsort-del="' + idx + '">✕</button>' +
            '</div>'
          ))
          .join('') +
        '    </div>' +
        '    <div style="margin-top:12px;display:flex;gap:8px;">' +
        '      <button type="button" id="rsort-add" class="cust-act-btn slate">+ Add Sort Level</button>' +
        '      <button type="button" id="rsort-clear" class="cust-act-btn">Clear Sort</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="modal-footer">' +
        '    <button type="button" id="rsort-cancel" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
        '    <button type="button" id="rsort-apply" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">Apply Sort</button>' +
        '  </div>' +
        '</div>';

      const close = () => { els.reportBuilderModal.classList.add('hidden'); };
      document.getElementById('x-rsort-modal').onclick = close;
      document.getElementById('rsort-cancel').onclick = close;
      els.reportBuilderModal.onclick = (e) => { if (e.target === els.reportBuilderModal) close(); };

      els.reportBuilderModal.querySelectorAll('[data-rsort-col]').forEach((sel) => {
        sel.onchange = () => {
          const i = Number(sel.getAttribute('data-rsort-col'));
          if (sel instanceof HTMLSelectElement && draftSorts[i]) draftSorts[i].column = sel.value;
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rsort-dir]').forEach((sel) => {
        sel.onchange = () => {
          const i = Number(sel.getAttribute('data-rsort-dir'));
          if (sel instanceof HTMLSelectElement && draftSorts[i]) draftSorts[i].dir = sel.value;
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rsort-del]').forEach((b) => {
        b.onclick = () => { draftSorts.splice(Number(b.getAttribute('data-rsort-del')), 1); renderSortBody(); };
      });
      document.getElementById('rsort-add').onclick = () => {
        draftSorts.push({ column: dataset.columns[0].key, dir: 'asc' });
        renderSortBody();
      };
      document.getElementById('rsort-clear').onclick = () => { draftSorts = []; renderSortBody(); };
      document.getElementById('rsort-apply').onclick = () => {
        cfg.sorts = draftSorts.filter((s) => s && s.column);
        close();
        onDone();
      };
    }

    els.reportBuilderModal.classList.remove('hidden');
    renderSortBody();
  }

  function openReportHighlightModal(scopeKey, dataset, onDone) {
    if (!els.reportBuilderModal) return;
    const cfg = getReportConfig(scopeKey, dataset.columns);
    let draftHl = JSON.parse(JSON.stringify(cfg.highlights || []));
    if (draftHl.length === 0) {
      draftHl.push({
        id: 'hl-' + Date.now(),
        enabled: true,
        name: 'Highlight Rule 1',
        scope: 'row',
        color: 'amber',
        column: dataset.columns[0].key,
        op: 'contains',
        val: '',
        val2: '',
      });
    }

    function renderHlBody() {
      els.reportBuilderModal.innerHTML =
        '<div class="modal-box wide" style="max-width:960px;height:auto;max-height:86vh;">' +
        '  <div class="modal-head">' +
        '    <h2 style="font-size:15px;font-weight:600;">Conditional Highlighting Rules</h2>' +
        '    <button type="button" id="x-rhl-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;">✕</button>' +
        '  </div>' +
        '  <div class="modal-body">' +
        '    <p style="margin:0 0 10px;font-size:12px;color:var(--text-muted);">Highlight entire rows or individual cells when values meet your conditions.</p>' +
        '    <div class="rpt-builder-list">' +
        draftHl
          .map((h, idx) => {
            const opMeta = R.OPERATORS.find((o) => o.id === h.op) || R.OPERATORS[0];
            return (
              '<div class="rpt-hl-row">' +
              '  <input type="text" class="form-input" style="height:34px;font-size:12px;" data-rhl-name="' + idx + '" value="' + esc(h.name || '') + '" placeholder="Rule name..." />' +
              '  <select class="form-input" style="height:34px;font-size:12px;" data-rhl-scope="' + idx + '">' +
              '    <option value="row"' + (h.scope !== 'cell' ? ' selected' : '') + '>Row</option>' +
              '    <option value="cell"' + (h.scope === 'cell' ? ' selected' : '') + '>Cell</option>' +
              '  </select>' +
              '  <select class="form-input" style="height:34px;font-size:12px;" data-rhl-col="' + idx + '">' +
              dataset.columns.map((c) => '<option value="' + esc(c.key) + '"' + (h.column === c.key ? ' selected' : '') + '>' + esc(c.label) + '</option>').join('') +
              '  </select>' +
              '  <select class="form-input" style="height:34px;font-size:12px;" data-rhl-op="' + idx + '">' +
              R.OPERATORS.map((o) => '<option value="' + esc(o.id) + '"' + (h.op === o.id ? ' selected' : '') + '>' + esc(o.label) + '</option>').join('') +
              '  </select>' +
              '  <div style="display:flex;flex-direction:column;gap:5px;">' +
              '    <div style="display:flex;gap:4px;">' +
              (opMeta.needsVal ? '<input type="text" class="form-input" style="height:30px;font-size:11px;" data-rhl-val="' + idx + '" value="' + esc(h.val || '') + '" placeholder="Condition value..." />' : '') +
              (opMeta.needsVal2 ? '<input type="text" class="form-input" style="height:30px;font-size:11px;" data-rhl-val2="' + idx + '" value="' + esc(h.val2 || '') + '" placeholder="And..." />' : '') +
              '    </div>' +
              '    <div class="rpt-swatch-grid">' +
              R.HIGHLIGHT_COLORS.map((c) => '<button type="button" class="rpt-swatch-btn' + (h.color === c.id ? ' active' : '') + '" style="background:' + c.swatch + ';" data-rhl-color="' + idx + ':' + c.id + '" title="' + esc(c.label) + '"></button>').join('') +
              '    </div>' +
              '  </div>' +
              '  <button type="button" class="cust-act-btn" style="height:34px;color:var(--danger);" data-rhl-del="' + idx + '">✕</button>' +
              '</div>'
            );
          })
          .join('') +
        '    </div>' +
        '    <div style="margin-top:12px;display:flex;gap:8px;">' +
        '      <button type="button" id="rhl-add" class="cust-act-btn slate">+ Add Highlight Rule</button>' +
        '      <button type="button" id="rhl-clear" class="cust-act-btn">Clear Highlights</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="modal-footer">' +
        '    <button type="button" id="rhl-cancel" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
        '    <button type="button" id="rhl-apply" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">Apply Highlights</button>' +
        '  </div>' +
        '</div>';

      const close = () => { els.reportBuilderModal.classList.add('hidden'); };
      document.getElementById('x-rhl-modal').onclick = close;
      document.getElementById('rhl-cancel').onclick = close;
      els.reportBuilderModal.onclick = (e) => { if (e.target === els.reportBuilderModal) close(); };

      els.reportBuilderModal.querySelectorAll('[data-rhl-name]').forEach((inp) => {
        inp.oninput = () => {
          const i = Number(inp.getAttribute('data-rhl-name'));
          if (inp instanceof HTMLInputElement && draftHl[i]) draftHl[i].name = inp.value;
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rhl-scope]').forEach((s) => {
        s.onchange = () => {
          const i = Number(s.getAttribute('data-rhl-scope'));
          if (s instanceof HTMLSelectElement && draftHl[i]) draftHl[i].scope = s.value;
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rhl-col]').forEach((s) => {
        s.onchange = () => {
          const i = Number(s.getAttribute('data-rhl-col'));
          if (s instanceof HTMLSelectElement && draftHl[i]) draftHl[i].column = s.value;
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rhl-op]').forEach((s) => {
        s.onchange = () => {
          const i = Number(s.getAttribute('data-rhl-op'));
          if (s instanceof HTMLSelectElement && draftHl[i]) draftHl[i].op = s.value;
          renderHlBody();
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rhl-val]').forEach((inp) => {
        inp.oninput = () => {
          const i = Number(inp.getAttribute('data-rhl-val'));
          if (inp instanceof HTMLInputElement && draftHl[i]) draftHl[i].val = inp.value;
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rhl-val2]').forEach((inp) => {
        inp.oninput = () => {
          const i = Number(inp.getAttribute('data-rhl-val2'));
          if (inp instanceof HTMLInputElement && draftHl[i]) draftHl[i].val2 = inp.value;
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rhl-color]').forEach((b) => {
        b.onclick = () => {
          const parts = b.getAttribute('data-rhl-color').split(':');
          const i = Number(parts[0]);
          if (draftHl[i]) draftHl[i].color = parts[1];
          renderHlBody();
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-rhl-del]').forEach((b) => {
        b.onclick = () => { draftHl.splice(Number(b.getAttribute('data-rhl-del')), 1); renderHlBody(); };
      });
      document.getElementById('rhl-add').onclick = () => {
        draftHl.push({
          id: 'hl-' + Date.now() + '-' + draftHl.length,
          enabled: true,
          name: 'Highlight Rule ' + (draftHl.length + 1),
          scope: 'row',
          color: R.HIGHLIGHT_COLORS[draftHl.length % R.HIGHLIGHT_COLORS.length].id,
          column: dataset.columns[0].key,
          op: 'contains',
          val: '',
          val2: '',
        });
        renderHlBody();
      };
      document.getElementById('rhl-clear').onclick = () => { draftHl = []; renderHlBody(); };
      document.getElementById('rhl-apply').onclick = () => {
        cfg.highlights = draftHl.filter((h) => {
          const opMeta = R.OPERATORS.find((o) => o.id === h.op);
          return (opMeta && !opMeta.needsVal) || String(h.val || '').trim() !== '' || String(h.val2 || '').trim() !== '';
        });
        close();
        onDone();
      };
    }

    els.reportBuilderModal.classList.remove('hidden');
    renderHlBody();
  }

  function openSavePrivateReportModal(scopeKey, baseKey, dataset, onDone) {
    if (!els.reportBuilderModal) return;
    const cfg = getReportConfig(scopeKey, dataset.columns);
    const activeId = state.reportActivePrivateId[scopeKey];
    const activePriv = activeId ? getAllUserPrivateReports().find((p) => p.id === activeId) : null;

    els.reportBuilderModal.innerHTML =
      '<div class="modal-box" style="max-width:500px;">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:15px;font-weight:600;">' + (activePriv ? 'Update or Save Private Report' : 'Save Private Report') + '</h2>' +
      '    <button type="button" id="x-rpriv-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;">✕</button>' +
      '  </div>' +
      '  <div class="modal-body" style="display:flex;flex-direction:column;gap:12px;">' +
      '    <div style="font-size:12px;color:var(--text-muted);">Private reports are saved under <strong style="color:var(--text-primary);">' + esc(state.session.email) + '</strong> including your visible columns, per-column filters, advanced rules, sorts, and highlights.</div>' +
      '    <div><label class="field-label" for="rpriv-name">Private Report Name<span class="required-mark">*</span></label><input id="rpriv-name" type="text" class="form-input" style="height:38px;" value="' + esc(activePriv ? activePriv.name : (dataset.title + ' — Custom')) + '" placeholder="e.g., High Balance Members" /></div>' +
      '    <div><label class="field-label" for="rpriv-desc">Description</label><textarea id="rpriv-desc" class="form-textarea" style="min-height:58px;" placeholder="Optional note about what this private report tracks...">' + esc(activePriv ? activePriv.description || '' : '') + '</textarea></div>' +
      '  </div>' +
      '  <div class="modal-footer" style="justify-content:space-between;">' +
      '    <div>' +
      (activePriv ? '<button type="button" id="rpriv-delete" class="btn-outline" style="color:var(--danger);border-color:rgba(220,38,38,0.35);padding:0 12px;">Delete</button>' : '') +
      '    </div>' +
      '    <div style="display:flex;gap:8px;">' +
      '      <button type="button" id="rpriv-cancel" class="btn-outline" style="padding:0 14px;">Cancel</button>' +
      (activePriv ? '<button type="button" id="rpriv-save-as" class="btn-outline" style="padding:0 14px;">Save as New</button>' : '') +
      '      <button type="button" id="rpriv-save" class="btn-primary" style="width:auto;height:36px;padding:0 16px;font-size:12px;">' + (activePriv ? 'Save Changes' : 'Save Private Report') + '</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.reportBuilderModal.classList.remove('hidden');
    const close = () => { els.reportBuilderModal.classList.add('hidden'); };
    document.getElementById('x-rpriv-modal').onclick = close;
    document.getElementById('rpriv-cancel').onclick = close;
    els.reportBuilderModal.onclick = (e) => { if (e.target === els.reportBuilderModal) close(); };

    const doSave = (asNew) => {
      const name = valOf('rpriv-name').trim();
      if (!name) {
        showToast('Enter a Private Report name.');
        return;
      }
      const desc = valOf('rpriv-desc').trim();
      const saved = R.savePrivateReport({
        id: !asNew && activePriv ? activePriv.id : 'pr-' + Date.now(),
        name: name,
        description: desc,
        ownerEmail: state.session.email,
        baseKey: activePriv ? activePriv.baseKey : baseKey,
        createdAt: !asNew && activePriv ? activePriv.createdAt : undefined,
        config: R.cloneConfig(cfg, dataset.columns),
      });
      state.reportActivePrivateId[scopeKey] = saved.id;
      if (state.activeNav === 'rep-custom' && state.reportCustomView) {
        state.reportCustomView.title = saved.name;
        state.reportCustomView.description = saved.description;
      }
      close();
      onDone();
      showToast('Private report "' + saved.name + '" saved.');
    };

    document.getElementById('rpriv-save').onclick = () => doSave(false);
    const saveAsBtn = document.getElementById('rpriv-save-as');
    if (saveAsBtn) saveAsBtn.onclick = () => doSave(true);

    const delBtn = document.getElementById('rpriv-delete');
    if (delBtn && activePriv) {
      delBtn.onclick = () => {
        R.deletePrivateReport(activePriv.id);
        state.reportActivePrivateId[scopeKey] = null;
        if (state.activeNav === 'rep-custom') {
          state.activeNav = 'rep-soa';
          state.reportCustomView = null;
        }
        close();
        renderAll();
        if (state.drilldown) renderDrilldownModal();
        if (state.txListModal) renderTransactionsModal();
        showToast('Private report deleted.');
      };
    }
  }

  function openCreateCustomReportModal(defaultSourceKey) {
    if (!els.reportBuilderModal) return;
    const mappedDefault =
      defaultSourceKey === 'src-customers' || defaultSourceKey === 'drill-customers'
        ? 'tx-customers'
        : defaultSourceKey === 'src-invoices' || defaultSourceKey === 'drill-invoice' || defaultSourceKey === 'modal-cust-tx'
        ? 'tx-receipt'
        : defaultSourceKey === 'drill-pnl'
        ? 'rep-pnl'
        : defaultSourceKey;
    const initialSource = REPORT_SOURCE_CATALOG.some((s) => s.key === mappedDefault) ? mappedDefault : 'tx-customers';
    const initialDs = getReportDataset(initialSource);
    const wizard = {
      sourceKey: initialSource,
      name: initialDs.title + ' — Private View',
      description: '',
      visibleCols: initialDs.columns.map((c) => c.key),
      filters: [],
      filterMode: 'AND',
      highlights: [],
    };

    function syncSource(nextKey) {
      const ds = getReportDataset(nextKey);
      wizard.sourceKey = nextKey;
      wizard.name = ds.title + ' — Private View';
      wizard.visibleCols = ds.columns.map((c) => c.key);
      wizard.filters = [];
      wizard.highlights = [];
    }

    function renderWizard() {
      const ds = getReportDataset(wizard.sourceKey);
      const previewCfg = Object.assign(R.createDefaultConfig(ds.columns, 10), {
        visibleColumns: wizard.visibleCols.length ? wizard.visibleCols : ds.columns.map((c) => c.key),
        advancedFilterMode: wizard.filterMode,
        advancedFilters: wizard.filters,
        highlights: wizard.highlights,
      });
      const matchingCount = R.applyReportConfig(ds.rows, ds.columns, previewCfg, '').length;

      els.reportBuilderModal.innerHTML =
        '<div class="modal-box wide" style="max-width:960px;height:min(86vh,720px);">' +
        '  <div class="modal-head">' +
        '    <h2 style="font-size:15px;font-weight:600;">Create Own Custom Report</h2>' +
        '    <button type="button" id="x-crpt-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;">✕</button>' +
        '  </div>' +
        '  <div class="modal-body" style="display:flex;flex-direction:column;gap:14px;">' +
        '    <div>' +
        '      <label class="field-label">1. Choose Data Source</label>' +
        '      <div class="rpt-source-grid">' +
        REPORT_SOURCE_CATALOG.map((src) => (
          '<button type="button" class="rpt-source-btn' + (wizard.sourceKey === src.key ? ' active' : '') + '" data-crpt-src="' + esc(src.key) + '">' +
          '  <div style="font-size:12px;font-weight:700;color:var(--text-primary);">' + esc(src.label) + '</div>' +
          '  <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">' + esc(src.desc) + '</div>' +
          '</button>'
        )).join('') +
        '      </div>' +
        '    </div>' +
        '    <div class="btn-grid-2">' +
        '      <div><label class="field-label" for="crpt-name">2. Report Name<span class="required-mark">*</span></label><input id="crpt-name" type="text" class="form-input" style="height:36px;font-size:12px;" value="' + esc(wizard.name) + '" /></div>' +
        '      <div><label class="field-label" for="crpt-desc">Description</label><input id="crpt-desc" type="text" class="form-input" style="height:36px;font-size:12px;" value="' + esc(wizard.description) + '" placeholder="Private report notes..." /></div>' +
        '    </div>' +
        '    <div>' +
        '      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
        '        <label class="field-label" style="margin:0;">3. Columns to Include (' + wizard.visibleCols.length + '/' + ds.columns.length + ')</label>' +
        '        <button type="button" id="crpt-cols-all" class="btn-link">Select All</button>' +
        '      </div>' +
        '      <div style="display:flex;flex-wrap:wrap;gap:6px;">' +
        ds.columns.map((c) => {
          const isChecked = wizard.visibleCols.indexOf(c.key) !== -1;
          return (
            '<label class="rpt-rule-chip" style="cursor:pointer;">' +
            '  <input type="checkbox" class="rpt-chip-chk" data-crpt-col="' + esc(c.key) + '"' + (isChecked ? ' checked' : '') + ' />' +
            '  <span>' + esc(c.label) + '</span>' +
            '</label>'
          );
        }).join('') +
        '      </div>' +
        '    </div>' +
        '    <div>' +
        '      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
        '        <label class="field-label" style="margin:0;">4. Filter Conditions &amp; Conditional Highlights</label>' +
        '        <span class="font-mono" style="font-size:11px;color:var(--accent);font-weight:700;">Preview: ' + matchingCount + ' of ' + ds.rows.length + ' rows</span>' +
        '      </div>' +
        '      <div style="display:flex;gap:8px;margin-bottom:8px;">' +
        '        <button type="button" id="crpt-add-flt" class="cust-act-btn slate">+ Add Filter Rule</button>' +
        '        <button type="button" id="crpt-add-hl" class="cust-act-btn">+ Add Highlight Rule</button>' +
        '      </div>' +
        (wizard.filters.length > 0
          ? '<div class="rpt-builder-list" style="margin-bottom:8px;">' +
            wizard.filters.map((f, idx) => (
              '<div class="rpt-rule-row">' +
              '  <select class="form-input" style="height:32px;font-size:11px;" data-cw-fcol="' + idx + '">' +
              ds.columns.map((c) => '<option value="' + esc(c.key) + '"' + (f.column === c.key ? ' selected' : '') + '>' + esc(c.label) + '</option>').join('') +
              '  </select>' +
              '  <select class="form-input" style="height:32px;font-size:11px;" data-cw-fop="' + idx + '">' +
              R.OPERATORS.map((o) => '<option value="' + esc(o.id) + '"' + (f.op === o.id ? ' selected' : '') + '>' + esc(o.label) + '</option>').join('') +
              '  </select>' +
              '  <input type="text" class="form-input" style="height:32px;font-size:11px;" data-cw-fval="' + idx + '" value="' + esc(f.val || '') + '" placeholder="Filter value..." />' +
              '  <button type="button" class="cust-act-btn" style="height:32px;color:var(--danger);" data-cw-fdel="' + idx + '">✕</button>' +
              '</div>'
            )).join('') +
            '</div>'
          : '') +
        (wizard.highlights.length > 0
          ? '<div class="rpt-builder-list">' +
            wizard.highlights.map((h, idx) => (
              '<div class="rpt-hl-row">' +
              '  <input type="text" class="form-input" style="height:32px;font-size:11px;" data-cw-hname="' + idx + '" value="' + esc(h.name) + '" placeholder="Highlight label..." />' +
              '  <select class="form-input" style="height:32px;font-size:11px;" data-cw-hscope="' + idx + '"><option value="row"' + (h.scope !== 'cell' ? ' selected' : '') + '>Row</option><option value="cell"' + (h.scope === 'cell' ? ' selected' : '') + '>Cell</option></select>' +
              '  <select class="form-input" style="height:32px;font-size:11px;" data-cw-hcol="' + idx + '">' +
              ds.columns.map((c) => '<option value="' + esc(c.key) + '"' + (h.column === c.key ? ' selected' : '') + '>' + esc(c.label) + '</option>').join('') +
              '  </select>' +
              '  <select class="form-input" style="height:32px;font-size:11px;" data-cw-hop="' + idx + '">' +
              R.OPERATORS.map((o) => '<option value="' + esc(o.id) + '"' + (h.op === o.id ? ' selected' : '') + '>' + esc(o.label) + '</option>').join('') +
              '  </select>' +
              '  <div style="display:flex;gap:6px;align-items:center;">' +
              '    <input type="text" class="form-input" style="height:32px;font-size:11px;" data-cw-hval="' + idx + '" value="' + esc(h.val || '') + '" placeholder="Condition value..." />' +
              '    <div class="rpt-swatch-grid">' + R.HIGHLIGHT_COLORS.slice(0, 4).map((c) => '<button type="button" class="rpt-swatch-btn' + (h.color === c.id ? ' active' : '') + '" style="background:' + c.swatch + ';" data-cw-hcolor="' + idx + ':' + c.id + '"></button>').join('') + '</div>' +
              '  </div>' +
              '  <button type="button" class="cust-act-btn" style="height:32px;color:var(--danger);" data-cw-hdel="' + idx + '">✕</button>' +
              '</div>'
            )).join('') +
            '</div>'
          : '') +
        '    </div>' +
        '  </div>' +
        '  <div class="modal-footer">' +
        '    <button type="button" id="crpt-cancel" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
        '    <button type="button" id="crpt-save-open" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">Save &amp; Open Private Report</button>' +
        '  </div>' +
        '</div>';

      const close = () => { els.reportBuilderModal.classList.add('hidden'); };
      document.getElementById('x-crpt-modal').onclick = close;
      document.getElementById('crpt-cancel').onclick = close;
      els.reportBuilderModal.onclick = (e) => { if (e.target === els.reportBuilderModal) close(); };

      els.reportBuilderModal.querySelectorAll('[data-crpt-src]').forEach((b) => {
        b.onclick = () => { syncSource(b.getAttribute('data-crpt-src')); renderWizard(); };
      });
      const nameIn = document.getElementById('crpt-name');
      if (nameIn instanceof HTMLInputElement) nameIn.oninput = () => { wizard.name = nameIn.value; };
      const descIn = document.getElementById('crpt-desc');
      if (descIn instanceof HTMLInputElement) descIn.oninput = () => { wizard.description = descIn.value; };

      document.getElementById('crpt-cols-all').onclick = () => {
        wizard.visibleCols = ds.columns.map((c) => c.key);
        renderWizard();
      };
      els.reportBuilderModal.querySelectorAll('[data-crpt-col]').forEach((cb) => {
        cb.onchange = () => {
          const k = cb.getAttribute('data-crpt-col');
          if (cb instanceof HTMLInputElement && cb.checked) {
            if (wizard.visibleCols.indexOf(k) === -1) wizard.visibleCols.push(k);
          } else {
            wizard.visibleCols = wizard.visibleCols.filter((x) => x !== k);
          }
          renderWizard();
        };
      });

      document.getElementById('crpt-add-flt').onclick = () => {
        wizard.filters.push({ id: 'af-' + Date.now(), enabled: true, column: ds.columns[0].key, op: 'contains', val: '', val2: '' });
        renderWizard();
      };
      document.getElementById('crpt-add-hl').onclick = () => {
        wizard.highlights.push({ id: 'hl-' + Date.now(), enabled: true, name: 'Highlight ' + (wizard.highlights.length + 1), scope: 'row', color: 'amber', column: ds.columns[0].key, op: 'contains', val: '', val2: '' });
        renderWizard();
      };

      els.reportBuilderModal.querySelectorAll('[data-cw-fcol]').forEach((s) => { s.onchange = () => { if (s instanceof HTMLSelectElement) wizard.filters[Number(s.getAttribute('data-cw-fcol'))].column = s.value; }; });
      els.reportBuilderModal.querySelectorAll('[data-cw-fop]').forEach((s) => { s.onchange = () => { if (s instanceof HTMLSelectElement) wizard.filters[Number(s.getAttribute('data-cw-fop'))].op = s.value; }; });
      els.reportBuilderModal.querySelectorAll('[data-cw-fval]').forEach((i) => { i.oninput = () => { if (i instanceof HTMLInputElement) wizard.filters[Number(i.getAttribute('data-cw-fval'))].val = i.value; }; });
      els.reportBuilderModal.querySelectorAll('[data-cw-fdel]').forEach((b) => { b.onclick = () => { wizard.filters.splice(Number(b.getAttribute('data-cw-fdel')), 1); renderWizard(); }; });

      els.reportBuilderModal.querySelectorAll('[data-cw-hname]').forEach((i) => { i.oninput = () => { if (i instanceof HTMLInputElement) wizard.highlights[Number(i.getAttribute('data-cw-hname'))].name = i.value; }; });
      els.reportBuilderModal.querySelectorAll('[data-cw-hscope]').forEach((s) => { s.onchange = () => { if (s instanceof HTMLSelectElement) wizard.highlights[Number(s.getAttribute('data-cw-hscope'))].scope = s.value; }; });
      els.reportBuilderModal.querySelectorAll('[data-cw-hcol]').forEach((s) => { s.onchange = () => { if (s instanceof HTMLSelectElement) wizard.highlights[Number(s.getAttribute('data-cw-hcol'))].column = s.value; }; });
      els.reportBuilderModal.querySelectorAll('[data-cw-hop]').forEach((s) => { s.onchange = () => { if (s instanceof HTMLSelectElement) wizard.highlights[Number(s.getAttribute('data-cw-hop'))].op = s.value; }; });
      els.reportBuilderModal.querySelectorAll('[data-cw-hval]').forEach((i) => { i.oninput = () => { if (i instanceof HTMLInputElement) wizard.highlights[Number(i.getAttribute('data-cw-hval'))].val = i.value; }; });
      els.reportBuilderModal.querySelectorAll('[data-cw-hcolor]').forEach((b) => {
        b.onclick = () => {
          const p = b.getAttribute('data-cw-hcolor').split(':');
          wizard.highlights[Number(p[0])].color = p[1];
          renderWizard();
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-cw-hdel]').forEach((b) => { b.onclick = () => { wizard.highlights.splice(Number(b.getAttribute('data-cw-hdel')), 1); renderWizard(); }; });

      document.getElementById('crpt-save-open').onclick = () => {
        if (!wizard.name.trim()) {
          showToast('Please enter a report name.');
          return;
        }
        if (wizard.visibleCols.length === 0) {
          showToast('Select at least one column.');
          return;
        }
        const newCfg = R.createDefaultConfig(ds.columns, 10);
        newCfg.visibleColumns = wizard.visibleCols.slice();
        newCfg.advancedFilterMode = wizard.filterMode;
        newCfg.advancedFilters = wizard.filters.filter((f) => {
          const opMeta = R.OPERATORS.find((o) => o.id === f.op);
          return (opMeta && !opMeta.needsVal) || String(f.val || '').trim() !== '';
        });
        newCfg.highlights = wizard.highlights.filter((h) => {
          const opMeta = R.OPERATORS.find((o) => o.id === h.op);
          return (opMeta && !opMeta.needsVal) || String(h.val || '').trim() !== '';
        });

        const saved = R.savePrivateReport({
          id: 'pr-' + Date.now(),
          name: wizard.name.trim(),
          description: wizard.description.trim(),
          ownerEmail: state.session.email,
          baseKey: wizard.sourceKey,
          config: newCfg,
        });
        close();
        openPrivateReport(saved);
        showToast('Created private report "' + saved.name + '".');
      };
    }

    els.reportBuilderModal.classList.remove('hidden');
    renderWizard();
  }

  function openMyPrivateReportsModal(defaultBaseKey) {
    if (!els.reportBuilderModal) return;

    function renderList() {
      const list = getAllUserPrivateReports();
      els.reportBuilderModal.innerHTML =
        '<div class="modal-box wide" style="max-width:860px;height:auto;max-height:84vh;">' +
        '  <div class="modal-head">' +
        '    <h2 style="font-size:15px;font-weight:600;">My Private Reports (' + esc(state.session.email) + ')</h2>' +
        '    <button type="button" id="x-myrep-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;">✕</button>' +
        '  </div>' +
        '  <div class="modal-body">' +
        '    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">' +
        '      <span style="font-size:12px;color:var(--text-muted);">Saved private reports with your personal filters, column layouts, and highlight rules.</span>' +
        '      <button type="button" id="myrep-create-new" class="btn-primary" style="width:auto;height:34px;padding:0 14px;font-size:12px;">+ Create Own Report</button>' +
        '    </div>' +
        (list.length === 0
          ? '<div style="padding:36px 20px;text-align:center;border:1px dashed var(--border);border-radius:12px;color:var(--text-muted);font-size:13px;">No private reports saved yet. Configure column filters or highlights on any report and click <strong>Save Private</strong>, or create one from scratch.</div>'
          : '<div class="rpt-saved-cards">' +
            list
              .map((pr) => {
                const DRILL_SOURCE_LABELS = {
                  'src-customers': 'Customers Directory (Live)',
                  'src-invoices': 'Cash/Bank Receipt & Invoices (Live)',
                  'modal-cust-tx': 'Customer Transactions Modal',
                  'drill-customers': 'Customers Directory (Drilldown)',
                  'drill-invoice': 'Invoice Report (Drilldown)',
                  'drill-pnl': 'Profit & Loss Ledger (Drilldown)',
                };
                const srcMeta = REPORT_SOURCE_CATALOG.find((s) => s.key === pr.baseKey) || { label: DRILL_SOURCE_LABELS[pr.baseKey] || pr.baseKey };
                const fCnt = R.countActiveFilters(pr.config);
                const hCnt = R.countActiveHighlights(pr.config);
                const cCnt = (pr.config && pr.config.visibleColumns ? pr.config.visibleColumns.length : 0);
                return (
                  '<div class="rpt-saved-card">' +
                  '  <div>' +
                  '    <div style="font-size:14px;font-weight:700;color:var(--text-primary);">🔒 ' + esc(pr.name) + '</div>' +
                  '    <div style="font-size:11px;color:var(--accent);font-weight:600;margin-top:3px;">Source: ' + esc(srcMeta.label) + '</div>' +
                  (pr.description ? '<div style="font-size:11.5px;color:var(--text-muted);margin-top:5px;">' + esc(pr.description) + '</div>' : '') +
                  '    <div style="font-size:11px;color:var(--text-secondary);margin-top:8px;">' + cCnt + ' columns · ' + fCnt + ' filters · ' + hCnt + ' highlights</div>' +
                  '  </div>' +
                  '  <div style="display:flex;gap:6px;padding-top:8px;border-top:1px solid var(--border-soft);">' +
                  '    <button type="button" class="btn-primary" style="width:auto;height:30px;padding:0 12px;font-size:11px;" data-myrep-open="' + esc(pr.id) + '">Open</button>' +
                  '    <button type="button" class="cust-act-btn" style="height:30px;font-size:11px;" data-myrep-dup="' + esc(pr.id) + '">Duplicate</button>' +
                  '    <button type="button" class="cust-act-btn" style="height:30px;font-size:11px;color:var(--danger);margin-left:auto;" data-myrep-del="' + esc(pr.id) + '">Delete</button>' +
                  '  </div>' +
                  '</div>'
                );
              })
              .join('') +
            '</div>') +
        '  </div>' +
        '</div>';

      const close = () => { els.reportBuilderModal.classList.add('hidden'); };
      document.getElementById('x-myrep-modal').onclick = close;
      els.reportBuilderModal.onclick = (e) => { if (e.target === els.reportBuilderModal) close(); };

      document.getElementById('myrep-create-new').onclick = () => openCreateCustomReportModal(defaultBaseKey);
      els.reportBuilderModal.querySelectorAll('[data-myrep-open]').forEach((b) => {
        b.onclick = () => {
          const found = list.find((p) => p.id === b.getAttribute('data-myrep-open'));
          close();
          if (found) openPrivateReport(found);
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-myrep-dup]').forEach((b) => {
        b.onclick = () => {
          const found = list.find((p) => p.id === b.getAttribute('data-myrep-dup'));
          if (found) {
            R.savePrivateReport(Object.assign({}, found, { id: 'pr-' + Date.now(), name: found.name + ' (Copy)' }));
            renderList();
            showToast('Private report duplicated.');
          }
        };
      });
      els.reportBuilderModal.querySelectorAll('[data-myrep-del]').forEach((b) => {
        b.onclick = () => {
          R.deletePrivateReport(b.getAttribute('data-myrep-del'));
          renderList();
          renderMainViewport();
          if (state.drilldown) renderDrilldownModal();
          if (state.txListModal) renderTransactionsModal();
          showToast('Private report deleted.');
        };
      });
    }

    els.reportBuilderModal.classList.remove('hidden');
    renderList();
  }

  function openReportPrintModal(title, subtitle, visibleCols, processedRows, cfg) {
    if (!els.printModal) return;
    const branch = getBranch();

    els.printModal.innerHTML =
      '<div class="modal-box wide" style="max-width:980px;height:min(90vh,860px);">' +
      '  <div class="modal-head no-print">' +
      '    <div style="display:flex;align-items:center;gap:10px;"><h2 style="font-size:15px;font-weight:600;">Report Print Preview</h2></div>' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      '      <button type="button" id="rpt-do-print" class="btn-chip" style="background:#ffffff;color:#111827;font-weight:700;height:30px;">⎙ Print</button>' +
      '      <button type="button" id="x-rprint-modal" class="icon-btn" style="background:rgba(255,255,255,0.12);border-color:transparent;color:#fff;">✕</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="receipt-print-wrap">' +
      '    <div class="receipt-print-sheet">' +
      '      <div class="rp-header-grid">' +
      '        <div class="rp-logo-box"><img src="/assets/aistudio/nexilo-logo_7004142c.png" alt="Logo" referrerpolicy="no-referrer" /></div>' +
      '        <div class="rp-org-info">' +
      '          <div class="rp-org-name">' + esc((branch.company || 'EAGLE FITNESS').toUpperCase()) + '</div>' +
      '          <div>' + esc((branch.branch || 'WUKAIR').toUpperCase()) + ' BRANCH · ' + esc(title) + '</div>' +
      '          <div style="font-size:11px;color:#4b5563;">Generated: 13-DEC-2026 · Rows: ' + processedRows.length + '</div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="rp-title-main" style="font-size:17px;">' + esc(title.toUpperCase()) + '</div>' +
      (subtitle ? '<div style="text-align:center;font-size:11px;color:#4b5563;margin-bottom:10px;">' + esc(subtitle) + '</div>' : '') +
      '      <table class="rp-pricing-table" style="font-size:10.5px;">' +
      '        <thead><tr>' + visibleCols.map((c) => '<th style="text-align:' + (c.align || 'left') + ';">' + esc(c.label) + '</th>').join('') + '</tr></thead>' +
      '        <tbody>' +
      processedRows.map((row) => {
        const hl = R.evaluateRowHighlights(row, cfg);
        const rowHlClass = hl.rowColor ? ' class="hl-row-' + hl.rowColor + '"' : '';
        return '<tr' + rowHlClass + '>' + visibleCols.map((c) => {
          const cellHl = hl.cellColors[c.key] ? ' class="hl-cell-' + hl.cellColors[c.key] + '"' : '';
          return '<td' + cellHl + ' style="text-align:' + (c.align || 'left') + ';">' + esc(row[c.key] != null ? row[c.key] : '') + '</td>';
        }).join('') + '</tr>';
      }).join('') +
      '        </tbody>' +
      '      </table>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    els.printModal.classList.remove('hidden');
    const close = () => { els.printModal.classList.add('hidden'); };
    document.getElementById('x-rprint-modal').onclick = close;
    els.printModal.onclick = (e) => { if (e.target === els.printModal) close(); };
    document.getElementById('rpt-do-print').onclick = () => window.print();
  }

  function renderAll() {
    syncTopbarUser();
    renderSidebar();
    renderMainViewport();
  }

  // Global Header & Shell Event Wiring
  if (els.headerBranchSelect) {
    els.headerBranchSelect.onchange = function () {
      state.branchId = els.headerBranchSelect.value;
      renderAll();
    };
  }

  if (els.globalSearchInput) {
    els.globalSearchInput.oninput = function () {
      state.searchQuery = els.globalSearchInput.value;
      state.tablePage = 1;
      renderMainViewport();
    };
  }

  if (els.notificationsBtn && els.notificationsDropdown) {
    els.notificationsBtn.onclick = function (e) {
      e.stopPropagation();
      renderNotifications();
      els.notificationsDropdown.classList.toggle('hidden');
      if (els.profileDropdown) els.profileDropdown.classList.add('hidden');
    };
  }

  if (els.profileMenuBtn && els.profileDropdown) {
    els.profileMenuBtn.onclick = function (e) {
      e.stopPropagation();
      els.profileDropdown.classList.toggle('hidden');
      if (els.notificationsDropdown) els.notificationsDropdown.classList.add('hidden');
    };
  }

  document.addEventListener('click', function () {
    if (els.notificationsDropdown) els.notificationsDropdown.classList.add('hidden');
    if (els.profileDropdown) els.profileDropdown.classList.add('hidden');
    const qm = document.getElementById('quick-actions-menu');
    if (qm) qm.classList.add('hidden');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeReportPopovers();
      if (els.reportBuilderModal && !els.reportBuilderModal.classList.contains('hidden')) {
        els.reportBuilderModal.classList.add('hidden');
      }
      if (els.notificationsDropdown) els.notificationsDropdown.classList.add('hidden');
      if (els.profileDropdown) els.profileDropdown.classList.add('hidden');
    }
  });

  if (els.menuProfileBtn) {
    els.menuProfileBtn.onclick = function () {
      if (els.profileDropdown) els.profileDropdown.classList.add('hidden');
      state.activeNav = 'admin-profile';
      state.adminOpen = true;
      renderAll();
    };
  }

  if (els.menuAdminBtn) {
    els.menuAdminBtn.onclick = function () {
      if (els.profileDropdown) els.profileDropdown.classList.add('hidden');
      state.activeNav = 'admin-system-config';
      state.adminOpen = true;
      renderAll();
    };
  }

  function signOut() {
    D.clearSession();
    window.location.href = '/index.html';
  }

  if (els.menuSignoutBtn) els.menuSignoutBtn.onclick = signOut;
  if (els.sidebarSignoutBtn) els.sidebarSignoutBtn.onclick = signOut;

  if (els.brandHomeLink) {
    els.brandHomeLink.onclick = function (e) {
      e.preventDefault();
      state.activeNav = 'home';
      renderAll();
    };
  }

  if (els.sidebarCollapseBtn) {
    els.sidebarCollapseBtn.onclick = function () {
      state.sidebarExpanded = !state.sidebarExpanded;
      renderSidebar();
    };
  }

  if (els.mobileMenuBtn) {
    els.mobileMenuBtn.onclick = function () {
      state.mobileMenuOpen = true;
      renderSidebar();
    };
  }

  if (els.mobileCloseBtn) {
    els.mobileCloseBtn.onclick = function () {
      state.mobileMenuOpen = false;
      renderSidebar();
    };
  }

  if (els.sidebarBackdrop) {
    els.sidebarBackdrop.onclick = function () {
      state.mobileMenuOpen = false;
      renderSidebar();
    };
  }

  renderAll();
})();
