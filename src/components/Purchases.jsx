import { useEffect, useState, useRef } from 'react';
import { BrowserMultiFormatReader } from '@zxing/library';
import { getProducts, scanBarcode, getSuppliers, addPurchase } from '../api/index';

const Purchases = () => {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [cart, setCart] = useState([]);
  const [supplierId, setSupplierId] = useState('');
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef(null);
  const reader = useRef(new BrowserMultiFormatReader());

  useEffect(() => {
    fetchData();
    return () => reader.current.reset();
  }, []);

  const fetchData = async () => {
    const [pRes, sRes] = await Promise.all([getProducts(), getSuppliers()]);
    setProducts(pRes.data);
    setSuppliers(sRes.data);
  };

  const startScan = () => {
    setScanning(true);
    reader.current.decodeFromVideoDevice(null, videoRef.current, (result) => {
      if (result) handleScan(result.getText());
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

  const addToCart = (product, qty = 1, cost = product.unitPrice) => {
    const existing = cart.find(i => i.productId === product._id);
    if (existing) {
      setCart(cart.map(i => i.productId === product._id ? { ...i, qty: i.qty + qty } : i));
    } else {
      setCart([...cart, { productId: product._id, name: product.name, qty, cost }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(i => i.productId !== id));
  };

  const total = cart.reduce((sum, i) => sum + i.qty * i.cost, 0);

  const checkout = async () => {
    if (!supplierId || cart.length === 0) return alert('Select supplier and add items');
    const items = cart.map(i => ({ productId: i.productId, qty: i.qty, cost: i.cost }));
    try {
      await addPurchase({ items, total, supplierId });
      setCart([]);
      setSupplierId('');
      alert('Purchase completed!');
    } catch (err) {
      alert('Error: ' + (err.response?.data?.msg || err.message));
    }
  };

  return (
    <div>
      <h1>Purchase Management</h1>
      <select value={supplierId} onChange={e => setSupplierId(e.target.value)}>
        <option value="">Select Supplier</option>
        {suppliers.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
      </select>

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
          <span>{item.name} x {item.qty} @ ${item.cost.toFixed(2)}</span>
          <button className="danger" onClick={() => removeFromCart(item.productId)}>Remove</button>
        </div>
      ))}
      <h2>Total: ${total.toFixed(2)}</h2>
      <button onClick={checkout}>Complete Purchase</button>
    </div>
  );
};

export default Purchases;