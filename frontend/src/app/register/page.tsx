'use client';
import { useState } from 'react';

export default function RegisterPage() {
  const [msg, setMsg] = useState<string>('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get('name'),
      email: form.get('email'),
      password: form.get('password'),
    };

    try {
      const url = `${process.env.NEXT_PUBLIC_API_URL}/auth/register`;
      console.log('Calling:', url);
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      setMsg(res.ok ? 'Inscription réussie ✅' : (data?.message || 'Erreur API'));
    } catch (err) {
      console.error('Fetch error:', err);
      setMsg('Connexion au serveur impossible');
    }
  }

  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Créer un compte</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="border p-2 w-full" name="name" placeholder="Nom (optionnel)" />
        <input className="border p-2 w-full" name="email" type="email" placeholder="Email" required />
        <input className="border p-2 w-full" name="password" type="password" placeholder="Mot de passe (min. 8)" required />
        <button className="bg-black text-white px-4 py-2">S'inscrire</button>
      </form>
      {msg && <p className="mt-3">{msg}</p>}
    </main>
  );
}
