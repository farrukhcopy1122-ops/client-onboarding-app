interface Client {
  id: string;
  name: string;
  email: string;
  business_name: string;
}

export default function ClientList({ clients }: { clients: Client[] }) {
  if (!clients.length) return <p className="text-gray-500 text-center">No clients yet.</p>;

  return (
    <ul className="space-y-2">
      {clients.map(c => (
        <li key={c.id} className="border p-3 rounded bg-gray-50 text-gray-600">
          <p className="font-semibold text-gray-600">{c.name}</p>
          <p>{c.business_name}</p>
          <p className="text-sm text-gray-600">{c.email}</p>
        </li>
      ))}
    </ul>
  );
}
