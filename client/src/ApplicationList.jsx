export const STATUSES = ['applied', 'interview', 'offer', 'rejected'];
const STAGES = ['applied', 'interview', 'offer'];

// Local date as YYYY-MM-DD, comparable with the stored date string.
const today = () => new Date().toLocaleDateString('en-CA');

export function isDue({ followUpDate, status }) {
  const open = status === 'applied' || status === 'interview';
  return Boolean(open && followUpDate && followUpDate.slice(0, 10) <= today());
}

const formatDate = (value) => new Date(value).toLocaleDateString('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

// Shows how far an application has travelled.
function Trail({ status }) {
  if (status === 'rejected') return <p className="closed">Closed: not selected</p>;
  const reached = STAGES.indexOf(status);
  return (
    <ol className="trail">
      {STAGES.map((stage, i) => (
        <li key={stage} className={i <= reached ? 'reached' : ''}
          aria-current={i === reached ? 'step' : undefined}>{stage}</li>
      ))}
    </ol>
  );
}

export default function ApplicationList({ items, onStatus, onEdit, onDelete }) {
  return (
    <ul className="cards">
      {items.map((item) => (
        <li key={item._id} className={`card ${item.status} ${isDue(item) ? 'due' : ''}`}>
          <span className="badge" aria-hidden="true">{item.company[0].toUpperCase()}</span>
          <div className="title">
            <h3>{item.role}</h3>
            <p>{item.company}</p>
          </div>
          {item.followUpDate && (
            <p className="date">
              {isDue(item) ? 'Follow-up due' : 'Follow up'} {formatDate(item.followUpDate)}
            </p>
          )}
          <Trail status={item.status} />
          {item.notes && <p className="notes">{item.notes}</p>}
          <div className="actions">
            <select aria-label={`Status for ${item.company}`} value={item.status}
              onChange={(e) => onStatus(item._id, e.target.value)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => onEdit(item)}>Edit</button>
            <button className="danger" onClick={() => onDelete(item)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
