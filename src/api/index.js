import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';  // Change to live backend URL

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers['x-auth-token'] = token;
  return config;
});

export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);

export const getProducts = (params = {}) => api.get('/products', { params });
export const scanBarcode = (sku) => api.get(`/products/scan/${sku}`);
export const addProduct = (data) => api.post('/products', data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export const getSuppliers = () => api.get('/suppliers');
export const addSupplier = (data) => api.post('/suppliers', data);
export const updateSupplier = (id, data) => api.put(`/suppliers/${id}`, data);
export const deleteSupplier = (id) => api.delete(`/suppliers/${id}`);

export const getCustomers = () => api.get('/customers');
export const addCustomer = (data) => api.post('/customers', data);
export const updateCustomer = (id, data) => api.put(`/customers/${id}`, data);
export const deleteCustomer = (id) => api.delete(`/customers/${id}`);

export const getSales = () => api.get('/sales');
export const addSale = (data) => api.post('/sales', data);
export const getSale = (id) => api.get(`/sales/${id}`);

export const getPurchases = () => api.get('/purchases');
export const addPurchase = (data) => api.post('/purchases', data);

export const getDashboard = () => api.get('/dashboard');

export const getReportsSales = (params) => api.get('/reports/sales', { params });
export const getCustomerReport = (id) => api.get(`/reports/customers/${id}`);
export const getSupplierReport = (id) => api.get(`/reports/suppliers/${id}`);
export const getProfit = (params) => api.get('/reports/profit', { params });
export const getPurchasesReport = (params = {}) => api.get('/reports/purchases', { params });
export const getTopProducts = (params = {}) => api.get('/reports/top-products', { params });
export const getTopCustomers = (params = {}) => api.get('/reports/top-customers', { params });
export const getTopSuppliers = (params = {}) => api.get('/reports/top-suppliers', { params });
export const getInventorySummary = () => api.get('/reports/inventory-summary');