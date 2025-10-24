'use client';
import { useEffect, useState } from 'react';

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        async function load() {
            const res = await fetch('/api/me', { credentials: 'include' });
            if (res.ok) setUser(await res.json());
        }
        load();
    }, []);

    async function handleSave(e) {
        e.preventDefault();
        const res = await fetch('/api/me', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user),
            credentials: 'include'
        });
        setMessage(res.ok ? 'Profile updated successfully!' : 'Failed to update profile.');
        setTimeout(() => setMessage(''), 2500);
    }

    if (!user) return <p style={center}>Loading profile...</p>;

    return (
        <div style={page}>
            <div style={card}>
                <h1 style={title}>Profile</h1>
                <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label>Name</label>
                    <input
                        value={user.name}
                        onChange={(e) => setUser({ ...user, name: e.target.value })}
                        style={input}
                    />
                    <label>Email</label>
                    <input
                        value={user.email}
                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                        style={input}
                    />
                    <button type="submit" style={btn}>Save</button>
                </form>
                {message && <p style={success}>{message}</p>}
            </div>
        </div>
    );
}

const page = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #e0f2ff, #f4f9ff)',
    padding: '20px',
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
}; // same as previous page background
const card = {
    background: '#fff',
    borderRadius: '16px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '700px',
    padding: '32px',
    border: '1px solid #e5e7eb',
}; // same white card
const title = { fontSize: '1.8rem', fontWeight: '700', color: '#2563eb' };
const input = { padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db' };
const btn = { backgroundColor: '#2563eb', color: '#fff', borderRadius: '8px', padding: '10px 16px', border: 'none' };
const success = { color: '#16a34a', fontWeight: '600', marginTop: '10px' };
const center = { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' };
