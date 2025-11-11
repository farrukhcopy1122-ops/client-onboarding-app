'use client';
import { useState } from 'react';

interface Props {
  onClientAdded: () => void;
}

export default function AddClientForm({ onClientAdded }: Props) {
  const [form, setForm] = useState({ name: '', email: '', businessName: '' });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setForm({ name: '', email: '', businessName: '' });
    setLoading(false);
    onClientAdded();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mb-8">
      <input
        className="border p-2 rounded"
        placeholder="Client Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        className="border p-2 rounded"
        placeholder="Client Email"
        type="email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        required
      />
      <input
        className="border p-2 rounded"
        placeholder="Business Name"
        value={form.businessName}
        onChange={e => setForm({ ...form, businessName: e.target.value })}
        required
      />
      <button
        disabled={loading}
        type="submit"
        className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        {loading ? 'Adding...' : 'Add Client'}
      </button>
    </form>
  );
}
