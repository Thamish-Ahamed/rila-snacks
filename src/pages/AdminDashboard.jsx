import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, onSnapshot, orderBy, query, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/firebase.js';
import { useAuth } from '../context/AuthContext.jsx';
import { ArrowRight, LogOut, PackageCheck, PackagePlus, ShieldCheck, Edit2, Trash2 } from 'lucide-react';

export default function AdminDashboard() {
  const { logout } = useAuth();
  const [stats, setStats] = useState({ total: 0, available: 0, outOfStock: 0, recent: [] });

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product permanently?')) return;
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  useEffect(() => {
    const productsRef = collection(db, 'products');
    const unsub = onSnapshot(
      query(productsRef, orderBy('createdAt', 'desc')),
      (snapshot) => {
        const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        const available = items.filter((item) => item.inStock).length;
        const outOfStock = items.filter((item) => !item.inStock).length;
        setStats({ total: items.length, available, outOfStock, recent: items.slice(0, 4) });
      }
    );
    return unsub;
  }, []);

  return (
    <div className="min-h-screen bg-[#fffdf8] px-5 pb-20 pt-28 text-[#2f2418] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-[#bf6e26]">Admin Dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold text-[#2f2418]">Inventory & Product Management</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5d3d1c]/80">
              Keep the shop catalog premium and accurate—update new snacks, refresh prices, upload images, and manage categories with ease.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/admin/add-product" className="inline-flex items-center gap-2 rounded-full bg-[#bf6e26] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d67d24]">
              <PackagePlus className="h-4 w-4" /> Add Product
            </Link>
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-full border border-[#ead8be] bg-white px-5 py-3 text-sm text-[#2f2418] transition hover:bg-[#fbf7f1]">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[32px] border border-[#ead8be] bg-white p-8 shadow-glow">
            <div className="inline-flex items-center gap-3 rounded-3xl bg-[#f4d9b0]/20 px-4 py-3 text-[#7a593f]">
              <ShieldCheck className="h-5 w-5" /> Total Products
            </div>
            <p className="mt-6 text-5xl font-semibold text-[#2f2418]">{stats.total}</p>
            <p className="mt-3 text-sm text-[#5d3d1c]/70">Current items in the product catalog.</p>
          </div>
          <div className="rounded-[32px] border border-[#ead8be] bg-white p-8 shadow-glow">
            <div className="inline-flex items-center gap-3 rounded-3xl bg-[#d4f5e4]/20 px-4 py-3 text-[#1f6f4f]">
              <PackageCheck className="h-5 w-5" /> Available
            </div>
            <p className="mt-6 text-5xl font-semibold text-[#2f2418]">{stats.available}</p>
            <p className="mt-3 text-sm text-[#5d3d1c]/70">Products ready for customer orders today.</p>
          </div>
          <div className="rounded-[32px] border border-[#ead8be] bg-white p-8 shadow-glow">
            <div className="inline-flex items-center gap-3 rounded-3xl bg-[#ffd1d1]/20 px-4 py-3 text-[#b45d45]">
              <ArrowRight className="h-5 w-5" /> Out of Stock
            </div>
            <p className="mt-6 text-5xl font-semibold text-[#2f2418]">{stats.outOfStock}</p>
            <p className="mt-3 text-sm text-[#5d3d1c]/70">Items that need restocking soon.</p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_0.85fr]">
          <section className="rounded-[40px] border border-[#ead8be] bg-white p-10 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-[#bf6e26]">How to Use</p>
            <h2 className="mt-3 text-3xl font-semibold text-[#2f2418]">Product management made simple</h2>
            <div className="mt-8 space-y-5 text-sm leading-7 text-[#5d3d1c]/80">
              <div className="rounded-3xl bg-[#f8ebda] p-5">
                <p className="font-semibold text-[#2f2418]">Add Products</p>
                <p className="mt-2">Click Add Product, upload the photo, set category, price, stock and description for every new snack.</p>
              </div>
              <div className="rounded-3xl bg-[#f8ebe9] p-5">
                <p className="font-semibold text-[#2f2418]">Edit Products</p>
                <p className="mt-2">Open an existing item, update the image, price, or category, then save to keep offerings polished.</p>
              </div>
              <div className="rounded-3xl bg-[#e9f4ef] p-5">
                <p className="font-semibold text-[#2f2418]">Delete Products</p>
                <p className="mt-2">Remove discontinued or seasonal items with the Delete action so the catalog stays customer-ready.</p>
              </div>
            </div>
          </section>

          <aside className="rounded-[40px] border border-[#ead8be] bg-white p-10 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-[#bf6e26]">Product Operations</p>
            <h2 className="mt-3 text-3xl font-semibold text-[#2f2418]">Features at a glance</h2>
            <ul className="mt-8 space-y-4 text-sm text-[#5d3d1c]/80">
              <li className="rounded-3xl border border-[#f0d9b5] bg-[#fff6ed] p-4">
                <strong className="block text-[#2f2418]">Upload images</strong>
                Use the image uploader to keep product visuals sharp and consistent.
              </li>
              <li className="rounded-3xl border border-[#d4f5e4] bg-[#f3fbf5] p-4">
                <strong className="block text-[#2f2418]">Update price & category</strong>
                Keep pricing accurate and categories aligned with customer search.
              </li>
              <li className="rounded-3xl border border-[#f6d3d3] bg-[#fff1f0] p-4">
                <strong className="block text-[#2f2418]">Stock status</strong>
                Mark products available or out of stock to avoid disappointed shoppers.
              </li>
            </ul>
          </aside>
        </div>

        <section className="mt-12 rounded-[40px] border border-[#ead8be] bg-white p-8 shadow-glow">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#bf6e26]">Recent Uploads</p>
              <h2 className="mt-3 text-2xl font-semibold text-[#2f2418]">Latest product entries</h2>
            </div>
            <Link 
              to="/admin/products"
              className="rounded-full bg-[#f4d9b0]/20 px-4 py-2 text-sm text-[#7a593f] transition hover:bg-[#f0d2a0]/30"
            >
              View All →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.recent.length === 0 ? (
              <p className="text-sm text-[#5d3d1c]/70">No products found yet. Add your first item to start building the catalog.</p>
            ) : (
              stats.recent.map((product) => (
                <div key={product.id} className="rounded-3xl border border-[#ead8be] bg-[#fff9f2] p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="font-semibold text-[#2f2418]">{product.name}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.1em] text-[#bf6e26]">{product.category}</p>
                      <p className="mt-2 text-sm text-[#5d3d1c]/70">{product.inStock ? '✓ In Stock' : '✗ Out of Stock'}</p>
                      <p className="mt-2 text-sm font-semibold text-[#bf6e26]">₹{product.price}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Link
                        to={`/admin/products/${product.id}/edit`}
                        className="rounded-full border border-[#fbdfc0] bg-white px-3 py-2 text-xs text-[#2f2418] transition hover:bg-[#fff4e7]"
                        title="Edit product"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="rounded-full border border-[#f5d0cf] bg-white px-3 py-2 text-xs text-[#c33f31] transition hover:bg-[#ffe8e5]"
                        title="Delete product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
