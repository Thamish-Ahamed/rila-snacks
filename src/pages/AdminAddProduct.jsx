import { useEffect, useState } from 'react';
import { addDoc, collection, doc, getDoc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase.js';
import { useNavigate, Link, useParams } from 'react-router-dom';

const categories = ['Savory Crunch', 'Snack Mix', 'Crispy Treat', 'Sweet Delights', 'Premium Sweets'];
const IMGBB_UPLOAD_URL = 'https://api.imgbb.com/1/upload';

export default function AdminAddProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState('');
  const [imageURL, setImageURL] = useState('');
  const [inStock, setInStock] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [imageName, setImageName] = useState('No image selected');
  const navigate = useNavigate();
  const { productId } = useParams();
  const isEditMode = Boolean(productId);

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setMessage('');

    try {
      // Read file as base64
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const base64 = event.target.result.split(',')[1];
          const formData = new FormData();
          formData.append('image', base64);
          formData.append('key', 'free');  // Imgbb allows free tier uploads with 'free' key

          const response = await fetch('https://api.imgbb.com/1/upload?key=free', {
            method: 'POST',
            body: formData
          });

          const data = await response.json();
          
          if (data.success && data.data) {
            setImageURL(data.data.display_url || data.data.url);
            setImageName(file.name);
            setMessage('✓ Image uploaded successfully!');
          } else {
            // Fallback: use local storage to store base64 image
            const imageId = `img_${Date.now()}`;
            localStorage.setItem(imageId, event.target.result);
            localStorage.setItem(`${imageId}_name`, file.name);
            
            setImageURL(event.target.result); // Use base64 as fallback
            setImageName(file.name);
            setMessage('✓ Image selected (stored locally)');
          }
        } catch (error) {
          console.error('Image processing error:', error);
          // Fallback to base64 storage
          setImageURL(event.target.result);
          setImageName(file.name);
          setMessage('✓ Image selected (stored locally)');
        }
        setUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Image error:', error);
      setMessage(`Error: ${error.message}`);
      setUploading(false);
    }
  };

  useEffect(() => {
    if (!productId) return;

    const loadProduct = async () => {
      setMessage(''); // Clear any previous messages
      const productDoc = doc(db, 'products', productId);
      const snapshot = await getDoc(productDoc);
      if (snapshot.exists()) {
        const data = snapshot.data();
        setName(data.name || '');
        setPrice(data.price?.toString() || '');
        setCategory(data.category || categories[0]);
        setDescription(data.description || '');
        setImageURL(data.imageURL || '');
        setImageName(data.imageURL ? 'Image uploaded' : 'No image selected');
        setInStock(data.inStock ?? true);
      }
    };

    loadProduct();
  }, [productId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Validation check
    if (!name || !price || !description) {
      setMessage('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    setMessage('');

    try {
      if (isEditMode) {
        const productDoc = doc(db, 'products', productId);
        await updateDoc(productDoc, {
          name,
          price: Number(price),
          category,
          description,
          imageURL: imageURL || 'https://via.placeholder.com/300x300?text=No+Image',
          inStock,
        });
        setMessage('Product updated successfully.');
        setSubmitting(false);
        // Delay navigation to show success message
        setTimeout(() => {
          navigate('/admin/products');
        }, 500);
      } else {
        await addDoc(collection(db, 'products'), {
          name,
          price: Number(price),
          category,
          description,
          imageURL: imageURL || 'https://via.placeholder.com/300x300?text=No+Image',
          inStock,
          createdAt: serverTimestamp(),
        });
        setMessage('Product added successfully.');
        // Reset form after successful add
        setName('');
        setPrice('');
        setCategory(categories[0]);
        setDescription('');
        setImageURL('');
        setImageName('No image selected');
        setInStock(true);
        setSubmitting(false);
        // Delay navigation to show success message
        setTimeout(() => {
          navigate('/admin/products');
        }, 500);
      }
    } catch (error) {
      console.error('Error saving product:', error);
      setMessage('Unable to save product. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffdf8] px-5 pb-20 pt-28 text-[#2f2418] sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-[#bf6e26]">{isEditMode ? 'Edit Product' : 'Add Product'}</p>
            <h1 className="mt-3 text-4xl font-semibold text-[#2f2418]">{isEditMode ? 'Update your product details' : 'Upload a new snack or sweet item.'}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5d3d1c]/80">
              Fill the form with product name, price, category, and a fresh image to keep the shop presentation premium.
            </p>
          </div>
          <Link to="/admin/products" className="rounded-full border border-[#ead8be] bg-white px-5 py-3 text-sm text-[#2f2418] transition hover:bg-[#fbf7f1]">
            Back to Management
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-[36px] border border-[#ead8be] bg-white p-10 shadow-glow">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block text-sm text-[#5d3d1c]/80">
              Product Name
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-3 w-full rounded-3xl border border-[#ead8be] bg-[#fffdf7] px-4 py-3 text-[#2f2418] outline-none transition focus:border-[#bf6e26]"
              />
            </label>
            <label className="block text-sm text-[#5d3d1c]/80">
              Price (₹)
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-3 w-full rounded-3xl border border-[#ead8be] bg-[#fffdf7] px-4 py-3 text-[#2f2418] outline-none transition focus:border-[#bf6e26]"
              />
            </label>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block text-sm text-[#5d3d1c]/80">
              Category
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-3 w-full rounded-3xl border border-[#ead8be] bg-[#fffdf7] px-4 py-3 text-[#2f2418] outline-none transition focus:border-[#bf6e26]"
              >
                {categories.map((option) => (
                  <option key={option} value={option} className="bg-white text-[#2f2418]">
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm text-[#5d3d1c]/80">
              Stock Status
              <select
                value={inStock ? 'in' : 'out'}
                onChange={(e) => setInStock(e.target.value === 'in')}
                className="mt-3 w-full rounded-3xl border border-[#ead8be] bg-[#fffdf7] px-4 py-3 text-[#2f2418] outline-none transition focus:border-[#bf6e26]"
              >
                <option value="in">In Stock</option>
                <option value="out">Out of Stock</option>
              </select>
            </label>
          </div>

          <label className="block text-sm text-[#5d3d1c]/80">
            Description
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              className="mt-3 w-full rounded-3xl border border-[#ead8be] bg-[#fffdf7] px-4 py-3 text-[#2f2418] outline-none transition focus:border-[#bf6e26]"
            />
          </label>

          <label className="block text-sm text-[#5d3d1c]/80">
            Product Image
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              disabled={uploading}
              className="mt-3 w-full rounded-3xl border border-[#ead8be] bg-[#fffdf7] px-4 py-3 text-[#2f2418] outline-none transition focus:border-[#bf6e26] disabled:opacity-50"
            />
            <span className="mt-2 block text-xs text-[#5d3d1c]/70">
              {uploading ? 'Uploading...' : 'Upload a high-resolution image for the product card.'}
            </span>
            {imageURL && (
              <div className="mt-3 flex items-center gap-2">
                <img src={imageURL} alt="Preview" className="h-16 w-16 rounded object-cover" />
                <span className="text-xs text-[#1b5e2a]">✓ {imageName}</span>
              </div>
            )}
          </label>

          {message && <p className="text-sm text-[#1b5e2a]">{message}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-full bg-[#bf6e26] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#d67d24] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? 'Saving...' : isEditMode ? 'Update Product' : 'Save Product'}
          </button>
        </form>
      </div>
    </div>
  );
}
