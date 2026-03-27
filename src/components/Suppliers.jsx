import { useEffect, useState } from 'react';
import { getSuppliers, addSupplier, updateSupplier, deleteSupplier } from '../api/index';

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({ name: '', contact: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => { fetchSuppliers(); }, []);

  const fetchSuppliers = async () => {
    const res = await getSuppliers();
    setSuppliers(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await updateSupplier(editId, form);
    } else {
      await addSupplier(form);
    }
    fetchSuppliers();
    setForm({ name: '', contact: '' });
    setEditId(null);
  };

  const handleEdit = (s) => {
    setForm(s);
    setEditId(s._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this supplier?')) {
      await deleteSupplier(id);
      fetchSuppliers();
    }
  };

  return (
    <div>
      <h1>Suppliers Management</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Contact" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />
        <button type="submit">{editId ? 'Update' : 'Add'} Supplier</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th><th>Contact</th><th>Purchases History</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map(s => (
            <tr key={s._id}>
              <td data-label="Name">{s.name}</td>
              <td data-label="Contact">{s.contact}</td>
              <td data-label="Purchases">{s.purchases.length} purchases</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button className="danger" onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Suppliers;