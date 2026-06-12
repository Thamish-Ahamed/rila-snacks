import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Phone } from 'lucide-react';

export default function CustomerRegister() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      setError('Please fill in all fields');
      setSubmitting(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setSubmitting(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setSubmitting(false);
      return;
    }

    try {
      // TODO: Implement customer registration with Firebase
      // For now, just store in localStorage
      const customerData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        registeredAt: new Date().toISOString(),
      };

      localStorage.setItem('customerData', JSON.stringify(customerData));
      localStorage.setItem('customerEmail', formData.email);
      localStorage.setItem('customerLogged', 'true');

      navigate('/customer/dashboard');
    } catch (err) {
      setError('Registration failed. Please try again.');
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
            <p className="text-sm uppercase tracking-[0.4em] text-[#bf6e26] font-semibold">Create Account</p>
            <h1 className="text-3xl font-semibold text-black">Join Rila Snacks</h1>
            <p className="text-sm text-black">Sign up to get exclusive offers and track your orders.</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm font-medium text-black block mb-2">
                <User className="h-4 w-4 inline mr-2 text-[#bf6e26]" />
                Full Name
              </span>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full rounded-3xl border border-[#ead8be] bg-white/90 px-4 py-3 text-black outline-none transition focus:border-[#bf6e26] focus:ring-2 focus:ring-[#bf6e26]/10"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-black block mb-2">
                <Mail className="h-4 w-4 inline mr-2 text-[#bf6e26]" />
                Email Address
              </span>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-3xl border border-[#ead8be] bg-white/90 px-4 py-3 text-black outline-none transition focus:border-[#bf6e26] focus:ring-2 focus:ring-[#bf6e26]/10"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-black block mb-2">
                <Phone className="h-4 w-4 inline mr-2 text-[#bf6e26]" />
                Phone Number
              </span>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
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
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter a strong password"
                className="w-full rounded-3xl border border-[#ead8be] bg-white/90 px-4 py-3 text-black outline-none transition focus:border-[#bf6e26] focus:ring-2 focus:ring-[#bf6e26]/10"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-black block mb-2">
                <Lock className="h-4 w-4 inline mr-2 text-[#bf6e26]" />
                Confirm Password
              </span>
              <input
                type="password"
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className="w-full rounded-3xl border border-[#ead8be] bg-white/90 px-4 py-3 text-black outline-none transition focus:border-[#bf6e26] focus:ring-2 focus:ring-[#bf6e26]/10"
              />
            </label>

            {error && <p className="text-sm text-red-600 font-semibold bg-red-50 px-4 py-2 rounded-lg">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#bf6e26] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d67d24] disabled:cursor-not-allowed disabled:opacity-70 shadow-md hover:shadow-lg"
            >
              {submitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-black">
            Already have an account?{' '}
            <Link to="/customer/login" className="font-semibold text-[#bf6e26] hover:text-[#d67d24]">
              Sign in here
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
