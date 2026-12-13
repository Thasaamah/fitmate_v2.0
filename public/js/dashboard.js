(function () {
  const D = window.FitmateData;
  if (!D) return;

  const esc = D.escapeHtml;

  const state = {
    theme: D.applyTheme(D.getTheme()),
    session: D.getSession(),
    sidebarExpanded: true,
    mobileMenuOpen: false,
    mastersOpen: true,
    transactionsOpen: false,
    reportsOpen: false,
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
    defaultCurrency: 'QAR',
    autoRenewalAlert: true,
    compactTables: false,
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
    txListModal: null,
    freezingModal: null,
    invoiceReturnModal: null,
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
    printModal: document.getElementById('print-modal'),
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
      '    <span style="font-weight:600;color:var(--text-primary);">' + snap.enquiriesCount + ' pending walk-in enquiries</span>' +
      '    <span style="font-size:11px;color:var(--text-muted);">Assign front-desk follow-up</span>' +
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
        openActionModal('enquiry');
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
    const isReportsActive = state.activeNav.startsWith('rep-');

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
      (isReportsActive ? ' group-active' : '') +
      '" data-group="reports" title="Reports">' +
      '  <span class="nav-btn-left"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg><span class="nav-label">Reports</span></span>' +
      chevronSvg(state.reportsOpen) +
      '</button>' +
      (state.reportsOpen ? subList(REPORTS_MENU) : '') +
      '<button type="button" class="nav-btn' +
      (state.activeNav === 'administration' ? ' active' : '') +
      '" data-nav="administration" title="Administration">' +
      '  <span class="nav-btn-left"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg><span class="nav-label">Administration</span></span>' +
      '</button>';

    els.sidebarNavTree.querySelectorAll('[data-nav]').forEach(function (btn) {
      btn.onclick = function () {
        state.activeNav = btn.getAttribute('data-nav');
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
        if (g === 'reports') state.reportsOpen = !state.reportsOpen;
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
        : state.activeNav === 'administration'
        ? 'Administration'
        : D.SECTION_DATA[state.activeNav].title;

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
        '        <button type="button" class="action-row-btn" data-action="enquiry"><span>Pending enquiries</span><span class="font-mono tabular-nums" style="color:var(--text-muted);">' + snap.enquiriesCount + ' ›</span></button>' +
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
    } else if (state.activeNav === 'administration') {
      const av = state.session.avatar || '';
      html +=
        '<div class="grid-12">' +
        '  <div class="col-span-7" style="display:flex;flex-direction:column;gap:18px;">' +
        '    <section class="card">' +
        '      <div class="panel-navy-head">Configuration</div>' +
        '      <div class="card-pad" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;font-size:12px;">' +
        '        <div>' +
        '          <label for="admin-currency-select" class="field-label">Display Currency</label>' +
        '          <select id="admin-currency-select" class="form-input" style="height:40px;font-size:12px;">' +
        '            <option value="QAR"' + (cur === 'QAR' ? ' selected' : '') + '>QAR — Qatari Riyal</option>' +
        '            <option value="AED"' + (cur === 'AED' ? ' selected' : '') + '>AED — UAE Dirham</option>' +
        '            <option value="USD"' + (cur === 'USD' ? ' selected' : '') + '>USD — US Dollar</option>' +
        '          </select>' +
        '        </div>' +
        '        <label style="display:flex;align-items:center;justify-content:space-between;padding:12px;border-radius:12px;border:1px solid var(--border);cursor:pointer;">' +
        '          <div><div style="font-weight:600;color:var(--text-primary);">Renewal Reminder Alerts</div><div style="font-size:11px;color:var(--text-muted);">Flag memberships expiring within 7 days</div></div>' +
        '          <input type="checkbox" id="admin-renewal-chk"' + (state.autoRenewalAlert ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;" />' +
        '        </label>' +
        '      </div>' +
        '    </section>' +
        '    <section class="card">' +
        '      <div class="panel-navy-head">User Interface — Theme Style Selection</div>' +
        '      <div class="card-pad">' +
        '        <p style="margin:0 0 14px;font-size:12px;color:var(--text-muted);">Set the default application look and feel across login and operations screens.</p>' +
        '        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;">' +
        '          <button type="button" id="select-light-theme" class="theme-choice-card' + (state.theme === 'light' ? ' selected' : '') + '">' +
        '            <div style="border-radius:10px;border:1px solid #e2e8f0;background:#f4f7fb;padding:12px;margin-bottom:10px;">' +
        '              <div style="height:10px;width:64px;border-radius:4px;background:#041b33;margin-bottom:8px;"></div>' +
        '              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;"><div style="height:26px;border-radius:4px;background:#fff;border:1px solid #e2e8f0;"></div><div style="height:26px;border-radius:4px;background:#fff;border:1px solid #e2e8f0;"></div><div style="height:26px;border-radius:4px;background:rgba(13,148,136,0.18);border:1px solid rgba(13,148,136,0.35);"></div></div>' +
        '            </div>' +
        '            <div style="display:flex;justify-content:space-between;align-items:center;"><span class="font-display" style="font-weight:600;color:var(--text-primary);">Light Theme</span><span style="font-size:11px;font-weight:600;color:var(--accent);">' + (state.theme === 'light' ? 'Selected' : 'Select') + '</span></div>' +
        '          </button>' +
        '          <button type="button" id="select-dark-theme" class="theme-choice-card' + (state.theme === 'dark' ? ' selected' : '') + '">' +
        '            <div style="border-radius:10px;border:1px solid #334155;background:#07111e;padding:12px;margin-bottom:10px;">' +
        '              <div style="height:10px;width:64px;border-radius:4px;background:#fff;margin-bottom:8px;"></div>' +
        '              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;"><div style="height:26px;border-radius:4px;background:#0d1b2e;border:1px solid #334155;"></div><div style="height:26px;border-radius:4px;background:#0d1b2e;border:1px solid #334155;"></div><div style="height:26px;border-radius:4px;background:rgba(45,212,191,0.2);border:1px solid rgba(45,212,191,0.4);"></div></div>' +
        '            </div>' +
        '            <div style="display:flex;justify-content:space-between;align-items:center;"><span class="font-display" style="font-weight:600;color:var(--text-primary);">Dark Theme</span><span style="font-size:11px;font-weight:600;color:var(--accent);">' + (state.theme === 'dark' ? 'Selected' : 'Select') + '</span></div>' +
        '          </button>' +
        '        </div>' +
        '      </div>' +
        '    </section>' +
        '    <section class="card">' +
        '      <div class="panel-navy-head">Activity Reports</div>' +
        '      <div style="font-size:12px;">' +
        [
          ['Dashboard', 'View application activity metrics'],
          ['Top Users', 'Report of page views aggregated by user'],
          ['Application Error Log', 'Report of errors logged by this application'],
          ['Page Performance', 'Report of activity and performance by application page'],
          ['Automations Log', 'Report of automation executions and messages logged'],
        ]
          .map(
            (r) =>
              '<button type="button" class="dropdown-item" data-toast="Opened ' + esc(r[0]) + '." style="padding:12px 20px;border-radius:0;border-bottom:1px solid var(--border-soft);justify-content:space-between;">' +
              '  <div><div style="font-weight:600;color:var(--accent);">' + esc(r[0]) + '</div><div style="color:var(--text-muted);margin-top:2px;">' + esc(r[1]) + '</div></div>' +
              '  <span style="color:var(--text-muted);">›</span>' +
              '</button>'
          )
          .join('') +
        '      </div>' +
        '    </section>' +
        '  </div>' +
        '  <div class="col-span-5" style="display:flex;flex-direction:column;gap:18px;">' +
        '    <section class="card">' +
        '      <div class="panel-navy-head">Profile Management</div>' +
        '      <form id="admin-profile-form" class="card-pad" style="display:flex;flex-direction:column;gap:14px;font-size:12px;">' +
        '        <div style="display:flex;align-items:center;gap:14px;">' +
        renderAvatarHtml(av, state.session.name, 'lg') +
        '          <div style="min-width:0;flex:1;">' +
        '            <div style="font-weight:600;color:var(--text-primary);">' + esc(state.session.name) + '</div>' +
        '            <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">' + esc(state.session.email) + '</div>' +
        '            <div style="display:flex;align-items:center;gap:8px;margin-top:8px;">' +
        '              <label class="btn-chip" style="height:28px;cursor:pointer;"><span>Upload Photo</span><input type="file" id="admin-avatar-file" accept="image/*" class="sr-only" /></label>' +
        (av ? '<button type="button" id="admin-remove-avatar" class="btn-link" style="color:var(--text-muted);">Remove</button>' : '') +
        '            </div>' +
        '          </div>' +
        '        </div>' +
        '        <div>' +
        '          <div style="font-size:11px;font-weight:600;color:var(--text-muted);margin-bottom:8px;">Quick Select Portrait</div>' +
        '          <div style="display:flex;gap:8px;">' +
        D.USER_AVATAR_PRESETS.map((p) => '<button type="button" class="preset-avatar-btn' + (av === p.src ? ' selected' : '') + '" data-preset-src="' + esc(p.src) + '" title="' + esc(p.label) + '"><img src="' + esc(p.src) + '" alt="' + esc(p.label) + '" referrerpolicy="no-referrer" /></button>').join('') +
        '          </div>' +
        '        </div>' +
        '        <div class="btn-grid-2">' +
        '          <div><label class="field-label">Display Name</label><input id="admin-prof-name" type="text" class="form-input" style="height:36px;font-size:12px;" value="' + esc(state.session.name) + '" /></div>' +
        '          <div><label class="field-label">Role / Title</label><input id="admin-prof-role" type="text" class="form-input" style="height:36px;font-size:12px;" value="' + esc(state.session.role) + '" /></div>' +
        '        </div>' +
        '        <div style="display:flex;align-items:flex-end;gap:10px;">' +
        '          <div style="flex:1;"><label class="field-label">Contact Number</label><input id="admin-prof-phone" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(state.session.phone || '') + '" /></div>' +
        '          <button type="submit" class="btn-primary" style="width:auto;height:36px;padding:0 16px;font-size:12px;">Save Profile</button>' +
        '        </div>' +
        '      </form>' +
        '    </section>' +
        '    <section class="card">' +
        '      <div class="panel-navy-head">Access Control & Display</div>' +
        '      <div style="font-size:12px;">' +
        '        <div style="padding:12px 20px;border-bottom:1px solid var(--border-soft);color:var(--text-secondary);">All authenticated users can access this application</div>' +
        [['Administrator', 2], ['Contributor', 6], ['Reader', 4]]
          .map((r) => '<div style="padding:10px 20px;border-bottom:1px solid var(--border-soft);display:flex;justify-content:space-between;"><span>' + r[0] + '</span><span class="font-mono" style="color:var(--text-muted);">' + r[1] + '</span></div>')
          .join('') +
        '        <label style="padding:12px 20px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;">' +
        '          <span style="font-weight:500;">Compact Table Density</span>' +
        '          <input type="checkbox" id="admin-compact-chk"' + (state.compactTables ? ' checked' : '') + ' style="accent-color:#0d9488;width:16px;height:16px;" />' +
        '        </label>' +
        '      </div>' +
        '    </section>' +
        '  </div>' +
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
      const cq = state.customerSearch || q;
      const filtered = filterCustomers(state.customerTab, cq);
      const meta = paginateRows(filtered, state.tablePage, state.tablePageSize);
      state.tablePage = meta.safePage;

      const tabs = [
        ['ALL', 'All (' + (state.customers || []).length + ')'],
        ['ACTIVE', 'Active'],
        ['NEW', 'New'],
        ['INACTIVE', 'Inactive'],
        ['BALANCE', 'Balance Due'],
        ['PT', 'Personal Training'],
        ['EXPIRING', 'Expiring'],
      ];

      html +=
        '<section class="card">' +
        '  <div class="master-toolbar-bar">' +
        '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">' +
        '      <input type="search" id="tx-cust-search-input" class="search-input" style="width:240px;padding-left:12px;" value="' + esc(state.customerSearch) + '" placeholder="Search code#, name, mobile, trainer..." />' +
        '      <div class="seg-group" style="flex-wrap:wrap;">' +
        tabs.map((t) => '<button type="button" class="seg-btn' + (state.customerTab === t[0] ? ' active' : '') + '" data-tx-cust-tab="' + t[0] + '">' + t[1] + '</button>').join('') +
        '      </div>' +
        '    </div>' +
        '    <div class="master-toolbar-actions">' +
        '      <button type="button" id="tx-cust-export-btn" class="btn-chip">Actions / Export</button>' +
        '      <button type="button" id="tx-cust-create-btn" class="btn-primary" style="width:auto;height:34px;padding:0 14px;font-size:12px;">+ Create</button>' +
        '      <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 350px);overflow:auto;">' +
        renderCustomersTableHtml(meta.pageRows, state.compactTables ? ' compact' : '', 11) +
        '  </div>' +
        renderPaginationBar(meta, state.tablePageSize, 'section') +
        '</section>';
    } else if (state.activeNav === 'tx-receipt') {
      const invRows = (state.invoices || []).filter(function (inv) {
        if (!q) return true;
        return (
          String(inv.docNo || '').toLowerCase().includes(q) ||
          String(inv.customerName || '').toLowerCase().includes(q) ||
          String(inv.customerCode || '').toLowerCase().includes(q) ||
          String(inv.pkg || '').toLowerCase().includes(q)
        );
      });
      const meta = paginateRows(invRows, state.tablePage, state.tablePageSize);
      state.tablePage = meta.safePage;

      html +=
        '<section class="card">' +
        '  <div class="master-toolbar-bar">' +
        '    <div><h2 class="section-title">Cash/Bank Receipt</h2><p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">Click any receipt row or edit icon to open Invoice Receipt &amp; Print</p></div>' +
        '    <div class="master-toolbar-actions">' +
        '      <button type="button" id="tx-receipt-create-btn" class="btn-primary" style="width:auto;height:34px;padding:0 14px;font-size:12px;">+ Create Receipt</button>' +
        '      <button type="button" class="btn-chip" data-nav-jump="home">Back to Home</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="data-table-wrap" style="max-height:calc(100vh - 350px);overflow:auto;">' +
        '    <table class="data-table' + (state.compactTables ? ' compact' : '') + '">' +
        '      <thead><tr>' +
        '        <th style="width:76px;text-align:center;">Action</th>' +
        '        <th style="text-align:left;">Doc#</th>' +
        '        <th style="text-align:left;">Invoice No</th>' +
        '        <th style="text-align:left;">Date</th>' +
        '        <th style="text-align:left;">Customer</th>' +
        '        <th style="text-align:left;">Type</th>' +
        '        <th style="text-align:left;">Package</th>' +
        '        <th style="text-align:right;">Package Amt</th>' +
        '        <th style="text-align:right;">Paid Amt</th>' +
        '        <th style="text-align:right;">Balance</th>' +
        '      </tr></thead>' +
        '      <tbody>' +
        (meta.pageRows.length === 0
          ? '<tr><td colspan="10" style="text-align:center;padding:28px;color:var(--text-muted);">No matching receipts found.</td></tr>'
          : meta.pageRows
              .map(function (inv) {
                return (
                  '<tr class="clickable-row" data-open-invoice="' + esc(inv.id) + '" tabindex="0">' +
                  '  <td style="text-align:center;white-space:nowrap;">' +
                  '    <button type="button" class="row-edit-btn" title="Open Invoice Receipt">' + EDIT_ICON_SVG + '</button>' +
                  '    <button type="button" class="row-edit-btn" data-quick-print-inv="' + esc(inv.id) + '" title="Receipt Print" style="color:var(--accent);">⎙</button>' +
                  '  </td>' +
                  '  <td class="font-mono" style="text-align:left;font-weight:600;color:var(--accent);">' + esc(inv.docNo) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:left;">' + esc(inv.invoiceNo) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:left;">' + esc(inv.date) + '</td>' +
                  '  <td style="text-align:left;font-weight:600;">' + esc(inv.customerCode + '-' + inv.customerName) + '</td>' +
                  '  <td style="text-align:left;">' + esc(inv.transaction) + '</td>' +
                  '  <td style="text-align:left;">' + esc(inv.pkg) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:right;">' + Number(inv.packageAmount || 0).toFixed(2) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:right;font-weight:600;">' + Number(inv.paidAmount || 0).toFixed(2) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:right;color:' + (Number(inv.balance || 0) > 0 ? 'var(--amber)' : 'inherit') + ';">' + Number(inv.balance || 0).toFixed(2) + '</td>' +
                  '</tr>'
                );
              })
              .join('')) +
        '      </tbody>' +
        '    </table>' +
        '  </div>' +
        renderPaginationBar(meta, state.tablePageSize, 'section') +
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
            state.activeNav = 'administration';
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

    bindPaginationControls(
      els.mainViewport,
      'section',
      function (nextPage) {
        state.tablePage = nextPage;
        renderMainViewport();
      },
      function (nextSize) {
        state.tablePageSize = nextSize;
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

    // Administration Handlers
    const adminCur = document.getElementById('admin-currency-select');
    if (adminCur) {
      adminCur.onchange = function () {
        state.defaultCurrency = adminCur.value;
        showToast('Currency set to ' + adminCur.value + '.');
        renderMainViewport();
      };
    }

    const adminRen = document.getElementById('admin-renewal-chk');
    if (adminRen) adminRen.onchange = () => { state.autoRenewalAlert = adminRen.checked; };

    const adminCompact = document.getElementById('admin-compact-chk');
    if (adminCompact) adminCompact.onchange = () => { state.compactTables = adminCompact.checked; };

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
        const nameVal = document.getElementById('admin-prof-name').value.trim() || state.session.name;
        const roleVal = document.getElementById('admin-prof-role').value.trim() || state.session.role;
        const phoneVal = document.getElementById('admin-prof-phone').value.trim();
        updateProfile({ name: nameVal, role: roleVal, phone: phoneVal });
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
    d.smsNotify = checkedOf('cp-sms-notify');
  }

  function openCustomerProfile(customerId) {
    stopCameraStream();
    const branch = getBranch();
    const existing = customerId ? (state.customers || []).find(function (c) { return c.id === customerId; }) : null;
    const newCode = nextCustomerCode();
    const draft = existing
      ? JSON.parse(JSON.stringify(existing))
      : {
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
          smsNotify: true,
          biometricBlocked: false,
          frozenDays: 0,
          avatar: '',
          historyLog: [],
        };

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
      '      <div><label class="field-label" for="cp-company">Company</label><select id="cp-company" class="form-input" style="height:38px;font-size:12px;"><option value="Eagle Fitness"' + (d.company === 'Eagle Fitness' ? ' selected' : '') + '>EAGLE FITNESS</option><option value="FitMate Wellness"' + (d.company === 'FitMate Wellness' ? ' selected' : '') + '>FITMATE WELLNESS</option></select></div>' +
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
          '    <label class="toggle-control"><span class="field-label" style="margin:0;">SMS</span><span class="toggle-switch"><input id="cp-sms-notify" type="checkbox"' + (d.smsNotify ? ' checked' : '') + ' /><span class="toggle-slider"></span></span></label>' +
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

  function openTransactionsModal(customer) {
    state.txListModal = { customer: customer, search: '' };
    renderTransactionsModal();
  }

  function renderTransactionsModal() {
    const tm = state.txListModal;
    if (!tm || !els.secondaryModal) return;
    const cust = tm.customer;
    const q = (tm.search || '').trim().toLowerCase();
    const rows = findCustomerInvoices(cust).filter(function (inv) {
      if (!q) return true;
      return String(inv.docNo || '').toLowerCase().includes(q) || String(inv.pkg || '').toLowerCase().includes(q) || String(inv.transaction || '').toLowerCase().includes(q);
    });
    const totalRate = rows.reduce(function (a, r) { return a + Number(r.packageAmount || 0); }, 0);

    els.secondaryModal.innerHTML =
      '<div class="modal-box wide" style="max-width:980px;height:min(76vh,620px);">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Transactions — ' + esc(cust.code + ' ' + cust.name) + '</h2>' +
      '    <button type="button" id="x-txm-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="modal-toolbar">' +
      '    <div style="display:flex;align-items:center;gap:8px;">' +
      '      <input type="search" id="txm-search" class="search-input" style="width:220px;padding-left:12px;" value="' + esc(tm.search) + '" placeholder="Search doc#, package..." />' +
      '      <button type="button" id="txm-go" class="cust-act-btn">Go</button>' +
      '      <button type="button" id="txm-export" class="cust-act-btn">Actions ▾</button>' +
      '    </div>' +
      '    <button type="button" id="txm-new-receipt" class="btn-primary" style="width:auto;height:32px;padding:0 14px;font-size:12px;">+ New Invoice Receipt</button>' +
      '  </div>' +
      '  <div class="report-scroll-area">' +
      '    <table class="data-table">' +
      '      <thead><tr><th style="width:68px;text-align:center;">Link</th><th style="text-align:left;">Doc#</th><th style="text-align:left;">Date</th><th style="text-align:left;">Transaction Type</th><th style="text-align:left;">Package</th><th style="text-align:right;">Qty</th><th style="text-align:right;">Rate</th></tr></thead>' +
      '      <tbody>' +
      (rows.length === 0
        ? '<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--text-muted);">No posted transactions yet for ' + esc(cust.code) + '.</td></tr>'
        : rows
            .map(function (inv) {
              return (
                '<tr class="clickable-row" data-txm-inv="' + esc(inv.id) + '">' +
                '  <td style="text-align:center;white-space:nowrap;"><button type="button" class="row-edit-btn" title="Open Invoice Receipt">' + EDIT_ICON_SVG + '</button><button type="button" class="row-edit-btn" data-txm-print="' + esc(inv.id) + '" title="Print Receipt" style="color:var(--accent);">⎙</button></td>' +
                '  <td class="font-mono" style="color:var(--accent);font-weight:600;">' + esc(inv.docNo) + '</td>' +
                '  <td class="font-mono">' + esc(inv.date) + '</td>' +
                '  <td>' + esc(inv.transaction) + '</td>' +
                '  <td>' + esc(inv.pkg) + '</td>' +
                '  <td class="font-mono tabular-nums" style="text-align:right;">' + Number(inv.qty || 1) + '</td>' +
                '  <td class="font-mono tabular-nums" style="text-align:right;font-weight:600;">' + Number(inv.packageAmount || 0).toFixed(2) + '</td>' +
                '</tr>'
              );
            })
            .join('')) +
      '      </tbody>' +
      '      <tfoot><tr style="font-weight:700;"><td colspan="6" style="text-align:right;">Total (' + rows.length + ' - ' + rows.length + ')</td><td class="font-mono tabular-nums" style="text-align:right;">' + totalRate.toFixed(2) + '</td></tr></tfoot>' +
      '    </table>' +
      '  </div>' +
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
    const goBtn = document.getElementById('txm-go');
    if (goBtn) {
      goBtn.onclick = function () {
        tm.search = valOf('txm-search');
        renderTransactionsModal();
      };
    }
    const expBtn = document.getElementById('txm-export');
    if (expBtn) expBtn.onclick = () => showToast('Member transactions exported.');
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

  function openInvoiceReturnModal(customer) {
    const branch = getBranch();
    const custInvs = findCustomerInvoices(customer);
    const firstInv = custInvs[0] || null;
    state.invoiceReturnModal = {
      customer: customer,
      docNo: '--000001',
      date: '13-DEC-2026',
      branch: customer.branch || branch.branch || 'Wukair',
      department: 'GENERAL',
      docType: 'CASH',
      billNo: firstInv ? firstInv.docNo : '',
      description: '',
      items: firstInv
        ? [{ checked: false, pkg: firstInv.pkg, qty: Number(firstInv.qty || 1), unit: firstInv.unit || 'MONTH', rate: Number(firstInv.paidAmount || 0) }]
        : [],
    };
    renderInvoiceReturnModal();
  }

  function renderInvoiceReturnModal() {
    const rm = state.invoiceReturnModal;
    if (!rm || !els.secondaryModal) return;
    const cust = rm.customer;
    const custInvs = findCustomerInvoices(cust);
    const cur = state.defaultCurrency;
    const pkgList = (state.masters && Array.isArray(state.masters.packages) ? state.masters.packages : []);
    const totalReturn = (rm.items || []).reduce(function (a, it) { return a + Number(it.rate || 0); }, 0);

    els.secondaryModal.innerHTML =
      '<div class="modal-box wide" style="max-width:980px;height:min(78vh,640px);">' +
      '  <div class="modal-head">' +
      '    <h2 style="font-size:16px;font-weight:600;">Invoice Return</h2>' +
      '    <button type="button" id="x-irv-modal" class="icon-btn" style="background:rgba(255,255,255,0.1);border-color:transparent;color:#fff;" aria-label="Close">✕</button>' +
      '  </div>' +
      '  <div class="modal-body">' +
      '    <div class="inv-details-grid" style="margin-bottom:12px;">' +
      '      <div><label class="field-label" for="irv-doc">Doc#</label><input id="irv-doc" type="text" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(rm.docNo) + '" /></div>' +
      '      <div><label class="field-label" for="irv-date">Date<span class="required-mark">*</span></label><input id="irv-date" type="date" class="form-input font-mono" style="height:36px;font-size:12px;" value="' + esc(toIsoDate(rm.date) || '2026-12-13') + '" /></div>' +
      '      <div><label class="field-label" for="irv-branch">Branch</label><select id="irv-branch" class="form-input" style="height:36px;font-size:12px;">' +
      D.FITMATE_BRANCHES.map(function (b) { return '<option value="' + esc(b.branch) + '"' + (String(rm.branch || '').toLowerCase() === b.branch.toLowerCase() ? ' selected' : '') + '>' + esc(b.branch.toUpperCase()) + '</option>'; }).join('') +
      '      </select></div>' +
      '      <div><label class="field-label" for="irv-total">Total (' + esc(cur) + ')</label><input id="irv-total" readonly type="text" class="form-input font-mono" style="height:36px;font-size:12px;font-weight:700;" value="' + totalReturn.toFixed(2) + '" /></div>' +
      '      <div><label class="field-label" for="irv-type">Document Type<span class="required-mark">*</span></label><select id="irv-type" class="form-input" style="height:36px;font-size:12px;"><option value="CASH"' + (rm.docType === 'CASH' ? ' selected' : '') + '>CASH</option><option value="BANK"' + (rm.docType === 'BANK' ? ' selected' : '') + '>BANK</option></select></div>' +
      '      <div style="grid-column:span 2;"><label class="field-label">Customer</label><input readonly type="text" class="form-input" style="height:36px;font-size:12px;" value="' + esc(cust.code + '-' + cust.name) + '" /></div>' +
      '      <div><label class="field-label" for="irv-bill">Bill No#</label><select id="irv-bill" class="form-input font-mono" style="height:36px;font-size:12px;"><option value="">— Select Bill No# —</option>' +
      custInvs.map(function (inv) { return '<option value="' + esc(inv.docNo) + '"' + (rm.billNo === inv.docNo ? ' selected' : '') + '>' + esc(inv.docNo) + '</option>'; }).join('') +
      '      </select></div>' +
      '    </div>' +
      '    <div style="margin-bottom:12px;"><label class="field-label" for="irv-desc">Description</label><textarea id="irv-desc" class="form-textarea" style="min-height:50px;" placeholder="Reason for invoice return / refund...">' + esc(rm.description || '') + '</textarea></div>' +
      '    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">' +
      '      <div style="display:flex;gap:8px;">' +
      '        <button type="button" id="irv-del-items" class="cust-act-btn">🗑 Delete Items</button>' +
      '        <button type="button" id="irv-add-item" class="cust-act-btn slate">+ Add Items</button>' +
      '      </div>' +
      '      <button type="button" id="irv-reset" class="cust-act-btn">↺ Reset</button>' +
      '    </div>' +
      '    <div class="data-table-wrap" style="max-height:190px;overflow:auto;">' +
      '      <table class="data-table compact" style="font-size:11px;">' +
      '        <thead><tr><th style="width:36px;text-align:center;">Sel</th><th style="text-align:left;">Package</th><th style="text-align:right;">Qty</th><th style="text-align:left;">Unit</th><th style="text-align:right;">Item Rate</th></tr></thead>' +
      '        <tbody>' +
      (rm.items.length === 0
        ? '<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--text-muted);">No data found. Click "+ Add Items" or pick a Bill No#.</td></tr>'
        : rm.items
            .map(function (it, idx) {
              return (
                '<tr>' +
                '  <td style="text-align:center;"><input type="checkbox" data-irv-chk="' + idx + '"' + (it.checked ? ' checked' : '') + ' /></td>' +
                '  <td><select data-irv-pkg="' + idx + '" class="form-input" style="height:30px;font-size:11px;">' +
                (pkgList.some(function (p) { return p.itemDescription === it.pkg; }) ? '' : '<option value="' + esc(it.pkg) + '" selected>' + esc(it.pkg) + '</option>') +
                pkgList.map(function (p) { return '<option value="' + esc(p.itemDescription) + '"' + (p.itemDescription === it.pkg ? ' selected' : '') + '>' + esc(p.itemDescription) + '</option>'; }).join('') +
                '  </select></td>' +
                '  <td style="text-align:right;"><input data-irv-qty="' + idx + '" type="number" min="1" class="form-input font-mono" style="height:30px;width:64px;font-size:11px;text-align:right;" value="' + Number(it.qty || 1) + '" /></td>' +
                '  <td><input data-irv-unit="' + idx + '" type="text" class="form-input font-mono" style="height:30px;width:76px;font-size:11px;" value="' + esc(it.unit || 'MONTH') + '" /></td>' +
                '  <td style="text-align:right;"><input data-irv-rate="' + idx + '" type="number" step="0.01" min="0" class="form-input font-mono" style="height:30px;width:96px;font-size:11px;text-align:right;" value="' + Number(it.rate || 0).toFixed(2) + '" /></td>' +
                '</tr>'
              );
            })
            .join('')) +
      '        </tbody>' +
      '      </table>' +
      '    </div>' +
      '  </div>' +
      '  <div class="modal-footer">' +
      '    <button type="button" id="irv-cancel" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
      '    <button type="button" id="irv-create" class="btn-primary" style="width:auto;height:36px;padding:0 18px;font-size:12px;">Create</button>' +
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

    const billSel = document.getElementById('irv-bill');
    if (billSel instanceof HTMLSelectElement) {
      billSel.onchange = function () {
        rm.billNo = billSel.value;
        const found = custInvs.find(function (i) { return i.docNo === rm.billNo; });
        rm.items = found ? [{ checked: false, pkg: found.pkg, qty: Number(found.qty || 1), unit: found.unit || 'MONTH', rate: Number(found.paidAmount || 0) }] : [];
        renderInvoiceReturnModal();
      };
    }

    const addBtn = document.getElementById('irv-add-item');
    if (addBtn) {
      addBtn.onclick = function () {
        const fp = pkgList[0] || { itemDescription: 'PER DAY 30', period: 1, unit: 'DAYS', rate: 30 };
        rm.items.push({ checked: false, pkg: fp.itemDescription, qty: Number(fp.period || 1), unit: fp.unit || 'MONTH', rate: Number(fp.rate || 0) });
        renderInvoiceReturnModal();
      };
    }

    const delItemsBtn = document.getElementById('irv-del-items');
    if (delItemsBtn) {
      delItemsBtn.onclick = function () {
        rm.items = rm.items.filter(function (it) { return !it.checked; });
        renderInvoiceReturnModal();
      };
    }

    const resetBtn = document.getElementById('irv-reset');
    if (resetBtn) {
      resetBtn.onclick = function () {
        rm.items = [];
        renderInvoiceReturnModal();
      };
    }

    els.secondaryModal.querySelectorAll('[data-irv-chk]').forEach(function (cb) {
      cb.onchange = function () {
        const idx = Number(cb.getAttribute('data-irv-chk'));
        if (cb instanceof HTMLInputElement && rm.items[idx]) rm.items[idx].checked = cb.checked;
      };
    });

    els.secondaryModal.querySelectorAll('[data-irv-rate]').forEach(function (inp) {
      inp.oninput = function () {
        const idx = Number(inp.getAttribute('data-irv-rate'));
        if (inp instanceof HTMLInputElement && rm.items[idx]) {
          rm.items[idx].rate = Math.max(0, Number(inp.value) || 0);
          const totEl = document.getElementById('irv-total');
          if (totEl instanceof HTMLInputElement) {
            totEl.value = rm.items.reduce(function (a, i) { return a + Number(i.rate || 0); }, 0).toFixed(2);
          }
        }
      };
    });

    els.secondaryModal.querySelectorAll('[data-irv-pkg]').forEach(function (sel) {
      sel.onchange = function () {
        const idx = Number(sel.getAttribute('data-irv-pkg'));
        if (sel instanceof HTMLSelectElement && rm.items[idx]) {
          const foundPkg = pkgList.find(function (p) { return p.itemDescription === sel.value; });
          rm.items[idx].pkg = sel.value;
          if (foundPkg) {
            rm.items[idx].unit = foundPkg.unit || 'MONTH';
            rm.items[idx].qty = Number(foundPkg.period || 1);
            rm.items[idx].rate = Number(foundPkg.rate || 0);
          }
          renderInvoiceReturnModal();
        }
      };
    });

    els.secondaryModal.querySelectorAll('[data-irv-qty]').forEach(function (inp) {
      inp.oninput = function () {
        const idx = Number(inp.getAttribute('data-irv-qty'));
        if (inp instanceof HTMLInputElement && rm.items[idx]) rm.items[idx].qty = Math.max(1, Number(inp.value) || 1);
      };
    });

    els.secondaryModal.querySelectorAll('[data-irv-unit]').forEach(function (inp) {
      inp.oninput = function () {
        const idx = Number(inp.getAttribute('data-irv-unit'));
        if (inp instanceof HTMLInputElement && rm.items[idx]) rm.items[idx].unit = inp.value;
      };
    });

    const createBtn = document.getElementById('irv-create');
    if (createBtn) {
      createBtn.onclick = function () {
        const amt = rm.items.reduce(function (a, i) { return a + Number(i.rate || 0); }, 0);
        if (amt <= 0) {
          showToast('Add an item with a return rate greater than 0.');
          return;
        }
        cust.paidAmount = Math.max(0, Number(cust.paidAmount || 0) - amt);
        if (cust.paidAmount === 0) cust.status = 'INACTIVE';
        cust.historyLog = (cust.historyLog || []).concat([
          { date: rm.date, docNo: valOf('irv-doc') || rm.docNo, type: 'INVOICE RETURN', note: valOf('irv-desc') || 'Refund / Return', amount: -amt, balanceAfter: Number(cust.balance || 0) },
        ]);
        if (cust.id) {
          commitCustomers((state.customers || []).map(function (c) { return c.id === cust.id ? Object.assign({}, cust) : c; }));
        }
        closeIrv();
        renderCustomerProfileModal();
        showToast('Invoice return created for ' + cur + ' ' + amt.toFixed(2) + '.');
      };
    }
  }

  function openActionModal(type) {
    if (type === 'customer') {
      openCustomerProfile(null);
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
        '  <p style="margin:0 0 16px;color:var(--text-secondary);">Queue automated SMS and email renewal notices for <strong>' + snap.expiringCount + ' expiring members</strong> in ' + esc(branch.branch) + '?</p>' +
        '  <div style="display:flex;justify-content:flex-end;gap:8px;">' +
        '    <button type="button" id="close-action-modal" class="btn-outline" style="padding:0 16px;">Cancel</button>' +
        '    <button type="button" id="send-reminders-btn" class="btn-primary" style="width:auto;height:36px;padding:0 16px;font-size:12px;">Send Reminders</button>' +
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
        if (state.activeNav === 'administration') renderMainViewport();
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
      const rows = filterCustomers(cfg.filter, state.drillSearch);
      const allCount = (state.customers || []).length;
      const activeCount = (state.customers || []).filter((c) => c.status === 'ACTIVE').length;
      const newCount = (state.customers || []).filter((c) => c.isNew).length;
      const inactiveCount = (state.customers || []).filter((c) => c.status === 'INACTIVE').length;

      const meta = paginateRows(rows, state.drillPage, state.drillPageSize);
      state.drillPage = meta.safePage;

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
        '    <input type="search" id="drill-search-input" class="search-input" style="width:240px;padding-left:12px;" value="' + esc(state.drillSearch) + '" placeholder="Search code#, name, mobile, trainer..." />' +
        '    <div class="seg-group" style="flex-wrap:wrap;">' +
        tabs.map((t) => '<button type="button" class="seg-btn' + (cfg.filter === t[0] ? ' active' : '') + '" data-cust-tab="' + t[0] + '">' + t[1] + '</button>').join('') +
        '    </div>' +
        '  </div>' +
        '  <div style="display:flex;gap:8px;">' +
        '    <button type="button" id="drill-export-btn" class="btn-chip">Actions / Export</button>' +
        '    <button type="button" id="drill-create-cust-btn" class="btn-primary" style="width:auto;height:32px;padding:0 14px;font-size:12px;">+ Create</button>' +
        '  </div>' +
        '</div>';

      contentHtml =
        '<div class="report-scroll-area">' +
        renderCustomersTableHtml(meta.pageRows, compactCls, 11) +
        '</div>';

      paginationHtml = renderPaginationBar(meta, state.drillPageSize, 'drill');
    } else if (cfg.type === 'invoice') {
      title = 'Invoice Report';
      const rows = (state.invoices || []).filter((inv) => {
        if (cfg.filter !== 'ALL' && inv.renewal !== cfg.filter) return false;
        if (cfg.packageFilter && !inv.pkg.toLowerCase().includes(cfg.packageFilter.toLowerCase())) return false;
        if (!q) return true;
        return inv.customerName.toLowerCase().includes(q) || inv.customerCode.toLowerCase().includes(q) || inv.docNo.toLowerCase().includes(q) || inv.invoiceNo.includes(q) || inv.pkg.toLowerCase().includes(q);
      });

      const meta = paginateRows(rows, state.drillPage, state.drillPageSize);
      state.drillPage = meta.safePage;

      const pkgSum = rows.reduce((a, r) => a + Number(r.packageAmount || 0), 0);
      const discSum = rows.reduce((a, r) => a + Number(r.discount || 0), 0);
      const paidSum = rows.reduce((a, r) => a + Number(r.paidAmount || 0), 0);
      const balSum = rows.reduce((a, r) => a + Number(r.balance || 0), 0);

      toolbarHtml =
        '<div class="modal-toolbar">' +
        '  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;font-size:12px;">' +
        '    <div style="display:flex;align-items:center;gap:12px;">' +
        [['ALL', 'All'], ['NEW', 'New Registration'], ['RENEWAL', 'Renewal']]
          .map((o) => '<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-weight:500;"><input type="radio" name="inv-mode" value="' + o[0] + '"' + (cfg.filter === o[0] ? ' checked' : '') + ' style="accent-color:#0d9488;" /><span>' + o[1] + '</span></label>')
          .join('') +
        '    </div>' +
        '    <input type="search" id="drill-search-input" class="search-input" style="width:230px;padding-left:12px;" value="' + esc(state.drillSearch) + '" placeholder="Search invoice, customer, doc#..." />' +
        '  </div>' +
        '  <div style="display:flex;align-items:center;gap:8px;font-size:11px;">' +
        '    <input type="date" id="drill-from-date" class="filter-select font-mono" value="' + esc(state.drillFromDate) + '" />' +
        '    <span style="color:var(--text-muted);">to</span>' +
        '    <input type="date" id="drill-to-date" class="filter-select font-mono" value="' + esc(state.drillToDate) + '" />' +
        '    <button type="button" id="drill-export-btn" class="btn-chip">Export</button>' +
        '    <button type="button" id="drill-create-inv-btn" class="btn-primary" style="width:auto;height:30px;padding:0 12px;font-size:11px;">+ Receipt</button>' +
        '  </div>' +
        '</div>';

      contentHtml =
        '<div class="report-scroll-area">' +
        '  <table class="data-table' + compactCls + '" style="font-size:11px;">' +
        '    <thead><tr>' +
        '      <th style="width:70px;text-align:center;">Action</th>' +
        '      <th style="text-align:left;">Date</th>' +
        '      <th style="text-align:right;">Period</th>' +
        '      <th style="text-align:left;">Customer</th>' +
        '      <th style="text-align:left;">Doc#</th>' +
        '      <th style="text-align:left;">Invoice No</th>' +
        '      <th style="text-align:left;">Transaction</th>' +
        '      <th style="text-align:center;">Type</th>' +
        '      <th style="text-align:left;">Package</th>' +
        '      <th style="text-align:left;">Start Date</th>' +
        '      <th style="text-align:left;">Expiry Date</th>' +
        '      <th style="text-align:left;">Duration</th>' +
        '      <th style="text-align:right;">Package Amt</th>' +
        '      <th style="text-align:right;">Discount</th>' +
        '      <th style="text-align:right;">Paid Amt</th>' +
        '      <th style="text-align:right;">Balance</th>' +
        '    </tr></thead>' +
        '    <tbody>' +
        (meta.pageRows.length === 0
          ? '<tr><td colspan="16" style="text-align:center;padding:28px;color:var(--text-muted);">No matching invoices for current filter.</td></tr>'
          : meta.pageRows
              .map(
                (inv) =>
                  '<tr class="clickable-row" data-drill-inv-id="' + esc(inv.id) + '">' +
                  '  <td style="text-align:center;white-space:nowrap;">' +
                  '    <button type="button" class="row-edit-btn" title="Open Invoice Receipt">' + EDIT_ICON_SVG + '</button>' +
                  '    <button type="button" class="row-edit-btn" data-drill-print-inv="' + esc(inv.id) + '" title="Receipt Print" style="color:var(--accent);">⎙</button>' +
                  '  </td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:left;">' + esc(inv.date) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:right;">' + inv.period + '</td>' +
                  '  <td style="text-align:left;font-weight:600;">' + esc(inv.customerCode + '-' + inv.customerName) + '</td>' +
                  '  <td class="font-mono" style="text-align:left;color:var(--accent);">' + esc(inv.docNo) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:left;">' + esc(inv.invoiceNo) + '</td>' +
                  '  <td style="text-align:left;">' + esc(inv.transaction) + '</td>' +
                  '  <td style="text-align:center;font-weight:600;">' + esc(inv.renewal) + '</td>' +
                  '  <td style="text-align:left;">' + esc(inv.pkg) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:left;">' + esc(inv.startDate) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:left;">' + esc(inv.expiryDate) + '</td>' +
                  '  <td style="text-align:left;">' + esc(inv.duration) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:right;">' + Number(inv.packageAmount || 0).toFixed(2) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:right;">' + Number(inv.discount || 0).toFixed(2) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:right;font-weight:600;">' + Number(inv.paidAmount || 0).toFixed(2) + '</td>' +
                  '  <td class="font-mono tabular-nums" style="text-align:right;color:' + (Number(inv.balance || 0) > 0 ? 'var(--amber)' : 'inherit') + ';">' + Number(inv.balance || 0).toFixed(2) + '</td>' +
                  '</tr>'
              )
              .join('')) +
        '    </tbody>' +
        '    <tfoot><tr style="font-weight:700;">' +
        '      <td colspan="12" style="text-align:right;">Total (' + rows.length + ' invoices)</td>' +
        '      <td class="font-mono tabular-nums" style="text-align:right;">' + pkgSum.toFixed(2) + '</td>' +
        '      <td class="font-mono tabular-nums" style="text-align:right;">' + discSum.toFixed(2) + '</td>' +
        '      <td class="font-mono tabular-nums" style="text-align:right;color:var(--accent);">' + paidSum.toFixed(2) + '</td>' +
        '      <td class="font-mono tabular-nums" style="text-align:right;color:' + (balSum > 0 ? 'var(--amber)' : 'inherit') + ';">' + balSum.toFixed(2) + '</td>' +
        '    </tr></tfoot>' +
        '  </table>' +
        '</div>';

      paginationHtml = renderPaginationBar(meta, state.drillPageSize, 'drill');
    } else if (cfg.type === 'pnl') {
      title = 'Profit & Loss Report';
      const rows = D.PNL_DATASET.filter((r) => (!q ? true : r.description.toLowerCase().includes(q) || r.docNo.toLowerCase().includes(q) || r.account.toLowerCase().includes(q)));
      const creditSum = rows.reduce((a, r) => a + r.credit, 0);
      const debitSum = rows.reduce((a, r) => a + r.debit, 0);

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
        '    <button type="button" id="drill-export-btn" class="btn-chip">Export</button>' +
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
        const meta = paginateRows(rows, state.drillPage, state.drillPageSize);
        state.drillPage = meta.safePage;

        contentHtml =
          '<div class="report-scroll-area">' +
          '  <table class="data-table' + compactCls + '" style="font-size:11px;">' +
          '    <thead><tr>' +
          '      <th style="text-align:left;">Type</th>' +
          '      <th style="text-align:left;">Class</th>' +
          '      <th style="text-align:left;">Ledger</th>' +
          '      <th style="text-align:left;">Account</th>' +
          '      <th style="text-align:left;">Doc#</th>' +
          '      <th style="text-align:left;">Date</th>' +
          '      <th style="text-align:left;">Description</th>' +
          '      <th style="text-align:right;">Debit</th>' +
          '      <th style="text-align:right;">Credit</th>' +
          '    </tr></thead>' +
          '    <tbody>' +
          (meta.pageRows.length === 0
            ? '<tr><td colspan="9" style="text-align:center;padding:28px;color:var(--text-muted);">No matching ledger entries for current filter.</td></tr>'
            : meta.pageRows
                .map(
                  (r) =>
                    '<tr>' +
                    '  <td class="font-mono" style="text-align:left;">' + esc(r.type) + '</td>' +
                    '  <td style="text-align:left;">' + esc(r.cls) + '</td>' +
                    '  <td style="text-align:left;">' + esc(r.ledger) + '</td>' +
                    '  <td class="font-mono" style="text-align:left;">' + esc(r.account) + '</td>' +
                    '  <td class="font-mono" style="text-align:left;color:var(--accent);">' + esc(r.docNo) + '</td>' +
                    '  <td class="font-mono tabular-nums" style="text-align:left;">' + esc(r.date) + '</td>' +
                    '  <td style="text-align:left;font-weight:500;">' + esc(r.description) + '</td>' +
                    '  <td class="font-mono tabular-nums" style="text-align:right;">' + r.debit.toFixed(2) + '</td>' +
                    '  <td class="font-mono tabular-nums" style="text-align:right;font-weight:600;">' + r.credit.toFixed(2) + '</td>' +
                    '</tr>'
                )
                .join('')) +
          '    </tbody>' +
          '    <tfoot><tr style="font-weight:700;"><td colspan="7" style="text-align:right;">Total (' + rows.length + ' entries)</td><td class="font-mono tabular-nums" style="text-align:right;">' + debitSum.toFixed(2) + '</td><td class="font-mono tabular-nums" style="text-align:right;color:var(--accent);">' + creditSum.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</td></tr></tfoot>' +
          '  </table>' +
          '</div>';

        paginationHtml = renderPaginationBar(meta, state.drillPageSize, 'drill');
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

    bindPaginationControls(
      els.drilldownModal,
      'drill',
      function (nextPage) {
        state.drillPage = nextPage;
        renderDrilldownModal();
      },
      function (nextSize) {
        state.drillPageSize = nextSize;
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

  if (els.menuProfileBtn) {
    els.menuProfileBtn.onclick = function () {
      if (els.profileDropdown) els.profileDropdown.classList.add('hidden');
      openActionModal('profile');
    };
  }

  if (els.menuAdminBtn) {
    els.menuAdminBtn.onclick = function () {
      if (els.profileDropdown) els.profileDropdown.classList.add('hidden');
      state.activeNav = 'administration';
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
