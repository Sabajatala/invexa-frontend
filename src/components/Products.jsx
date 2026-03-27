/* (Same as previous) */
import { useEffect, useState } from 'react';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../api/index';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ sku: '', name: '', qty: 0, unitPrice: 0, reorderLevel: 10, category: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await updateProduct(editId, form);
    } else {
      await addProduct(form);
    }
    fetchProducts();
    setForm({ sku: '', name: '', qty: 0, unitPrice: 0, reorderLevel: 10, category: '' });
    setEditId(null);
  };

  const handleEdit = (p) => {
    setForm(p);
    setEditId(p._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this product?')) {
      await deleteProduct(id);
      fetchProducts();
    }
  };

  return (
    <div>
      <h1>Products Management</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="SKU (Barcode)" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} required />
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input type="number" placeholder="Quantity" value={form.qty} onChange={e => setForm({ ...form, qty: Number(e.target.value) })} />
        <input type="number" step="0.01" placeholder="Unit Price" value={form.unitPrice} onChange={e => setForm({ ...form, unitPrice: Number(e.target.value) })} required />
        <input type="number" placeholder="Reorder Level" value={form.reorderLevel} onChange={e => setForm({ ...form, reorderLevel: Number(e.target.value) })} />
        <input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required />
        <button type="submit">{editId ? 'Update' : 'Add'} Product</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>SKU</th><th>Name</th><th>Qty</th><th>Price</th><th>Reorder</th><th>Category</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p._id}>
              <td data-label="SKU">{p.sku}</td>
              <td data-label="Name">{p.name}</td>
              <td data-label="Qty">{p.qty}</td>
              <td data-label="Price">${p.unitPrice}</td>
              <td data-label="Reorder">{p.reorderLevel}</td>
              <td data-label="Category">{p.category}</td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button className="danger" onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;