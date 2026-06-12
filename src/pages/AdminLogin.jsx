import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ash px-5 py-10 text-charcoal">
      <div className="w-full max-w-md rounded-[32px] border border-border bg-white/95 p-10 shadow-sm">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-black">Admin Login</p>
          <h1 className="text-3xl font-semibold text-black">Secure Dashboard Access</h1>
          <p className="text-sm text-black">Login with your admin account to manage inventory and product listings.</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-black">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-3 w-full rounded-3xl border border-border bg-white/90 px-4 py-3 text-black outline-none transition focus:border-amber-500"
            />
          </label>
          <label className="block text-sm font-medium text-black">
            Password
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-3 w-full rounded-3xl border border-border bg-white/90 px-4 py-3 text-black outline-none transition focus:border-amber-500"
            />
          </label>
          {error && <p className="text-sm text-red-600 font-semibold">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-black transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-black">
          Use your Firebase admin credentials. <Link to="/" className="text-amber-700 font-semibold underline">Return home</Link>.
        </p>
      </div>
    </div>
  );
}
