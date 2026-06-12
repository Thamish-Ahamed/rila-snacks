import { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase/firebase.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';
import { Edit2, Trash2 } from 'lucide-react';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();

  useEffect(() => {
    const productsRef = collection(db, 'products');
    const unsub = onSnapshot(query(productsRef, orderBy('createdAt', 'desc')), (snapshot) => {
      setProducts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  const filtered = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) || product.category.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || product.category === filter;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product permanently?')) return;
    await deleteDoc(doc(db, 'products', id));
  };

  return (
    <div className="min-h-screen bg-[#fffdf8] px-5 pb-20 pt-28 text-[#2f2418] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-[#bf6e26]">Product Management</p>
            <h1 className="mt-3 text-4xl font-semibold text-[#2f2418]">Search, filter, and control inventory.</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/admin/add-product" className="rounded-full bg-[#bf6e26] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d67d24]">
              Add Product
            </Link>
            <button onClick={logout} className="rounded-full border border-[#ead8be] bg-white px-5 py-3 text-sm text-[#2f2418] transition hover:bg-[#fbf7f1]">
              Logout
            </button>
          </div>
        </div>

        <section className="mb-8 rounded-[32px] border border-[#ead8be] bg-white p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.32em] text-[#bf6e26]">How to manage products</p>
          <h2 className="mt-3 text-2xl font-semibold text-[#2f2418]">Add, edit, or remove catalog items fast.</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3 text-sm text-[#5d3d1c]/80">
            <div className="rounded-3xl bg-[#fff5e0] p-4">
              <p className="font-semibold text-[#2f2418]">Add Products</p>
              <p className="mt-2">Click Add Product and complete the form with image, price, category, and description.</p>
            </div>
            <div className="rounded-3xl bg-[#eff8f4] p-4">
              <p className="font-semibold text-[#2f2418]">Edit Products</p>
              <p className="mt-2">Use Edit to update pricing, stock status, category, or upload a new image.</p>
            </div>
            <div className="rounded-3xl bg-[#fff1f0] p-4">
              <p className="font-semibold text-[#2f2418]">Delete Products</p>
              <p className="mt-2">Remove items that are no longer available or seasonal from the catalog.</p>
            </div>
          </div>
        </section>

        <div className="mb-8 grid gap-4 md:grid-cols-[1.5fr_1fr]">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products"
            className="w-full rounded-3xl border border-[#ead8be] bg-white px-5 py-4 text-[#2f2418] outline-none transition focus:border-[#bf6e26]"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full rounded-3xl border border-[#ead8be] bg-white px-5 py-4 text-[#2f2418] outline-none transition focus:border-[#bf6e26]"
          >
            <option value="All">All Categories</option>
            <option value="Savory Crunch">Savory Crunch</option>
            <option value="Snack Mix">Snack Mix</option>
            <option value="Crispy Treat">Crispy Treat</option>
            <option value="Sweet Delights">Sweet Delights</option>
            <option value="Premium Sweets">Premium Sweets</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-[#ead8be] bg-white shadow-glow">
          <table className="w-full min-w-full border-separate border-spacing-0 text-left text-sm text-[#2f2418]">
            <thead className="bg-[#fbf5ec] text-[#5d3d1c]/80">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-[#5d3d1c]/70">Loading products...</td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-[#5d3d1c]/70">No matching products found.</td>
                </tr>
              ) : (
                filtered.map((product) => (
                  <tr key={product.id} className="border-t border-[#ead8be] hover:bg-[#fdf8f2]">
                    <td className="px-6 py-4 text-[#2f2418]">{product.name}</td>
                    <td className="px-6 py-4 text-[#5d3d1c]/80">{product.category}</td>
                    <td className="px-6 py-4 text-[#bf6e26]">₹{product.price}</td>
                    <td className="px-6 py-4 text-[#2f2418]">{product.inStock ? 'In Stock' : 'Out of Stock'}</td>
                    <td className="px-6 py-4">
                      <Link
                        to={`/admin/products/${product.id}/edit`}
                        className="mr-3 inline-flex items-center gap-2 rounded-full border border-[#fbdfc0] px-4 py-2 text-sm text-[#2f2418] transition hover:bg-[#fff4e7]"
                      >
                        <Edit2 className="h-4 w-4" /> Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#f5d0cf] px-4 py-2 text-sm text-[#c33f31] transition hover:bg-[#ffe8e5]"
                      >
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
