import React, { useEffect, useMemo, useState } from 'react';
import { api } from './api';
import ApplicationForm from './ApplicationForm';
import { STATUSES, formatDate } from './applicationUtils';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [editing, setEditing] = useState(null);
  const [formVersion, setFormVersion] = useState(0);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      setApplications(await api.list());
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const counts = useMemo(() => Object.fromEntries(
    STATUSES.map(status => [status, applications.filter(item => item.status === status).length])
  ), [applications]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return applications.filter(item =>
      (filter === 'All' || item.status === filter) &&
      [item.company, item.role, item.location].some(value => (value || '').toLowerCase().includes(query))
    ).sort((a, b) => b.appliedDate.localeCompare(a.appliedDate) || b.createdAt.localeCompare(a.createdAt));
  }, [applications, filter, search]);

  async function save(data) {
    setSaving(true);
    setNotice('');
    try {
      const result = editing ? await api.update(editing._id, data) : await api.create(data);
      setApplications(previous => editing ?
        previous.map(item => item._id === result._id ? result : item) : [result, ...previous]);
      setNotice(editing ? 'Application updated.' : 'Application added.');
      setEditing(null);
      setFormVersion(previous => previous + 1);
    } finally {
      setSaving(false);
    }
  }

  async function remove(item) {
    if (!window.confirm('Delete your application to ' + item.company + '?')) return;
    setDeletingId(item._id);
    setError('');
    setNotice('');
    try {
      await api.remove(item._id);
      setApplications(previous => previous.filter(application => application._id !== item._id));
      if (editing?._id === item._id) setEditing(null);
      setNotice('Application deleted.');
    } catch (error) {
      setError(error.message);
    } finally {
      setDeletingId(null);
    }
  }

  function edit(item) {
    setEditing(item);
    setNotice('');
    document.getElementById('form-title')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return <>
    <header className="topbar"><div className="topbar-inner">
      <div className="brand"><span className="brand-mark"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M9 5V3h6v2M4 10h16m-11 4 2 2 4-4"/></svg></span> JobTrack</div>
      <span className="header-label">Application workspace</span>
    </div></header>
    <main className="workspace">
      <div className="intro"><h1>Applications</h1><p>Track opportunities and see where you stand, all in one place.</p></div>
      <section className="stats" aria-label="Application summary">
        {[['Total', applications.length], ...STATUSES.map(status => [status, counts[status]])].map(([label, count]) =>
          <button key={label} className={'stat ' + (filter === (label === 'Total' ? 'All' : label) ? 'active' : '')} aria-pressed={filter === (label === 'Total' ? 'All' : label)} onClick={() => setFilter(label === 'Total' ? 'All' : label)}>
            <span>{label}</span><strong>{loading ? '—' : count}</strong>
          </button>)}
      </section>
      <div className="workspace-grid">
        <ApplicationForm key={formVersion} current={editing} onSave={save} onCancel={() => setEditing(null)} saving={saving} />
        <section className="panel applications-panel" aria-labelledby="applications-title">
          <div className="section-heading list-heading"><div><h2 id="applications-title">My applications</h2><p>{filtered.length} of {applications.length} applications</p></div></div>
          <div className="toolbar">
            <label className="search-field"><span aria-hidden="true">⌕</span><input aria-label="Search applications" placeholder="Search company, role, location…" value={search} onChange={event => setSearch(event.target.value)} /></label>
            <select aria-label="Filter status" value={filter} onChange={event => setFilter(event.target.value)}>
              <option value="All">All statuses</option>
              {STATUSES.map(status => <option key={status}>{status}</option>)}
            </select>
          </div>
          {notice && <p className="alert success" role="status">{notice}</p>}
          {error && <div className="alert error" role="alert">{error} <button className="text-button" onClick={load}>Retry</button></div>}
          {loading ? <p className="empty-state">Loading applications…</p> : filtered.length === 0 ?
            <div className="empty-state"><div className="empty-icon">✓</div><h3>{applications.length ? 'No matching applications' : 'No applications yet'}</h3><p>{applications.length ? 'Try another search or status.' : 'Add the first application using the form.'}</p>{applications.length > 0 && <button className="secondary" onClick={() => { setSearch(''); setFilter('All'); }}>Clear filters</button>}</div> :
            <div className="app-list">
              {filtered.map(item => <article className="application" key={item._id}>
                <div className="application-top"><div className="company-avatar" aria-hidden="true">{item.company.slice(0, 2).toUpperCase()}</div><div className="application-name"><h3>{item.role}</h3><p>{item.company}{item.location && ' · ' + item.location}</p></div><span className={'status ' + item.status.toLowerCase()}>{item.status}</span></div>
                <div className="application-bottom"><div className="application-details"><span>Applied {formatDate(item.appliedDate)}</span>{item.notes && <p>{item.notes}</p>}</div><div className="item-actions"><button className="secondary small" onClick={() => edit(item)} disabled={saving}>Edit</button><button className="danger small" onClick={() => remove(item)} disabled={saving || deletingId !== null}>{deletingId === item._id ? 'Deleting…' : 'Delete'}</button></div></div>
              </article>)}
            </div>}
        </section>
      </div>
    </main>
    <footer>JobTrack · A MERN stack project</footer>
  </>;
}
