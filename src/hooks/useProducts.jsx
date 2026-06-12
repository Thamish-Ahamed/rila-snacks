import { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase/firebase.js';

const fallbackProducts = [
  {
    id: 'murukku',
    name: 'Jaggery Green Gram Laddu',
    price: 80,
    category: 'Sweet Delights',
    description: 'Savor the goodness of hand-rolled green gram Laddus infused with aromatic jaggery and toasted sesame—a wholesome delight bursting with natural sweetness.',
    imageURL: '/img/p1.jpeg',
    inStock: true,
    bestSeller: true,
  },
  {
    id: 'mixture',
    name: 'Jaggery Finger Millet Laddu',
    price: 90,
    category: 'Premium Sweets',
    description: 'Indulge in the earthy richness of nutrient-dense finger millet combined with pure jaggery and ghee—a powerhouse of taste and wellness in every bite.',
    imageURL: '/img/p2.jpeg',
    inStock: true,
    bestSeller: true,
  },
  {
    id: 'banana-crisps',
    name: 'Jaggery Coconut Balls',
    price: 80,
    category: 'Sweet Delights',
    description: 'Bite into clouds of shredded coconut kissed with golden jaggery—a tropical treat that melts on your tongue with every delicious crunch.',
    imageURL: '/img/p3.jpeg',
    inStock: true,
    bestSeller: false,
  },
  {
    id: 'laddu',
    name: 'Jaggery Black Gram Laddu',
    price: 80,
    category: 'Sweet Delights',
    description: 'Experience the exquisite blend of protein-rich black gram and pure jaggery, enhanced with cardamom essence and golden ghee for an unforgettable taste.',
    imageURL: '/img/p4.jpeg',
    inStock: true,
    bestSeller: true,
  },
  {
    id: 'mysore-pak',
    name: 'Jaggery Sesame Balls',
    price: 90,
    category: 'Premium Sweets',
    description: 'Golden spheres of toasted sesame seeds bound with pure jaggery and ghee—a nutty, melt-in-mouth delicacy that captures tradition in every sweet bite.',
    imageURL: '/img/p5.jpeg',
    inStock: true,
    bestSeller: true,
  },
];

export default function useProducts(searchTerm = '', categoryFilter = 'All') {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const productQuery = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      productQuery,
      (snapshot) => {
        const fetched = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setProducts(fetched);
        setLoading(false);
      },
      () => {
        setProducts([]);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const filtered = useMemo(() => {
    const source = products.length > 0 ? products : fallbackProducts;
    return source.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [categoryFilter, products, searchTerm]);

  return { products: filtered, loading, rawProducts: products };
}
