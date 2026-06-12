import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User } from 'lucide-react';

export default function CustomerLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    
    try {
      // TODO: Implement customer authentication
      // For now, just validate and show message
      if (!email || !password) {
        setError('Please fill in all fields');
        setSubmitting(false);
        return;
      }
      
      // Store basic customer info in localStorage
      localStorage.setItem('customerEmail', email);
      localStorage.setItem('customerLogged', 'true');
      
      // Redirect to customer dashboard
      navigate('/customer/dashboard');
    } catch (err) {
      setError('Login failed. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] px-5 py-10 pt-28 text-[#2f2418]">
      <div className="mx-auto max-w-md">
        <div className="rounded-[32px] border border-[#ead8be] bg-white p-10 shadow-sm">
          <div className="mb-8 space-y-3 text-center">
            <div className="flex justify-center">
              <div className="rounded-full bg-[#f4d9b0]/30 p-4">
                <User className="h-8 w-8 text-[#bf6e26]" />
              </div>
            </div>
            <p className="text-sm uppercase tracking-[0.4em] text-[#bf6e26] font-semibold">Customer Login</p>
            <h1 className="text-3xl font-semibold text-black">Welcome Back</h1>
            <p className="text-sm text-black">Sign in to track your orders and access exclusive deals.</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm font-medium text-black block mb-2">
                <Mail className="h-4 w-4 inline mr-2 text-[#bf6e26]" />
                Email Address
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-3xl border border-[#ead8be] bg-white/90 px-4 py-3 text-black outline-none transition focus:border-[#bf6e26] focus:ring-2 focus:ring-[#bf6e26]/10"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-black block mb-2">
                <Lock className="h-4 w-4 inline mr-2 text-[#bf6e26]" />
                Password
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-3xl border border-[#ead8be] bg-white/90 px-4 py-3 text-black outline-none transition focus:border-[#bf6e26] focus:ring-2 focus:ring-[#bf6e26]/10"
              />
            </label>

            {error && <p className="text-sm text-red-600 font-semibold bg-red-50 px-4 py-2 rounded-lg">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#bf6e26] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d67d24] disabled:cursor-not-allowed disabled:opacity-70 shadow-md hover:shadow-lg"
            >
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 space-y-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#ead8be]" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-[#5d3d1c]">Or</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="rounded-full border border-[#ead8be] bg-white px-4 py-3 text-sm font-semibold text-[#2f2418] transition hover:bg-[#f7ede0]">
                Google
              </button>
              <button className="rounded-full border border-[#ead8be] bg-white px-4 py-3 text-sm font-semibold text-[#2f2418] transition hover:bg-[#f7ede0]">
                Facebook
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-black">
            Don't have an account?{' '}
            <Link to="/customer/register" className="font-semibold text-[#bf6e26] hover:text-[#d67d24]">
              Sign up here
            </Link>
          </p>

          <p className="mt-4 text-center text-sm text-[#5d3d1c]/75">
            <Link to="/" className="text-[#bf6e26] hover:text-[#d67d24] font-semibold">
              ← Back to Shop
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
