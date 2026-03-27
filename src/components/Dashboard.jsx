/* (Same as previous) */
import { useEffect, useState } from 'react';
import { getDashboard } from '../api/index';

const Dashboard = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    getDashboard().then(res => setData(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3>Total Stock Value</h3>
          <p style={{ fontSize: '24px' }}>${data.totalStockValue?.toFixed(2) || 0}</p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3>Total Sales</h3>
          <p style={{ fontSize: '24px' }}>${data.totalSales?.toFixed(2) || 0}</p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3>Total Purchases</h3>
          <p style={{ fontSize: '24px' }}>${data.totalPurchases?.toFixed(2) || 0}</p>
        </div>
      </div>

      <h2>Low Stock Alerts</h2>
      {data.lowStockItems?.length > 0 ? (
        <ul>
          {data.lowStockItems.map(item => (
            <li key={item._id} className="alert">
              {item.name} (SKU: {item.sku}) - Only {item.qty} left (Reorder: {item.reorderLevel})
            </li>
          ))}
        </ul>
      ) : <p>No low stock items.</p>}
    </div>
  );
};

export default Dashboard;