'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import AddClientForm from '@/components/AddClientForm';
import ClientList from '@/components/ClientList'

export default function Home() {
  const [clients, setClients] = useState<any[]>([]);

  async function fetchClients() {
    const { data } = await supabase.from('clients').select('*').order('created_at', { ascending: false });
    setClients(data || []);
  }

  useEffect(() => {
    fetchClients();
  }, []);

  return (
    <main className="max-w-2xl mx-auto p-6 font-sans">
      <h1 className="text-2xl font-bold mb-6 text-center">Client Onboarding Dashboard</h1>
      <AddClientForm onClientAdded={fetchClients} />
      <ClientList clients={clients} />
    </main>
  );
}
