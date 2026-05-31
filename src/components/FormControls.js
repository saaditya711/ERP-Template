import React, { useState, useEffect, useRef, useCallback } from 'react';

// ─── 1. TextBox ───────────────────────────────────────────────────────────────
export function TextBox({
  label, name, value, onChange, placeholder = '', required = false,
  disabled = false, hint, error, type = 'text', maxLength,
  prefix, suffix, autoFocus, readOnly
}) {
  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}{required && <span className="req">*</span>}
        </label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {prefix && (
          <span style={{ position: 'absolute', left: 10, color: 'var(--text-3)', fontSize: 13, zIndex: 1, pointerEvents: 'none' }}>
            {prefix}
          </span>
        )}
        <input
          className={`input${error ? ' error' : ''}`}
          type={type} name={name} value={value ?? ''}
          onChange={e => onChange && onChange(e.target.value, name)}
          placeholder={placeholder} disabled={disabled} readOnly={readOnly}
          maxLength={maxLength} autoFocus={autoFocus}
          style={{ paddingLeft: prefix ? 30 : 12, paddingRight: suffix ? 30 : 12 }}
        />
        {suffix && (
          <span style={{ position: 'absolute', right: 10, color: 'var(--text-3)', fontSize: 13, pointerEvents: 'none' }}>
            {suffix}
          </span>
        )}
      </div>
      {error && <span className="form-error">⚠ {error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
}

// ─── 2. NumberField ───────────────────────────────────────────────────────────
export function NumberField({
  label, name, value, onChange, min, max, step = 1,
  required = false, disabled = false, hint, error, prefix, format
}) {
  const inc = () => {
    const n = (parseFloat(value) || 0) + step;
    if (max === undefined || n <= max) onChange && onChange(n, name);
  };
  const dec = () => {
    const n = (parseFloat(value) || 0) - step;
    if (min === undefined || n >= min) onChange && onChange(n, name);
  };

  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}{required && <span className="req">*</span>}
        </label>
      )}
      <div className="number-wrap">
        {prefix && (
          <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)', fontSize: 13, zIndex: 1, pointerEvents: 'none' }}>
            {prefix}
          </span>
        )}
        <input
          className={`input${error ? ' error' : ''}`}
          type="number" name={name}
          value={format ? format(value) : (value ?? '')}
          onChange={e => onChange && onChange(e.target.value, name)}
          min={min} max={max} step={step} disabled={disabled}
          style={{ paddingLeft: prefix ? 30 : 12 }}
        />
        <div className="number-spin">
          <button className="spin-btn" type="button" onClick={inc} disabled={disabled || (max !== undefined && value >= max)}>▲</button>
          <button className="spin-btn" type="button" onClick={dec} disabled={disabled || (min !== undefined && value <= min)}>▼</button>
        </div>
      </div>
      {error && <span className="form-error">⚠ {error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
}

// ─── 3. AutoComplete ──────────────────────────────────────────────────────────
// source: array of {value, label}  OR  async (query) => [{value, label}]
export function AutoComplete({
  label, name, value, onChange, placeholder = 'Type to search...',
  source, required = false, disabled = false, hint, error, minChars = 1
}) {
  const [query, setQuery]           = useState(value?.label || '');
  const [results, setResults]       = useState([]);
  const [open, setOpen]             = useState(false);
  const [loading, setLoading]       = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const ref = useRef();

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const search = useCallback(async (q) => {
    if (q.length < minChars) { setResults([]); setOpen(false); return; }
    setLoading(true);
    try {
      const data = typeof source === 'function'
        ? await source(q)
        : (source || []).filter(s => s.label.toLowerCase().includes(q.toLowerCase()));
      setResults(data);
      setOpen(true);
    } finally {
      setLoading(false);
    }
  }, [source, minChars]);

  useEffect(() => {
    const t = setTimeout(() => search(query), 250);
    return () => clearTimeout(t);
  }, [query, search]);

  const select = item => {
    setQuery(item.label);
    onChange && onChange(item, name);
    setOpen(false);
    setResults([]);
    setHighlighted(-1);
  };

  const handleKey = e => {
    if (e.key === 'ArrowDown') setHighlighted(h => Math.min(h + 1, results.length - 1));
    if (e.key === 'ArrowUp')   setHighlighted(h => Math.max(h - 1, 0));
    if (e.key === 'Enter' && highlighted >= 0) select(results[highlighted]);
    if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}{required && <span className="req">*</span>}
        </label>
      )}
      <div className="autocomplete-wrap" ref={ref}>
        <input
          className={`input${error ? ' error' : ''}`}
          value={query}
          onChange={e => { setQuery(e.target.value); if (!e.target.value) onChange && onChange(null, name); }}
          onFocus={() => query.length >= minChars && results.length && setOpen(true)}
          onKeyDown={handleKey}
          placeholder={placeholder} disabled={disabled}
        />
        {loading && (
          <div style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)' }}>
            <div className="loading-dots">
              <div className="loading-dot" /><div className="loading-dot" /><div className="loading-dot" />
            </div>
          </div>
        )}
        {open && (
          <div className="dropdown-list">
            {results.length === 0
              ? <div className="dropdown-empty">No results found</div>
              : results.map((r, i) => (
                <div
                  key={r.value}
                  className={`dropdown-item${i === highlighted ? ' highlighted' : ''}${value?.value === r.value ? ' selected' : ''}`}
                  onMouseDown={() => select(r)}
                >
                  <span>{r.label}</span>
                  {value?.value === r.value && <span style={{ color: 'var(--primary)', fontSize: 12 }}>✓</span>}
                </div>
              ))
            }
          </div>
        )}
      </div>
      {error && <span className="form-error">⚠ {error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
}

// ─── 4. SelectField (searchable + multi-select) ───────────────────────────────
export function SelectField({
  label, name, value, onChange, options = [],
  placeholder = 'Select...', required = false, disabled = false,
  multi = false, searchable = true, clearable = true, hint, error
}) {
  const [open, setOpen]     = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef();

  useEffect(() => {
    const handler = e => {
      if (ref.current && !ref.current.contains(e.target)) { setOpen(false); setSearch(''); }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filtered    = options.filter(o => o.label.toLowerCase().includes(search.toLowerCase()));
  const isSelected  = v => multi ? (value || []).some(s => s.value === v) : value?.value === v;
  const hasValue    = multi ? (value || []).length > 0 : !!value;

  const toggle = opt => {
    if (multi) {
      const cur  = value || [];
      const next = isSelected(opt.value) ? cur.filter(s => s.value !== opt.value) : [...cur, opt];
      onChange && onChange(next, name);
    } else {
      onChange && onChange(opt, name);
      setOpen(false);
      setSearch('');
    }
  };

  const remove = (e, v) => {
    e.stopPropagation();
    if (multi) onChange && onChange((value || []).filter(s => s.value !== v), name);
    else       onChange && onChange(null, name);
  };

  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}{required && <span className="req">*</span>}
        </label>
      )}
      <div ref={ref} style={{ position: 'relative' }}>
        <div
          className={`select-control${open ? ' open' : ''}${error ? ' error' : ''}`}
          onClick={() => !disabled && setOpen(o => !o)}
        >
          {!hasValue && <span className="select-placeholder">{placeholder}</span>}
          {multi && (value || []).map(v => (
            <span key={v.value} className="tag">
              {v.label}
              <span className="tag-remove" onMouseDown={e => remove(e, v.value)}>×</span>
            </span>
          ))}
          {!multi && value && <span className="select-value">{value.label}</span>}
          {clearable && hasValue && (
            <span
              className="tag-remove"
              style={{ marginLeft: 'auto', marginRight: 22 }}
              onMouseDown={e => { e.stopPropagation(); onChange && onChange(multi ? [] : null, name); }}
            >×</span>
          )}
          <span className="select-arrow">{open ? '▲' : '▼'}</span>
        </div>

        {open && (
          <div className="dropdown-list">
            {searchable && (
              <div style={{ padding: '8px 8px 4px' }}>
                <input
                  className="select-search"
                  placeholder="Search..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  onMouseDown={e => e.stopPropagation()}
                  autoFocus
                />
              </div>
            )}
            {filtered.length === 0
              ? <div className="dropdown-empty">No options</div>
              : filtered.map(o => (
                <div
                  key={o.value}
                  className={`dropdown-item${isSelected(o.value) ? ' selected' : ''}`}
                  onMouseDown={() => toggle(o)}
                >
                  <span>{o.label}</span>
                  {isSelected(o.value) && <span style={{ color: 'var(--primary)', fontSize: 12 }}>✓</span>}
                </div>
              ))
            }
          </div>
        )}
      </div>
      {error && <span className="form-error">⚠ {error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
}

// ─── 5. CheckBox ──────────────────────────────────────────────────────────────
export function CheckBox({ label, name, checked, onChange, disabled, hint, error, indeterminate }) {
  return (
    <div className="form-group">
      <div className={`check-item${disabled ? ' disabled' : ''}`} onClick={() => !disabled && onChange && onChange(!checked, name)}>
        <div className={`check-box${checked ? ' checked' : ''}${indeterminate ? ' indeterminate' : ''}`}>
          {indeterminate && <span className="check-checkmark">—</span>}
          {!indeterminate && checked && <span className="check-checkmark">✓</span>}
        </div>
        <span>{label}</span>
      </div>
      {error && <span className="form-error">⚠ {error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
}

// ─── 6. RadioButton ───────────────────────────────────────────────────────────
export function RadioButton({ label, name, value, checked, onChange, disabled }) {
  return (
    <div className={`check-item${disabled ? ' disabled' : ''}`} onClick={() => !disabled && onChange && onChange(value, name)}>
      <div className={`radio-dot${checked ? ' checked' : ''}`} />
      <span>{label}</span>
    </div>
  );
}

// ─── 6b. CheckboxList ─────────────────────────────────────────────────────────
export function CheckboxList({ label, name, value = [], onChange, options = [], layout = 'vertical', required, hint, error }) {
  const toggle = v => {
    const next = value.includes(v) ? value.filter(x => x !== v) : [...value, v];
    onChange && onChange(next, name);
  };
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}{required && <span className="req">*</span>}</label>}
      <div className={`check-list${layout === 'horizontal' ? ' horizontal' : ''}`}>
        {options.map(o => (
          <div key={o.value} className="check-item" onClick={() => toggle(o.value)}>
            <div className={`check-box${value.includes(o.value) ? ' checked' : ''}`}>
              {value.includes(o.value) && <span className="check-checkmark">✓</span>}
            </div>
            <span>{o.label}</span>
          </div>
        ))}
      </div>
      {error && <span className="form-error">⚠ {error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
}

// ─── 6c. RadioList ────────────────────────────────────────────────────────────
export function RadioList({ label, name, value, onChange, options = [], layout = 'vertical', required, hint, error }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}{required && <span className="req">*</span>}</label>}
      <div className={`check-list${layout === 'horizontal' ? ' horizontal' : ''}`}>
        {options.map(o => (
          <RadioButton key={o.value} label={o.label} name={name} value={o.value}
            checked={value === o.value} onChange={onChange} />
        ))}
      </div>
      {error && <span className="form-error">⚠ {error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
}

// ─── Toggle ───────────────────────────────────────────────────────────────────
export function Toggle({ label, name, checked, onChange, disabled }) {
  return (
    <div className="toggle-wrap" onClick={() => !disabled && onChange && onChange(!checked, name)}>
      <div className={`toggle-track${checked ? ' on' : ''}`}>
        <div className="toggle-thumb" />
      </div>
      {label && <span style={{ fontSize: 13.5, color: 'var(--text-2)' }}>{label}</span>}
    </div>
  );
}

// ─── 7. DataTable ─────────────────────────────────────────────────────────────
// Props:
//   columns        [{key, title, width, sortable, filterable, render}]
//   data           array of row objects (must have .id)
//   serverSide     bool — if true, sorting/filtering/paging is done by caller
//   onFetch        ({page, pageSize, sort, filters}) => void  (used with serverSide)
//   totalCount     total records count (used with serverSide)
//   selectable     bool
//   onSelectionChange (ids[]) => void
//   actions        (row) => JSX
export function DataTable({
  columns = [], data = [], loading = false,
  selectable = true, onSelectionChange,
  serverSide = false, totalCount,
  onFetch, pageSize: initPageSize = 10,
  actions, caption
}) {
  const [page, setPage]       = useState(1);
  const [pageSize]            = useState(initPageSize);
  const [sort, setSort]       = useState({ col: null, dir: 'asc' });
  const [filters, setFilters] = useState({});
  const [selected, setSelected] = useState(new Set());
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (serverSide && onFetch) onFetch({ page, pageSize, sort, filters });
  }, [page, pageSize, sort, filters, serverSide, onFetch]); // eslint-disable-line

  const filtered = serverSide ? data : data.filter(row =>
    columns.every(col => {
      const v = filters[col.key];
      if (!v) return true;
      return String(row[col.key] ?? '').toLowerCase().includes(v.toLowerCase());
    })
  );

  const sorted = (() => {
    if (serverSide || !sort.col) return filtered;
    return [...filtered].sort((a, b) => {
      const [va, vb] = [a[sort.col], b[sort.col]];
      const cmp = va < vb ? -1 : va > vb ? 1 : 0;
      return sort.dir === 'asc' ? cmp : -cmp;
    });
  })();

  const total = serverSide ? (totalCount || 0) : sorted.length;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const paged = serverSide ? sorted : sorted.slice((page - 1) * pageSize, page * pageSize);

  const toggleSort = col => {
    setSort(s => s.col === col ? { col, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { col, dir: 'asc' });
    setPage(1);
  };

  const toggleRow = id => {
    setSelected(s => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      onSelectionChange && onSelectionChange(Array.from(next));
      return next;
    });
  };

  const toggleAll = () => {
    const ids = paged.map(r => r.id);
    const allSel = ids.every(id => selected.has(id));
    setSelected(s => {
      const next = new Set(s);
      allSel ? ids.forEach(id => next.delete(id)) : ids.forEach(id => next.add(id));
      onSelectionChange && onSelectionChange(Array.from(next));
      return next;
    });
  };

  const allSelected  = paged.length > 0 && paged.every(r => selected.has(r.id));
  const someSelected = paged.some(r => selected.has(r.id)) && !allSelected;

  const pageNumbers = () => {
    const nums = [];
    for (let i = 1; i <= pages; i++) {
      if (pages <= 5 || i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
    }
    return nums;
  };

  return (
    <div>
      {/* toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        {caption && <span style={{ fontSize: 13, color: 'var(--text-3)' }}>{total} records</span>}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          {selected.size > 0 && <span className="badge badge-info">{selected.size} selected</span>}
          <button className="btn btn-sm btn-outline" onClick={() => setShowFilters(f => !f)}>
            ⚙ {showFilters ? 'Hide' : 'Show'} Filters
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table className="erp-table">
          <thead>
            <tr>
              {selectable && (
                <th style={{ width: 40 }}>
                  <div
                    className={`check-box row-select-all${allSelected ? ' checked' : ''}`}
                    style={{ margin: '0 auto' }}
                    onClick={toggleAll}
                  >
                    {someSelected && <span className="check-checkmark" style={{ color: 'var(--primary)', fontSize: 11 }}>—</span>}
                    {allSelected  && <span className="check-checkmark">✓</span>}
                  </div>
                </th>
              )}
              {columns.map(col => (
                <th
                  key={col.key}
                  className={col.sortable !== false ? 'th-sortable' : ''}
                  onClick={() => col.sortable !== false && toggleSort(col.key)}
                  style={{ width: col.width }}
                >
                  {col.title}
                  {col.sortable !== false && (
                    <span className={`sort-icon${sort.col === col.key ? ' active' : ''}`}>
                      {sort.col === col.key ? (sort.dir === 'asc' ? '↑' : '↓') : '↕'}
                    </span>
                  )}
                </th>
              ))}
              {actions && <th style={{ width: 100 }}>Actions</th>}
            </tr>

            {showFilters && (
              <tr>
                {selectable && <td />}
                {columns.map(col => (
                  <td key={col.key} className="th-filter">
                    {col.filterable !== false && (
                      <input
                        placeholder={`Filter ${col.title}…`}
                        value={filters[col.key] || ''}
                        onChange={e => { setFilters(f => ({ ...f, [col.key]: e.target.value })); setPage(1); }}
                      />
                    )}
                  </td>
                ))}
                {actions && <td />}
              </tr>
            )}
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0) + (actions ? 1 : 0)}
                    style={{ textAlign: 'center', padding: 24 }}>
                  <div className="loading-dots" style={{ justifyContent: 'center' }}>
                    <div className="loading-dot" /><div className="loading-dot" /><div className="loading-dot" />
                  </div>
                </td>
              </tr>
            )}
            {!loading && paged.length === 0 && (
              <tr>
                <td colSpan={columns.length + 2} style={{ textAlign: 'center', padding: 32, color: 'var(--text-3)' }}>
                  No records found
                </td>
              </tr>
            )}
            {!loading && paged.map(row => (
              <tr key={row.id}>
                {selectable && (
                  <td>
                    <div
                      className={`check-box row-select${selected.has(row.id) ? ' checked' : ''}`}
                      style={{ margin: '0 auto' }}
                      onClick={() => toggleRow(row.id)}
                    >
                      {selected.has(row.id) && <span className="check-checkmark">✓</span>}
                    </div>
                  </td>
                )}
                {columns.map(col => (
                  <td key={col.key}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                {actions && <td><div className="actions">{actions(row)}</div></td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* pagination */}
      <div className="table-pagination">
        <span className="page-info">
          Showing {total === 0 ? 0 : Math.min((page - 1) * pageSize + 1, total)}–{Math.min(page * pageSize, total)} of {total}
        </span>
        <div className="page-btns">
          <button className="page-btn" onClick={() => setPage(1)}        disabled={page === 1}>«</button>
          <button className="page-btn" onClick={() => setPage(p => p-1)} disabled={page === 1}>‹</button>
          {pageNumbers().map(p => (
            <button key={p} className={`page-btn${p === page ? ' active' : ''}`} onClick={() => setPage(p)}>{p}</button>
          ))}
          <button className="page-btn" onClick={() => setPage(p => p+1)} disabled={page === pages}>›</button>
          <button className="page-btn" onClick={() => setPage(pages)}    disabled={page === pages}>»</button>
        </div>
      </div>
    </div>
  );
}

// ─── 8. FileUpload ────────────────────────────────────────────────────────────
export function FileUpload({
  label, name, multiple = false, accept,
  maxSize = 10, onChange, hint, error, required
}) {
  const [files, setFiles]     = useState([]);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState({});
  const inputRef = useRef();

  const addFiles = newFiles => {
    const arr = Array.from(newFiles).filter(f => {
      if (f.size > maxSize * 1024 * 1024) {
        alert(`${f.name} exceeds the ${maxSize} MB limit.`);
        return false;
      }
      return true;
    });
    const updated = multiple ? [...files, ...arr] : arr.slice(0, 1);
    setFiles(updated);
    onChange && onChange(updated, name);
    updated.forEach(f => simulateProgress(f.name));
  };

  const simulateProgress = fname => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 35;
      if (p >= 100) { p = 100; clearInterval(id); }
      setProgress(prev => ({ ...prev, [fname]: Math.round(p) }));
    }, 180);
  };

  const remove = i => {
    const updated = files.filter((_, idx) => idx !== i);
    setFiles(updated);
    onChange && onChange(updated, name);
  };

  const fmt = b => b > 1048576 ? `${(b/1048576).toFixed(1)} MB` : `${(b/1024).toFixed(0)} KB`;

  return (
    <div className="form-group">
      {label && <label className="form-label">{label}{required && <span className="req">*</span>}</label>}

      <div
        className={`dropzone${dragging ? ' active' : ''}`}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current.click()}
      >
        <div className="dropzone-icon">📁</div>
        <div className="dropzone-text">{dragging ? 'Drop files here' : 'Click or drag & drop files'}</div>
        <div className="dropzone-hint">
          {accept ? `Accepted: ${accept}` : 'All file types'} · Max {maxSize} MB
          {multiple ? ' · Multiple files allowed' : ''}
        </div>
        <input ref={inputRef} type="file" multiple={multiple} accept={accept}
          style={{ display: 'none' }} onChange={e => addFiles(e.target.files)} />
      </div>

      {files.length > 0 && (
        <div className="file-list">
          {files.map((f, i) => (
            <div key={i} className="file-item">
              <span className="file-icon">📄</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="file-name">{f.name}</span>
                  <span className="file-size">{fmt(f.size)}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress[f.name] || 0}%` }} />
                </div>
              </div>
              <button className="file-remove" type="button" onClick={() => remove(i)}>×</button>
            </div>
          ))}
        </div>
      )}

      {error && <span className="form-error">⚠ {error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
}
