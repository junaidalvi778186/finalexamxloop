'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewItemPage() {
  const [form, setForm] = useState({ title: '', description: '' });
  const [msg, setMsg] = useState(null);
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);

    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        /* ignore – we'll use status text below */
      }

      if (!res.ok) {
        return setMsg(
          (data && data.error) ||
            `Failed to create item (status ${res.status}).`
        );
      }

      router.push('/dashboard');
    } catch (err) {
      setMsg('Network error while creating item.');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #e0f2ff, #f4f9ff)',
        fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        color: '#1a1a1a',
      }}
    >
      <div
        style={{
          background: '#fff',
          padding: '40px',
          borderRadius: '16px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
          width: '90%',
          maxWidth: '520px',
          textAlign: 'center',
          border: '1px solid #e5e7eb',
        }}
      >
        <h1
          style={{
            fontSize: '1.8rem',
            fontWeight: '700',
            marginBottom: '20px',
            color: '#2563eb',
          }}
        >
          Add New Item
        </h1>

        <form
          onSubmit={onSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            width: '100%',
          }}
        >
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid #d1d5db',
              fontSize: '14px',
              outline: 'none',
              transition: '0.2s',
            }}
            onFocus={(e) => (e.target.style.borderColor = '#2563eb')}
            onBlur={(e) => (e.target.style.borderColor = '#d1d5db')}
          />

          <textarea
            placeholder="Short description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid #d1d5db',
              fontSize: '14px',
              outline: 'none',
              minHeight: '100px',
              resize: 'vertical',
              transition: '0.2s',
            }}
            onFocus={(e) => (e.target.style.borderColor = '#2563eb')}
            onBlur={(e) => (e.target.style.borderColor = '#d1d5db')}
          />

          <button
            type="submit"
            style={{
              backgroundColor: '#2563eb',
              color: '#fff',
              padding: '10px',
              borderRadius: '8px',
              fontWeight: '600',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = '#1d4ed8')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#2563eb')}
          >
            Save Item
          </button>
        </form>

        {msg && (
          <p
            style={{
              marginTop: '14px',
              color: msg.includes('Network') || msg.includes('Failed')
                ? '#dc2626'
                : '#16a34a',
              fontSize: '14px',
            }}
          >
            {msg}
          </p>
        )}

        <p style={{ marginTop: '16px', fontSize: '14px', color: '#6b7280' }}>
          <a
            href="/dashboard"
            style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}
            onMouseOver={(e) => (e.target.style.textDecoration = 'underline')}
            onMouseOut={(e) => (e.target.style.textDecoration = 'none')}
          >
            ← Back to Dashboard
          </a>
        </p>
      </div>
    </div>
  );
}
