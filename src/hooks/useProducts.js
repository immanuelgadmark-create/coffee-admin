import { useState, useEffect, useCallback } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const JSON_HEADERS = { 'Content-Type': 'application/json' };

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // GET: load products once when the app starts
  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const res = await fetch(`${API_URL}/coffee`);
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data = await res.json();
        if (!ignore) setProducts(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  // POST
  const addProduct = useCallback(async (newProduct) => {
    const res = await fetch(`${API_URL}/coffee`, {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify(newProduct),
    });
    if (!res.ok) throw new Error('Could not add product');
    const created = await res.json();
    setProducts((prev) => [...prev, created]);
  }, []);

  // PATCH
  const updateProduct = useCallback(async (id, changes) => {
    const res = await fetch(`${API_URL}/coffee/${id}`, {
      method: 'PATCH',
      headers: JSON_HEADERS,
      body: JSON.stringify(changes),
    });
    if (!res.ok) throw new Error('Could not update product');
    const updated = await res.json();
    setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
  }, []);

  // DELETE
  const deleteProduct = useCallback(async (id) => {
    const res = await fetch(`${API_URL}/coffee/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Could not delete product');
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return { products, loading, error, addProduct, updateProduct, deleteProduct };
}