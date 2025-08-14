'use client';
import { useState, useEffect } from 'react';
import { api, setToken, getToken } from '../../lib/api';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (getToken()) router.push('/dashboard');
  }, [router]);

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const data = await api('/api/auth/signup', { method: 'POST', body: { name, email, password }, auth: false });
      setToken(data.token);
      router.push('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Create account</h1>
      <form onSubmit={onSubmit} className="card space-y-3">
        <div>
          <label className="label">Name</label>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} required />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="btn bg-gray-100" type="submit">Sign Up</button>
        <p className="text-sm">Already have an account? <Link className="text-blue-600 underline" href="/login">Log in</Link></p>
      </form>
    </div>
  );
}
