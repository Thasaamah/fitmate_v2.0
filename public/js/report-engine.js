(function (global) {
  const STORAGE_KEY = 'nexilo-fitmate-private-reports-v1';

  const OPERATORS = [
    { id: 'contains', label: 'Contains', needsVal: true },
    { id: 'not_contains', label: 'Does not contain', needsVal: true },
    { id: 'equals', label: 'Equals (=)', needsVal: true },
    { id: 'not_equals', label: 'Not equals (≠)', needsVal: true },
    { id: 'starts_with', label: 'Starts with', needsVal: true },
    { id: 'gt', label: 'Greater than (>)', needsVal: true },
    { id: 'gte', label: 'Greater or equal (≥)', needsVal: true },
    { id: 'lt', label: 'Less than (<)', needsVal: true },
    { id: 'lte', label: 'Less or equal (≤)', needsVal: true },
    { id: 'between', label: 'Between', needsVal: true, needsVal2: true },
    { id: 'is_empty', label: 'Is empty', needsVal: false },
    { id: 'is_not_empty', label: 'Is not empty', needsVal: false },
  ];

  const HIGHLIGHT_COLORS = [
    { id: 'crimson', label: 'Crimson Alert', swatch: '#dc2626' },
    { id: 'amber', label: 'Amber Warning', swatch: '#d97706' },
    { id: 'emerald', label: 'Emerald Success', swatch: '#059669' },
    { id: 'blue', label: 'Ocean Blue', swatch: '#2563eb' },
    { id: 'violet', label: 'Violet Accent', swatch: '#7c3aed' },
    { id: 'teal', label: 'Teal Highlight', swatch: '#0d9488' },
  ];

  const MONTHS = {
    jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
    jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseNumeric(raw) {
    if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null;
    const s = String(raw == null ? '' : raw).trim();
    if (!s || s === '—' || s === 'N/A' || s === '-') return null;
    // Do not treat dates like 13-DEC-2026 or codes like EG-09467 or BT-0010 as numbers
    if (/[a-zA-Z]{2,}/.test(s.replace(/\b(QAR|USD|AED|SAR|Days?|Sessions?|%)\b/gi, ''))) {
      return null;
    }
    const cleaned = s
      .replace(/\b(QAR|USD|AED|SAR|Days?|Sessions?)\b/gi, '')
      .replace(/[,%\s]/g, '');
    if (!cleaned || !/^-?\d+(\.\d+)?$/.test(cleaned)) return null;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : null;
  }

  function parseDateMs(raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s) return null;
    let m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    m = s.match(/^(\d{1,2})[\s-]([A-Za-z]{3})[\s-](\d{4})$/);
    if (m) {
      const mo = MONTHS[m[2].toLowerCase()];
      if (mo !== undefined) return Date.UTC(Number(m[3]), mo, Number(m[1]));
    }
    return null;
  }

  function compareValues(a, b) {
    const da = parseDateMs(a);
    const db = parseDateMs(b);
    if (da !== null && db !== null) return da - db;
    const na = parseNumeric(a);
    const nb = parseNumeric(b);
    if (na !== null && nb !== null) return na - nb;
    return String(a == null ? '' : a).localeCompare(String(b == null ? '' : b), undefined, {
      numeric: true,
      sensitivity: 'base',
    });
  }

  function matchCondition(cellVal, op, rawVal, rawVal2, valueList) {
    const s = String(cellVal == null ? '' : cellVal).trim();
    const sl = s.toLowerCase();
    const v = String(rawVal == null ? '' : rawVal).trim();
    const vl = v.toLowerCase();

    if (op === 'in_list') {
      if (!Array.isArray(valueList) || valueList.length === 0) return true;
      return valueList.indexOf(s) !== -1;
    }
    if (op === 'is_empty') return s === '' || s === '—' || s === 'N/A';
    if (op === 'is_not_empty') return s !== '' && s !== '—' && s !== 'N/A';
    if (!v && op !== 'between') return true;

    switch (op) {
      case 'contains':
        return sl.includes(vl);
      case 'not_contains':
        return !sl.includes(vl);
      case 'starts_with':
        return sl.startsWith(vl);
      case 'equals': {
        const na = parseNumeric(s);
        const nb = parseNumeric(v);
        if (na !== null && nb !== null) return na === nb;
        const da = parseDateMs(s);
        const db = parseDateMs(v);
        if (da !== null && db !== null) return da === db;
        return sl === vl;
      }
      case 'not_equals': {
        const na = parseNumeric(s);
        const nb = parseNumeric(v);
        if (na !== null && nb !== null) return na !== nb;
        return sl !== vl;
      }
      case 'gt':
      case 'gte':
      case 'lt':
      case 'lte': {
        const da = parseDateMs(s);
        const db = parseDateMs(v);
        if (da !== null && db !== null) {
          if (op === 'gt') return da > db;
          if (op === 'gte') return da >= db;
          if (op === 'lt') return da < db;
          return da <= db;
        }
        const na = parseNumeric(s);
        const nb = parseNumeric(v);
        if (na === null || nb === null) {
          const cmp = sl.localeCompare(vl);
          if (op === 'gt') return cmp > 0;
          if (op === 'gte') return cmp >= 0;
          if (op === 'lt') return cmp < 0;
          return cmp <= 0;
        }
        if (op === 'gt') return na > nb;
        if (op === 'gte') return na >= nb;
        if (op === 'lt') return na < nb;
        return na <= nb;
      }
      case 'between': {
        const v2 = String(rawVal2 == null ? '' : rawVal2).trim();
        if (!v && !v2) return true;
        const da = parseDateMs(s);
        const d1 = parseDateMs(v);
        const d2 = parseDateMs(v2);
        if (da !== null && (d1 !== null || d2 !== null)) {
          if (d1 !== null && da < d1) return false;
          if (d2 !== null && da > d2) return false;
          return true;
        }
        const na = parseNumeric(s);
        const n1 = parseNumeric(v);
        const n2 = parseNumeric(v2);
        if (na !== null && (n1 !== null || n2 !== null)) {
          if (n1 !== null && na < n1) return false;
          if (n2 !== null && na > n2) return false;
          return true;
        }
        if (v && sl < vl) return false;
        if (v2 && sl > v2.toLowerCase()) return false;
        return true;
      }
      default:
        return sl.includes(vl);
    }
  }

  function createDefaultConfig(columns, defaultPageSize) {
    return {
      visibleColumns: (columns || []).map((c) => c.key),
      columnFilters: {}, // { [colKey]: { enabled: true, op: 'contains', val: '', val2: '', values: null } }
      advancedFilterMode: 'AND',
      advancedFilters: [], // [{ id, enabled, column, op, val, val2 }]
      sorts: [], // [{ column, dir: 'asc'|'desc' }]
      highlights: [], // [{ id, enabled, name, scope: 'row'|'cell', color, column, op, val, val2 }]
      showInlineColumnFilters: true,
      pageSize: defaultPageSize || 10,
    };
  }

  function cloneConfig(cfg, columns) {
    const base = createDefaultConfig(columns);
    if (!cfg) return base;
    const validKeys = new Set((columns || []).map((c) => c.key));
    const vis = Array.isArray(cfg.visibleColumns)
      ? cfg.visibleColumns.filter((k) => validKeys.has(k))
      : base.visibleColumns;
    return {
      visibleColumns: vis.length ? vis : base.visibleColumns,
      columnFilters: JSON.parse(JSON.stringify(cfg.columnFilters || {})),
      advancedFilterMode: cfg.advancedFilterMode === 'OR' ? 'OR' : 'AND',
      advancedFilters: JSON.parse(JSON.stringify(Array.isArray(cfg.advancedFilters) ? cfg.advancedFilters : [])),
      sorts: JSON.parse(JSON.stringify(Array.isArray(cfg.sorts) ? cfg.sorts : [])),
      highlights: JSON.parse(JSON.stringify(Array.isArray(cfg.highlights) ? cfg.highlights : [])),
      showInlineColumnFilters: cfg.showInlineColumnFilters !== false,
      pageSize: Number(cfg.pageSize) || 10,
    };
  }

  function loadAllSavedReports() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return [];
  }

  function persistAllSavedReports(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage error
    }
    return list;
  }

  function getPrivateReports(ownerEmail, baseKey) {
    const all = loadAllSavedReports();
    const em = String(ownerEmail || '').toLowerCase();
    return all.filter((r) => {
      if (em && String(r.ownerEmail || '').toLowerCase() !== em) return false;
      if (baseKey && r.baseKey !== baseKey) return false;
      return true;
    });
  }

  function savePrivateReport(reportObj) {
    const all = loadAllSavedReports();
    const now = new Date().toISOString();
    const idx = all.findIndex((r) => r.id === reportObj.id);
    const saved = Object.assign({}, reportObj, {
      updatedAt: now,
      createdAt: reportObj.createdAt || now,
    });
    if (idx >= 0) {
      all[idx] = saved;
    } else {
      all.unshift(saved);
    }
    persistAllSavedReports(all);
    return saved;
  }

  function deletePrivateReport(id) {
    const all = loadAllSavedReports().filter((r) => r.id !== id);
    persistAllSavedReports(all);
    return all;
  }

  function getDistinctValues(rows, colKey) {
    const counts = new Map();
    (rows || []).forEach((row) => {
      const v = String(row[colKey] == null ? '' : row[colKey]).trim();
      counts.set(v, (counts.get(v) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => compareValues(a.value, b.value));
  }

  function applyReportConfig(rows, columns, config, globalSearch) {
    const cfg = config || createDefaultConfig(columns);
    const colKeys = (columns || []).map((c) => c.key);
    const q = String(globalSearch || '').trim().toLowerCase();

    const activeColFilters = Object.entries(cfg.columnFilters || {}).filter(([, f]) => {
      if (!f || f.enabled === false) return false;
      if (f.op === 'is_empty' || f.op === 'is_not_empty') return true;
      if (Array.isArray(f.values) && f.values.length > 0) return true;
      return String(f.val || '').trim() !== '' || String(f.val2 || '').trim() !== '';
    });

    const activeAdvFilters = (cfg.advancedFilters || []).filter((f) => {
      if (!f || f.enabled === false) return false;
      if (f.op === 'is_empty' || f.op === 'is_not_empty') return true;
      return String(f.val || '').trim() !== '' || String(f.val2 || '').trim() !== '';
    });

    let result = (rows || []).filter((row) => {
      if (q) {
        const hit = colKeys.some((k) => String(row[k] == null ? '' : row[k]).toLowerCase().includes(q));
        if (!hit) return false;
      }

      for (let i = 0; i < activeColFilters.length; i++) {
        const [colKey, cf] = activeColFilters[i];
        const cellVal = row[colKey];
        if (Array.isArray(cf.values) && cf.values.length > 0) {
          if (!matchCondition(cellVal, 'in_list', '', '', cf.values)) return false;
        }
        const hasTextFilter =
          cf.op === 'is_empty' ||
          cf.op === 'is_not_empty' ||
          String(cf.val || '').trim() !== '' ||
          String(cf.val2 || '').trim() !== '';
        if (hasTextFilter) {
          if (!matchCondition(cellVal, cf.op || 'contains', cf.val, cf.val2)) return false;
        }
      }

      if (activeAdvFilters.length > 0) {
        if (cfg.advancedFilterMode === 'OR') {
          const anyPass = activeAdvFilters.some((af) =>
            matchCondition(row[af.column], af.op, af.val, af.val2)
          );
          if (!anyPass) return false;
        } else {
          const allPass = activeAdvFilters.every((af) =>
            matchCondition(row[af.column], af.op, af.val, af.val2)
          );
          if (!allPass) return false;
        }
      }

      return true;
    });

    const activeSorts = (cfg.sorts || []).filter((s) => s && s.column);
    if (activeSorts.length > 0) {
      result = result.slice().sort((a, b) => {
        for (let i = 0; i < activeSorts.length; i++) {
          const s = activeSorts[i];
          const cmp = compareValues(a[s.column], b[s.column]);
          if (cmp !== 0) return s.dir === 'desc' ? -cmp : cmp;
        }
        return 0;
      });
    }

    return result;
  }

  function evaluateRowHighlights(row, cfg) {
    const rules = ((cfg && cfg.highlights) || []).filter((h) => h && h.enabled !== false && h.column);
    let rowColor = '';
    let rowRuleTitle = '';
    const cellColors = {};
    const cellTitles = {};

    for (let i = 0; i < rules.length; i++) {
      const rule = rules[i];
      const matched = matchCondition(row[rule.column], rule.op || 'equals', rule.val, rule.val2);
      if (matched) {
        const label = rule.name || (rule.column + ' ' + (rule.op || '=') + ' ' + (rule.val || ''));
        if (rule.scope === 'cell') {
          cellColors[rule.column] = rule.color || 'amber';
          cellTitles[rule.column] = label;
        } else {
          rowColor = rule.color || 'amber';
          rowRuleTitle = label;
        }
      }
    }
    return { rowColor, rowRuleTitle, cellColors, cellTitles };
  }

  function getVisibleColumnDefs(columns, cfg) {
    const map = new Map((columns || []).map((c) => [c.key, c]));
    const vis = (cfg && Array.isArray(cfg.visibleColumns) ? cfg.visibleColumns : [])
      .map((k) => map.get(k))
      .filter(Boolean);
    return vis.length > 0 ? vis : (columns || []);
  }

  function isColumnFilterActive(f) {
    if (!f || f.enabled === false) return false;
    if (f.op === 'is_empty' || f.op === 'is_not_empty') return true;
    if (Array.isArray(f.values) && f.values.length > 0) return true;
    return String(f.val || '').trim() !== '' || String(f.val2 || '').trim() !== '';
  }

  function buildActiveRulesChipsHtml(columns, cfg) {
    const colMap = new Map((columns || []).map((c) => [c.key, c.label]));
    const chips = [];

    Object.entries(cfg.columnFilters || {}).forEach(([colKey, f]) => {
      if (!f) return;
      const hasChecklist = Array.isArray(f.values) && f.values.length > 0;
      const hasVal =
        f.op === 'is_empty' ||
        f.op === 'is_not_empty' ||
        String(f.val || '').trim() !== '' ||
        String(f.val2 || '').trim() !== '';
      if (!hasChecklist && !hasVal) return;

      const colName = colMap.get(colKey) || colKey;
      const opObj = OPERATORS.find((o) => o.id === f.op);
      let desc = '';
      if (hasChecklist) {
        desc = 'in (' + f.values.slice(0, 2).join(', ') + (f.values.length > 2 ? ' +' + (f.values.length - 2) : '') + ')';
      } else if (f.op === 'between') {
        desc = 'between ' + (f.val || '...') + ' and ' + (f.val2 || '...');
      } else if (opObj && !opObj.needsVal) {
        desc = opObj.label.toLowerCase();
      } else {
        desc = (opObj ? opObj.label : f.op) + ' "' + f.val + '"';
      }

      chips.push(
        '<div class="rpt-rule-chip' + (f.enabled === false ? ' disabled' : '') + '">' +
        '  <input type="checkbox" class="rpt-chip-chk" data-rpt-toggle-colfilter="' + esc(colKey) + '"' + (f.enabled !== false ? ' checked' : '') + ' title="Enable/disable filter" />' +
        '  <button type="button" class="rpt-chip-label" data-rpt-edit-colfilter="' + esc(colKey) + '">' +
        '    <strong>' + esc(colName) + '</strong> ' + esc(desc) +
        '  </button>' +
        '  <button type="button" class="rpt-chip-x" data-rpt-remove-colfilter="' + esc(colKey) + '" title="Remove filter">✕</button>' +
        '</div>'
      );
    });

    (cfg.advancedFilters || []).forEach((af, idx) => {
      if (!af) return;
      const colName = colMap.get(af.column) || af.column;
      const opObj = OPERATORS.find((o) => o.id === af.op);
      const desc =
        af.op === 'between'
          ? 'between ' + (af.val || '...') + ' & ' + (af.val2 || '...')
          : opObj && !opObj.needsVal
          ? opObj.label.toLowerCase()
          : (opObj ? opObj.label : af.op) + ' "' + (af.val || '') + '"';
      chips.push(
        '<div class="rpt-rule-chip adv' + (af.enabled === false ? ' disabled' : '') + '">' +
        '  <input type="checkbox" class="rpt-chip-chk" data-rpt-toggle-adv="' + esc(af.id) + '"' + (af.enabled !== false ? ' checked' : '') + ' title="Enable/disable rule" />' +
        '  <button type="button" class="rpt-chip-label" data-rpt-open-modal="filter">' +
        (idx > 0 ? '<span class="rpt-logic-tag">' + esc(cfg.advancedFilterMode) + '</span> ' : '') +
        '    <strong>' + esc(colName) + '</strong> ' + esc(desc) +
        '  </button>' +
        '  <button type="button" class="rpt-chip-x" data-rpt-remove-adv="' + esc(af.id) + '" title="Remove rule">✕</button>' +
        '</div>'
      );
    });

    (cfg.sorts || []).forEach((s, idx) => {
      if (!s || !s.column) return;
      const colName = colMap.get(s.column) || s.column;
      chips.push(
        '<div class="rpt-rule-chip sort">' +
        '  <button type="button" class="rpt-chip-label" data-rpt-open-modal="sort">' +
        '    Sort' + (idx > 0 ? ' #' + (idx + 1) : '') + ': <strong>' + esc(colName) + '</strong> ' + (s.dir === 'desc' ? '↓' : '↑') +
        '  </button>' +
        '  <button type="button" class="rpt-chip-x" data-rpt-remove-sort="' + esc(s.column) + '" title="Remove sort">✕</button>' +
        '</div>'
      );
    });

    (cfg.highlights || []).forEach((h) => {
      if (!h) return;
      const colName = colMap.get(h.column) || h.column;
      const colorMeta = HIGHLIGHT_COLORS.find((c) => c.id === h.color) || HIGHLIGHT_COLORS[1];
      const title = h.name || (colName + ' ' + (h.op || '=') + ' ' + (h.val || ''));
      chips.push(
        '<div class="rpt-rule-chip highlight' + (h.enabled === false ? ' disabled' : '') + '">' +
        '  <input type="checkbox" class="rpt-chip-chk" data-rpt-toggle-hl="' + esc(h.id) + '"' + (h.enabled !== false ? ' checked' : '') + ' title="Enable/disable highlight" />' +
        '  <span class="rpt-hl-swatch" style="background:' + colorMeta.swatch + ';"></span>' +
        '  <button type="button" class="rpt-chip-label" data-rpt-open-modal="highlight">' +
        '    Highlight (' + (h.scope === 'cell' ? 'Cell' : 'Row') + '): <strong>' + esc(title) + '</strong>' +
        '  </button>' +
        '  <button type="button" class="rpt-chip-x" data-rpt-remove-hl="' + esc(h.id) + '" title="Remove highlight">✕</button>' +
        '</div>'
      );
    });

    if (chips.length === 0) return '';
    return (
      '<div class="rpt-rules-strip">' +
      '  <div class="rpt-rules-list">' + chips.join('') + '</div>' +
      '  <button type="button" class="rpt-clear-all-btn" data-rpt-clear-all="1">Clear all rules</button>' +
      '</div>'
    );
  }

  function exportReportCsv(visibleCols, processedRows, filename) {
    const header = visibleCols.map((c) => '"' + String(c.label).replace(/"/g, '""') + '"').join(',');
    const lines = processedRows.map((row) =>
      visibleCols
        .map((c) => '"' + String(row[c.key] == null ? '' : row[c.key]).replace(/"/g, '""') + '"')
        .join(',')
    );
    const csv = [header].concat(lines).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'fitmate-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function countActiveFilters(cfg) {
    if (!cfg) return 0;
    const cf = Object.values(cfg.columnFilters || {}).filter(isColumnFilterActive).length;
    const af = (cfg.advancedFilters || []).filter((f) => f && f.enabled !== false).length;
    return cf + af;
  }

  function countActiveHighlights(cfg) {
    if (!cfg) return 0;
    return (cfg.highlights || []).filter((h) => h && h.enabled !== false).length;
  }

  global.FitmateReportEngine = {
    OPERATORS,
    HIGHLIGHT_COLORS,
    parseNumeric,
    parseDateMs,
    compareValues,
    matchCondition,
    createDefaultConfig,
    cloneConfig,
    getPrivateReports,
    loadAllSavedReports,
    savePrivateReport,
    deletePrivateReport,
    getDistinctValues,
    applyReportConfig,
    evaluateRowHighlights,
    getVisibleColumnDefs,
    isColumnFilterActive,
    buildActiveRulesChipsHtml,
    exportReportCsv,
    countActiveFilters,
    countActiveHighlights,
  };
})(window);
