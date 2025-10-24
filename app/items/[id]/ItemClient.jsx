'use client';
import { useEffect, useState } from 'react';

function fmt(d) {
  try { return new Date(d).toLocaleString(); } catch { return ''; }
}

export default function ItemClient({ id }) {
  const [item, setItem] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState({ author: '', text: '' });
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const res = await fetch(`/api/items/${id}`, { credentials: 'include' });
        if (res.status === 404) { if (alive) setStatus('notfound'); return; }
        if (!res.ok) { if (alive) setStatus('error'); return; }
        const data = await res.json();
        if (alive) {
          setItem(data.item);
          setComments(data.item.comments || []);
          setStatus('ok');
        }
      } catch {
        if (alive) setStatus('error');
      }
    }
    load();
    return () => { alive = false; };
  }, [id]);

  // ───────────────────────────────────────────────
  // ADD COMMENT
  async function handleAddComment(e) {
    e.preventDefault();
    if (!newComment.author.trim() || !newComment.text.trim()) return;
    try {
      const res = await fetch(`/api/items/${id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newComment),
        credentials: 'include',
      });
      if (res.ok) {
        const added = await res.json();
        setComments(prev => [...prev, added]);
        setNewComment({ author: '', text: '' });
        setMessage('Comment added successfully!');
        setTimeout(() => setMessage(''), 2000);
      } else {
        setMessage('Failed to add comment.');
      }
    } catch {
      setMessage('Error adding comment.');
    }
  }

  // ───────────────────────────────────────────────
  // DELETE COMMENT
  async function handleDeleteComment(commentId) {
    if (!confirm('Are you sure you want to delete this comment?')) return;
    try {
      const res = await fetch(`/api/items/${id}/comments/${commentId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        setComments(prev => prev.filter(c => c._id !== commentId));
        setMessage('Comment deleted.');
        setTimeout(() => setMessage(''), 2000);
      } else {
        setMessage('Failed to delete comment.');
      }
    } catch {
      setMessage('Error deleting comment.');
    }
  }

  // ───────────────────────────────────────────────
  // RENDER
  if (status === 'loading') return <div style={styles.center}>Loading…</div>;
  if (status === 'notfound') return <div style={styles.center}><h1>Item</h1><p>Not found.</p></div>;
  if (status === 'error') return <div style={styles.center}><h1>Item</h1><p>Something went wrong.</p></div>;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>{item.title}</h1>
        <p style={styles.desc}>{item.description}</p>
        <p style={styles.date}>Created at: {fmt(item.createdAt)}</p>

        <h2 style={styles.subtitle}>Comments</h2>
        {comments.length === 0 && <p style={{ color: '#6b7280' }}>No comments yet.</p>}
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {comments.map((c) => (
            <li key={c._id} style={styles.commentBox}>
              <div style={styles.commentHeader}>
                <strong>{c.author}</strong>
                <button
                  onClick={() => handleDeleteComment(c._id)}
                  style={styles.deleteBtn}
                  title="Delete comment"
                >
                  ✖
                </button>
              </div>
              <p style={{ margin: '4px 0', color: '#1f2937' }}>{c.text}</p>
              <small style={{ color: '#9ca3af' }}>{fmt(c.createdAt)}</small>
            </li>
          ))}
        </ul>

        <form onSubmit={handleAddComment} style={styles.form}>
          <input
            type="text"
            placeholder="Your name"
            value={newComment.author}
            onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
            style={styles.input}
          />
          <textarea
            placeholder="Add your comment"
            value={newComment.text}
            onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
            style={{ ...styles.input, height: '80px' }}
          />
          <button type="submit" style={styles.btn}>Add Comment</button>
        </form>

        {message && <p style={styles.success}>{message}</p>}

        <div style={{ textAlign: 'right', marginTop: '20px' }}>
          <a href="/dashboard" style={styles.link}>← Back to Dashboard</a>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────
const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #e0f2ff, #f4f9ff)',
    padding: '20px',
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  },
  center: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    color: '#4b5563',
  },
  card: {
    background: '#fff',
    borderRadius: '16px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '700px',
    padding: '32px',
    border: '1px solid #e5e7eb',
  },
  title: { fontSize: '1.8rem', fontWeight: '700', color: '#2563eb' },
  desc: { fontSize: '1rem', margin: '10px 0', lineHeight: '1.6', color: '#1f2937' },
  date: { fontSize: '0.85rem', color: '#6b7280', marginBottom: '16px' },
  subtitle: { fontSize: '1.3rem', fontWeight: 600, marginTop: '16px', color: '#2563eb' },
  commentBox: {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '10px 12px',
    marginTop: '10px',
    background: '#f9fafb',
    position: 'relative',
  },
  commentHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: '#ef4444',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.2s',
  },
  form: { marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' },
  input: {
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    outline: 'none'
  },
  btn: {
    backgroundColor: '#2563eb',
    color: '#fff',
    padding: '10px 16px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600'
  },
  success: {
    color: '#16a34a',
    fontWeight: '600',
    marginTop: '10px',
  },
  link: {
    color: '#2563eb',
    textDecoration: 'none',
    fontWeight: '600'
  }
};
