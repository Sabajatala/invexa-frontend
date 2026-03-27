import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import {
  getReportsSales,
  getProfit,
  getCustomerReport,
  getSupplierReport,
  getCustomers,
  getSuppliers,
  getPurchasesReport,
  getTopProducts,
  getTopCustomers,
  getTopSuppliers,
  getInventorySummary
} from '../api/index';

const Reports = () => {
  const [sales, setSales] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [profit, setProfit] = useState({ revenue: 0, cost: 0, profit: 0 });
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [customers, setCustomers] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [selectedSupplier, setSelectedSupplier] = useState('');
  const [customerReport, setCustomerReport] = useState(null);
  const [supplierReport, setSupplierReport] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [topCustomers, setTopCustomers] = useState([]);
  const [topSuppliers, setTopSuppliers] = useState([]);
  const [inventorySummary, setInventorySummary] = useState({});

  // Pakistani Rupee Formatter (English numerals, Rs. symbol)
  const formatPKR = (amount) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [cRes, sRes] = await Promise.all([getCustomers(), getSuppliers()]);
        setCustomers(cRes.data);
        setSuppliers(sRes.data);
      } catch (err) {
        console.error('Error loading customers/suppliers:', err);
      }
    };
    fetchInitialData();
  }, []);

  const generateAllReports = async () => {
    const params = {};
    if (fromDate) params.fromDate = fromDate;
    if (toDate) params.toDate = toDate;

    try {
      await Promise.all([
        getReportsSales(params).then(res => setSales(res.data)),
        getPurchasesReport(params).then(res => setPurchases(res.data)),
        getProfit(params).then(res => setProfit(res.data)),
        getTopProducts({ ...params, sortBy: 'revenue' }).then(res => setTopProducts(res.data)),
        getTopCustomers(params).then(res => setTopCustomers(res.data)),
        getTopSuppliers(params).then(res => setTopSuppliers(res.data)),
        getInventorySummary().then(res => setInventorySummary(res.data))
      ]);
    } catch (err) {
      alert('Some reports failed to load.');
      console.error(err);
    }
  };

  const fetchCustomerReport = async () => {
    if (!selectedCustomer) {
      alert('Please select a customer');
      return;
    }
    try {
      const res = await getCustomerReport(selectedCustomer);
      setCustomerReport(res.data);
    } catch (err) {
      alert('Failed to load customer report');
    }
  };

  const fetchSupplierReport = async () => {
    if (!selectedSupplier) {
      alert('Please select a supplier');
      return;
    }
    try {
      const res = await getSupplierReport(selectedSupplier);
      setSupplierReport(res.data);
    } catch (err) {
      alert('Failed to load supplier report');
    }
  };

  // CSV Download Helper
  const downloadCSV = (data, filename) => {
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
  };

  // Export Functions
  const exportSalesCSV = () => {
    const csvData = sales.map(s => ({
      Date: new Date(s.date).toLocaleDateString(),
      Total: s.total,
      Customer: s.customerId?.name || 'Walk-in',
      Items: s.items.map(i => `${i.productId?.name || 'Unknown'} (SKU: ${i.productId?.sku || 'N/A'}) x ${i.qty}`).join('; ')
    }));

    csvData.push({});
    csvData.push({ Date: 'PROFIT & LOSS SUMMARY' });
    csvData.push({ Date: 'Revenue', Total: profit.revenue });
    csvData.push({ Date: 'Cost of Goods', Total: profit.cost });
    csvData.push({ Date: 'Net Profit', Total: profit.profit });

    downloadCSV(csvData, 'sales_with_profit_loss.csv');
  };

  const exportPurchasesCSV = () => {
    const csvData = purchases.map(p => ({
      Date: new Date(p.date).toLocaleDateString(),
      Total: p.total,
      Supplier: p.supplierId?.name || 'Unknown',
      Items: p.items.map(i => `${i.productId?.name || 'Unknown'} (SKU: ${i.productId?.sku || 'N/A'}) x ${i.qty}`).join('; ')
    }));
    downloadCSV(csvData, 'purchases_report.csv');
  };

  const exportTopProductsCSV = () => {
    const csvData = topProducts.map((tp, i) => ({
      Rank: i + 1,
      Product: tp.name,
      SKU: tp.sku,
      Revenue: tp.total
    }));
    downloadCSV(csvData, 'top_products.csv');
  };

  const exportTopCustomersCSV = () => {
    const csvData = topCustomers.map((tc, i) => ({
      Rank: i + 1,
      Customer: tc.name,
      Contact: tc.contact || '-',
      TotalSpend: tc.totalSpend
    }));
    downloadCSV(csvData, 'top_customers.csv');
  };

  const exportTopSuppliersCSV = () => {
    const csvData = topSuppliers.map((ts, i) => ({
      Rank: i + 1,
      Supplier: ts.name,
      Contact: ts.contact || '-',
      TotalPurchased: ts.totalSpend
    }));
    downloadCSV(csvData, 'top_suppliers.csv');
  };

  const exportInventoryCSV = () => {
    const csvData = [
      { Metric: 'Total Items in Stock', Value: inventorySummary.totalItems || 0 },
      { Metric: 'Total Stock Value', Value: inventorySummary.totalValue || 0 },
      { Metric: 'Low Stock Items', Value: inventorySummary.lowStockCount || 0 }
    ];
    downloadCSV(csvData, 'inventory_summary.csv');
  };

  return (
    <div>
      <h1>Advanced Reports System</h1>

      <div style={{ marginBottom: '40px', padding: '25px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2>Report Period</h2>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
          <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
          <button onClick={generateAllReports} style={{ padding: '12px 30px', fontSize: '18px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}>
            Generate All Reports
          </button>
        </div>
      </div>

      {/* Sales Report */}
      <h2>Sales Report</h2>
      <table>
        <thead><tr><th>Date</th><th>Total</th><th>Customer</th><th>Items</th></tr></thead>
        <tbody>
          {sales.map(s => (
            <tr key={s._id}>
              <td>{new Date(s.date).toLocaleDateString()}</td>
              <td>{formatPKR(s.total)}</td>
              <td>{s.customerId?.name || 'Walk-in'}</td>
              <td>{s.items.map(i => `${i.productId?.name || 'Unknown'} (SKU: ${i.productId?.sku || 'N/A'}) x ${i.qty}`).join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={exportSalesCSV}>Export Sales + Profit/Loss to CSV</button>

      {/* Purchases Report */}
      <h2>Purchases Report</h2>
      <table>
        <thead><tr><th>Date</th><th>Total</th><th>Supplier</th><th>Items</th></tr></thead>
        <tbody>
          {purchases.map(p => (
            <tr key={p._id}>
              <td>{new Date(p.date).toLocaleDateString()}</td>
              <td>{formatPKR(p.total)}</td>
              <td>{p.supplierId?.name || 'Unknown'}</td>
              <td>{p.items.map(i => `${i.productId?.name || 'Unknown'} (SKU: ${i.productId?.sku || 'N/A'}) x ${i.qty}`).join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={exportPurchasesCSV}>Export Purchases to CSV</button>

      {/* Profit & Loss */}
      <h2>Profit & Loss Summary</h2>
      <div style={{ background: '#f0f8ff', padding: '25px', borderRadius: '10px', margin: '30px 0' }}>
        <p><strong>Revenue:</strong> {formatPKR(profit.revenue)}</p>
        <p><strong>Cost of Goods:</strong> {formatPKR(profit.cost)}</p>
        <p style={{ fontSize: '1.8rem', color: profit.profit >= 0 ? 'green' : 'red', fontWeight: 'bold' }}>
          Net Profit: {formatPKR(profit.profit)}
        </p>
      </div>

      {/* Top Products */}
      <h2>Top 10 Products (by Revenue)</h2>
      <table>
        <thead><tr><th>Rank</th><th>Product</th><th>SKU</th><th>Revenue</th></tr></thead>
        <tbody>
          {topProducts.map((tp, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{tp.name}</td>
              <td>{tp.sku}</td>
              <td>{formatPKR(tp.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={exportTopProductsCSV}>Export Top Products</button>

      {/* Top Customers */}
      <h2>Top 10 Customers</h2>
      <table>
        <thead><tr><th>Rank</th><th>Name</th><th>Contact</th><th>Total Spend</th></tr></thead>
        <tbody>
          {topCustomers.map((tc, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{tc.name}</td>
              <td>{tc.contact || '-'}</td>
              <td>{formatPKR(tc.totalSpend)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={exportTopCustomersCSV}>Export Top Customers</button>

      {/* Top Suppliers */}
      <h2>Top 10 Suppliers</h2>
      <table>
        <thead><tr><th>Rank</th><th>Name</th><th>Contact</th><th>Total Purchased</th></tr></thead>
        <tbody>
          {topSuppliers.map((ts, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{ts.name}</td>
              <td>{ts.contact || '-'}</td>
              <td>{formatPKR(ts.totalSpend)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={exportTopSuppliersCSV}>Export Top Suppliers</button>

      {/* Inventory Summary */}
      <h2>Current Inventory Summary</h2>
      <div style={{ background: '#e8f5e8', padding: '25px', borderRadius: '10px', margin: '30px 0' }}>
        <p><strong>Total Items in Stock:</strong> {inventorySummary.totalItems || 0}</p>
        <p><strong>Total Stock Value:</strong> {formatPKR(inventorySummary.totalValue || 0)}</p>
        <p><strong>Low Stock Items:</strong> {inventorySummary.lowStockCount || 0}</p>
      </div>
      <button onClick={exportInventoryCSV}>Export Inventory Summary</button>

      {/* Customer Detailed Report */}
      <h2>Customer Detailed Report</h2>
      <div style={{ margin: '20px 0' }}>
        <select value={selectedCustomer} onChange={e => setSelectedCustomer(e.target.value)}>
          <option value="">Select Customer</option>
          {customers.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <button onClick={fetchCustomerReport} style={{ marginLeft: '10px' }}>View Report</button>
      </div>
      {customerReport && (
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
          <h3>{customerReport.name}</h3>
          <p><strong>Outstanding Credit:</strong> {formatPKR(customerReport.credit)}</p>

          <h3>Sales History (with Product Details)</h3>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Total</th>
                <th>Items</th>
              </tr>
            </thead>
            <tbody>
              {customerReport.sales.map(s => (
                <tr key={s._id}>
                  <td>{new Date(s.date).toLocaleDateString()}</td>
                  <td>{formatPKR(s.total)}</td>
                  <td>
                    {s.items.map(i => (
                      <div key={i._id || Math.random()}>
                        • {i.productId?.name || 'Unknown Product'} (SKU: {i.productId?.sku || 'N/A'}) x {i.qty} @ {formatPKR(i.price)}
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Supplier Detailed Report */}
      <h2>Supplier Detailed Report</h2>
      <div style={{ margin: '20px 0' }}>
        <select value={selectedSupplier} onChange={e => setSelectedSupplier(e.target.value)}>
          <option value="">Select Supplier</option>
          {suppliers.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
        </select>
        <button onClick={fetchSupplierReport} style={{ marginLeft: '10px' }}>View Report</button>
      </div>
      {supplierReport && (
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
          <h3>{supplierReport.name}</h3>

          <h3>Purchases History (with Product Details)</h3>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Total</th>
                <th>Items</th>
              </tr>
            </thead>
            <tbody>
              {supplierReport.purchases.map(p => (
                <tr key={p._id}>
                  <td>{new Date(p.date).toLocaleDateString()}</td>
                  <td>{formatPKR(p.total)}</td>
                  <td>
                    {p.items.map(i => (
                      <div key={i._id || Math.random()}>
                        • {i.productId?.name || 'Unknown Product'} (SKU: {i.productId?.sku || 'N/A'}) x {i.qty} @ {formatPKR(i.cost)}
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Reports;