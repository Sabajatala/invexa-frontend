/* (Same as previous, with small fixes) */
import { useEffect, useState, useRef } from 'react';
import { BrowserMultiFormatReader } from '@zxing/library';
import jsPDF from 'jspdf';
import { getProducts, scanBarcode, getCustomers, addSale, getSale } from '../api/index';

const Sales = () => {
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [cart, setCart] = useState([]);
  const [customerId, setCustomerId] = useState('');
  const [isCredit, setIsCredit] = useState(false);
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef(null);
  const reader = useRef(new BrowserMultiFormatReader());

  useEffect(() => {
    fetchData();
    return () => reader.current.reset();
  }, []);

  const fetchData = async () => {
    const [pRes, cRes] = await Promise.all([getProducts(), getCustomers()]);
    setProducts(pRes.data);
    setCustomers(cRes.data);
  };

  const startScan = () => {
    setScanning(true);
    reader.current.decodeFromVideoDevice(null, videoRef.current, (result, err) => {
      if (result) handleScan(result.getText());
      if (err && !(err instanceof Error && err.name === 'NotFoundError')) console.error(err);
    });
  };

  const stopScan = () => {
    setScanning(false);
    reader.current.reset();
  };

  const handleScan = async (sku) => {
    try {
      const res = await scanBarcode(sku);
      addToCart(res.data);
      stopScan();
    } catch (err) {
      alert('Product not found');
    }
  };

  const addToCart = (product, qty = 1) => {
    const existing = cart.find(i => i.productId === product._id);
    if (existing) {
      setCart(cart.map(i => i.productId === product._id ? { ...i, qty: i.qty + qty } : i));
    } else {
      setCart([...cart, { productId: product._id, name: product.name, qty, price: product.unitPrice }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(i => i.productId !== id));
  };

  const total = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  const checkout = async () => {
    if (!customerId || cart.length === 0) return alert('Select customer and add items');
    const items = cart.map(i => ({ productId: i.productId, qty: i.qty, price: i.price }));
    try {
      const res = await addSale({ items, total, customerId, isCredit });
      generateReceipt(res.data._id);
      setCart([]);
      setCustomerId('');
      setIsCredit(false);
      alert('Sale completed!');
    } catch (err) {
      alert('Error: ' + (err.response?.data?.msg || err.message));
    }
  };

  const generateReceipt = async (id) => {
    const res = await getSale(id);
    const s = res.data;
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text('RECEIPT', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`Date: ${new Date(s.date).toLocaleString()}`, 20, 40);
    doc.text(`Customer: ${s.customerId?.name || 'Walk-in'}`, 20, 50);
    doc.text('-----------------------------------', 20, 60);
    let y = 70;
    s.items.forEach(item => {
      doc.text(`${item.productId.name} x ${item.qty} @ $${item.price.toFixed(2)} = $${(item.qty * item.price).toFixed(2)}`, 20, y);
      y += 10;
    });
    doc.text('-----------------------------------', 20, y);
    doc.setFontSize(16);
    doc.text(`Total: $${s.total.toFixed(2)}`, 20, y + 10);
    if (s.isCredit) doc.text('** CREDIT SALE **', 20, y + 20);
    doc.save('receipt.pdf');
  };

  return (
    <div>
      <h1>Sales Management</h1>
      <select value={customerId} onChange={e => setCustomerId(e.target.value)}>
        <option value="">Select Customer</option>
        {customers.map(c => <option key={c._id} value={c._id}>{c.name} (Credit: ${c.credit.toFixed(2)})</option>)}
      </select>
      <label>
        Credit Sale: <input type="checkbox" checked={isCredit} onChange={e => setIsCredit(e.target.checked)} />
      </label>

      <h2>Scan or Add Items</h2>
      <button onClick={scanning ? stopScan : startScan}>{scanning ? 'Stop Scan' : 'Start Barcode Scan'}</button>
      {scanning && <video ref={videoRef} />}
      <div>
        {products.map(p => (
          <button key={p._id} onClick={() => addToCart(p)} style={{ margin: '5px' }}>
            Add {p.name}
          </button>
        ))}
      </div>

      <h2>Cart</h2>
      {cart.map(item => (
        <div key={item.productId} className="cart-item">
          <span>{item.name} x {item.qty} @ ${item.price.toFixed(2)}</span>
          <button className="danger" onClick={() => removeFromCart(item.productId)}>Remove</button>
        </div>
      ))}
      <h2>Total: ${total.toFixed(2)}</h2>
      <button onClick={checkout}>Checkout & Generate Invoice</button>
    </div>
  );
};

export default Sales;