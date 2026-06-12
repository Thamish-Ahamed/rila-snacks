import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, ShoppingBag, MapPin, Phone, Mail } from 'lucide-react';

export default function CustomerDashboard() {
  const [customerData, setCustomerData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const isLogged = localStorage.getItem('customerLogged');
    if (!isLogged) {
      navigate('/customer/login');
      return;
    }

    const data = localStorage.getItem('customerData');
    if (data) {
      setCustomerData(JSON.parse(data));
    } else {
      const email = localStorage.getItem('customerEmail');
      setCustomerData({ email });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('customerLogged');
    localStorage.removeItem('customerEmail');
    localStorage.removeItem('customerData');
    navigate('/');
  };

  if (!customerData) {
    return <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#faf7f2] px-5 py-10 pt-28 text-[#2f2418]">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-[#2f2418]">Welcome, {customerData.name || 'Customer'}! 👋</h1>
            <p className="mt-2 text-lg text-[#5d3d1c]/75">Manage your profile and view your orders</p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full border border-[#ead8be] bg-white px-6 py-3 text-sm font-semibold text-[#2f2418] transition hover:bg-[#f7ede0]"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Profile Section */}
          <div className="rounded-[32px] border border-[#ead8be] bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#2f2418]">Profile Information</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-[20px] bg-[#f9f6f0] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#bf6e26] font-semibold">Name</p>
                <p className="mt-1 text-lg font-medium text-[#2f2418]">{customerData.name || 'N/A'}</p>
              </div>
              <div className="rounded-[20px] bg-[#f9f6f0] p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#bf6e26] font-semibold">
                  <Mail className="h-4 w-4" /> Email
                </div>
                <p className="mt-1 text-lg font-medium text-[#2f2418]">{customerData.email}</p>
              </div>
              <div className="rounded-[20px] bg-[#f9f6f0] p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#bf6e26] font-semibold">
                  <Phone className="h-4 w-4" /> Phone
                </div>
                <p className="mt-1 text-lg font-medium text-[#2f2418]">{customerData.phone || 'Not provided'}</p>
              </div>
              <button className="w-full rounded-full bg-[#bf6e26] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d67d24] mt-4">
                Edit Profile
              </button>
            </div>
          </div>

          {/* Orders Section */}
          <div className="rounded-[32px] border border-[#ead8be] bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#2f2418]">Your Orders</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-[20px] bg-[#f9f6f0] p-6 text-center">
                <ShoppingBag className="h-8 w-8 text-[#bf6e26] mx-auto mb-3" />
                <p className="text-[#5d3d1c]/75">No orders yet</p>
                <p className="mt-2 text-sm text-[#5d3d1c]/60">Start shopping to see your orders here</p>
              </div>
              <Link
                to="/#products"
                className="block rounded-full bg-[#bf6e26] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#d67d24]"
              >
                Browse Products
              </Link>
            </div>
          </div>

          {/* Delivery Address Section */}
          <div className="md:col-span-2 rounded-[32px] border border-[#ead8be] bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#2f2418]">Delivery Address</h2>
            <div className="mt-6">
              <div className="rounded-[20px] bg-[#f9f6f0] p-6 text-center">
                <MapPin className="h-8 w-8 text-[#bf6e26] mx-auto mb-3" />
                <p className="text-[#5d3d1c]/75">No address saved</p>
                <p className="mt-2 text-sm text-[#5d3d1c]/60">Add a delivery address for faster checkout</p>
              </div>
              <button className="mt-4 w-full rounded-full bg-[#bf6e26] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d67d24]">
                Add Address
              </button>
            </div>
          </div>

          {/* Preferences Section */}
          <div className="md:col-span-2 rounded-[32px] border border-[#ead8be] bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#2f2418]">Preferences</h2>
            <div className="mt-6 space-y-4">
              <label className="flex items-center gap-3 rounded-[20px] bg-[#f9f6f0] p-4 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                <span className="font-medium text-[#2f2418]">Receive promotional emails</span>
              </label>
              <label className="flex items-center gap-3 rounded-[20px] bg-[#f9f6f0] p-4 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                <span className="font-medium text-[#2f2418]">Receive order updates via SMS</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
