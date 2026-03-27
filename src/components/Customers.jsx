import { useEffect, useState } from 'react';
import { getCustomers, addCustomer, updateCustomer, deleteCustomer } from '../api/index';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', contact: '', credit: 0 });
  const [editId, setEditId] = useState(null);

  useEffect(() => { fetchCustomers(); }, []);

  const fetchCustomers = async () => {
    const res = await getCustomers();
    setCustomers(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await updateCustomer(editId, form);
    } else {
      await addCustomer(form);
    }
    fetchCustomers();
    setForm({ name: '', contact: '', credit: 0 });
    setEditId(null);
  };

  const handleEdit = (c) => {
    setForm(c);
    setEditId(c._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this customer?')) {
      await deleteCustomer(id);
      fetchCustomers();
    }
  };

  return (
    <div>
      <h1>Customers Management</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Contact" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />
        <input type="number" step="0.01" placeholder="Credit" value={form.credit} onChange={e => setForm({ ...form, credit: Number(e.target.value) })} />
        <button type="submit">{editId ? 'Update' : 'Add'} Customer</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th><th>Contact</th><th>Credit</th><th>Sales History</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c._id}>
              <td data-label="Name">{c.name}</td>
              <td data-label="Contact">{c.contact}</td>
              <td data-label="Credit">${c.credit.toFixed(2)}</td>
              <td data-label="Sales">{c.sales.length} sales</td>
              <td>
                <button onClick={() => handleEdit(c)}>Edit</button>
                <button className="danger" onClick={() => handleDelete(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Customers;