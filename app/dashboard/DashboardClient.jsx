'use client';
import { useEffect, useState } from 'react';

function fmt(d) {
  try { return new Date(d).toLocaleString(); } catch { return ''; }
}

export default function DashboardClient() {
  const [me, setMe] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const [meRes, itemsRes] = await Promise.all([
          fetch('/api/me', { credentials: 'include' }),
          fetch('/api/items', { credentials: 'include' }),
        ]);
        const meJson = meRes.ok ? await meRes.json() : {};
        const itemsJson = itemsRes.ok ? await itemsRes.json() : { items: [] };

        if (!alive) return;
        setMe(meJson || {});
        setItems(itemsJson.items || []);
      } catch (e) {
        console.error(e);
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => { alive = false; };
  }, []);

  // ───────────────────────────────────────────────
  // DELETE ITEM
  async function handleDeleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      const res = await fetch(`/api/items/${id}`, { method: 'DELETE', credentials: 'include' });
      if (res.ok) {
        setItems(prev => prev.filter(i => i.id !== id));
        setMessage('Item deleted successfully!');
        setTimeout(() => setMessage(''), 2000);
      } else {
        setMessage('Failed to delete item.');
      }
    } catch {
      setMessage('Error deleting item.');
    }
  }

  // ───────────────────────────────────────────────
  // RENDER
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #e0f2ff, #f4f9ff)',
        fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        color: '#1a1a1a',
        padding: '40px 20px',
      }}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '16px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
          width: '100%',
          maxWidth: '720px',
          padding: '32px',
          border: '1px solid #e5e7eb',
        }}
      >
        <h1 style={{ fontSize: '1.8rem', fontWeight: '700', color: '#2563eb' }}>Dashboard</h1>
        <p style={{ marginTop: '6px', opacity: 1 }}>
          Welcome back{' '}
          <a
            href="/me"
            style={{
              backgroundColor: '#2861ed',
              color: '#ffffff',
              borderRadius: '100%',
              padding: '10px',
              fontWeight: '600',
              textDecoration: 'none',
              transition: '0.3s',
            }}
          >
            {me?.name ? `${me.name.toUpperCase()}` : ''}!
          </a>
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: '20px 0',
          }}
        >
          <a
            href="/items/new"
            style={{
              backgroundColor: '#2563eb',
              color: '#fff',
              padding: '10px 16px',
              borderRadius: '8px',
              fontWeight: '600',
              textDecoration: 'none',
              transition: '0.3s',
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = '#1d4ed8')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#2563eb')}
          >
            ➕ Add New Item
          </a>

          <form
            action="/api/auth/logout"
            method="POST"
            style={{ display: 'inline' }}
          >
            <button
              type="submit"
              style={{
                backgroundColor: '#ef4444',
                color: '#fff',
                padding: '10px 16px',
                borderRadius: '8px',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                transition: '0.3s',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = '#dc2626')}
              onMouseOut={(e) => (e.target.style.backgroundColor = '#ef4444')}
            >
              Logout
            </button>
          </form>
        </div>

        {message && (
          <p style={{ color: '#16a34a', fontWeight: '600', marginBottom: '10px' }}>{message}</p>
        )}

        {loading && (
          <p style={{ color: '#6b7280', textAlign: 'center' }}>Loading…</p>
        )}

        {!loading && items.length === 0 && (
          <p style={{ textAlign: 'center', color: '#6b7280' }}>
            No items found. Start by adding a new one!
          </p>
        )}

        {!loading && items.length > 0 && (
          <ul
            style={{
              padding: 0,
              listStyle: 'none',
              display: 'grid',
              gap: '12px',
              marginTop: '16px',
            }}
          >
            {items.map((i) => (
              <li
                key={i.id}
                style={{
                  border: '1px solid #e5e7eb',
                  padding: '16px',
                  borderRadius: '12px',
                  backgroundColor: '#f9fafb',
                  transition: '0.3s',
                  position: 'relative',
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = '#f3f4f6')
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = '#f9fafb')
                }
              >
                {/* DELETE CROSS */}
                <button
                  onClick={() => handleDeleteItem(i.id)}
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'none',
                    border: 'none',
                    color: '#ef4444',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: '0.2s',
                  }}
                  onMouseOver={(e) => (e.target.style.color = '#dc2626')}
                  onMouseOut={(e) => (e.target.style.color = '#ef4444')}
                  title="Delete item"
                >
                  ✖
                </button>

                <div style={{ fontWeight: 600, fontSize: '16px' }}>{i.title}</div>
                <div style={{ opacity: 0.8, marginTop: '4px' }}>{i.description}</div>
                <div
                  style={{
                    fontSize: '12px',
                    opacity: 0.7,
                    marginTop: '6px',
                    color: '#6b7280',
                  }}
                >
                  {fmt(i.createdAt)}
                </div>
                <div style={{ marginTop: '8px' }}>
                  <a
                    href={`/items/${i.id}`}
                    style={{
                      color: '#2563eb',
                      textDecoration: 'none',
                      fontWeight: '600',
                    }}
                    onMouseOver={(e) => (e.target.style.textDecoration = 'underline')}
                    onMouseOut={(e) => (e.target.style.textDecoration = 'none')}
                  >
                    Open details →
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
