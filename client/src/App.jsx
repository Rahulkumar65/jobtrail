import { useEffect, useState } from 'react';
import { request } from './api.js';
import ApplicationForm from './ApplicationForm.jsx';
import ApplicationList, { STATUSES, isDue } from './ApplicationList.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    request()
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  // Runs an API action, shows any error, and reports success.
  async function run(action) {
    setError('');
    try {
      await action();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  const add = (data) => run(async () => {
    const created = await request('', 'POST', data);
    setItems((list) => [created, ...list]);
  });

  const update = (id, changes) => run(async () => {
    const updated = await request(`/${id}`, 'PATCH', changes);
    setItems((list) => list.map((i) => (i._id === id ? updated : i)));
  });

  const saveEdit = async (changes) => {
    const saved = await update(editing._id, changes);
    if (saved) setEditing(null);
    return saved;
  };

  const remove = (item) => {
    if (!window.confirm(`Delete the ${item.company} application?`)) return;
    run(async () => {
      await request(`/${item._id}`, 'DELETE');
      setItems((list) => list.filter((i) => i._id !== item._id));
      setEditing((current) => (current?._id === item._id ? null : current));
    });
  };

  const count = (s) => items.filter((i) => s === 'all' || i.status === s).length;
  const query = search.trim().toLowerCase();
  const visible = items.filter((i) =>
    (filter === 'all' || i.status === filter) &&
    `${i.company} ${i.role}`.toLowerCase().includes(query));
  // The API returns newest first. ISO dates sort correctly as text.
  if (sort === 'followUp') {
    visible.sort((a, b) => (a.followUpDate || '9999').localeCompare(b.followUpDate || '9999'));
  }
  const stats = [
    ['Tracked', items.length],
    ['Follow-ups due', items.filter(isDue).length],
    ['Interviews', count('interview')],
    ['Offers', count('offer')],
  ];

  return (
    <>
      <header>
        <div className="wrap">
          <h1>JobTrail</h1>
          <p>Every application, and your next step.</p>
          <dl>
            {stats.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </header>
      <main className="wrap">
        <aside>
          <ApplicationForm key={editing?._id || 'new'} initial={editing}
            onSave={editing ? saveEdit : add} onCancel={() => setEditing(null)} />
        </aside>
        <section>
          {error && <p role="alert">{error}</p>}
          <div className="toolbar">
            <input type="search" placeholder="Search company or role" aria-label="Search"
              value={search} onChange={(e) => setSearch(e.target.value)} />
            <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest first</option>
              <option value="followUp">Follow-up date</option>
            </select>
          </div>
          <nav>
            {['all', ...STATUSES].map((s) => (
              <button key={s} aria-pressed={filter === s} onClick={() => setFilter(s)}>
                {s} ({count(s)})
              </button>
            ))}
          </nav>
          {loading ? <p>Loading…</p>
            : visible.length === 0 ? <p>No applications to show. Add one or change the filter.</p>
            : <ApplicationList items={visible} onStatus={(id, status) => update(id, { status })}
                onEdit={setEditing} onDelete={remove} />}
        </section>
      </main>
    </>
  );
}
