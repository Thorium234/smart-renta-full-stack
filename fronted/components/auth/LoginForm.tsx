"use client"

import React, { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { postLogin as login, getProfile, getErrorMessage } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {

      await login({ email, password });

     
      try {
        const { data: profile } = await getProfile();
        if (profile) {
          setUser({
            id: profile.id,
            email: profile.email
          });
        }
      } catch (profileError) {
        console.warn('Profile fetch failed:', profileError);
        setUser({ id: 0, email });
      }

      toast.success('Login Successful');
      router.push('/dashboard/landlord');

    } catch (error) {
      const message = getErrorMessage(error);
      toast.error('Login Failed', {
        description: message || 'Invalid credentials or server unreachable.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md w-full mx-auto p-6 panel">
      <h2 className="text-2xl mb-4 h-primary">Sign in</h2>

      <input
        type="email"
        className="w-full mb-3 input"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={loading}
      />

      <input
        type="password"
        className="w-full mb-3 input"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        disabled={loading}
      />

      <button
        type="submit"
        className="w-full py-2 btn-accent disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={loading}
      >
        {loading ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}
