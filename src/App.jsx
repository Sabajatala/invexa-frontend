/* (Same as previous) */
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Suppliers from './components/Suppliers';
import Customers from './components/Customers';
import Sales from './components/Sales';
import Purchases from './components/Purchases';
import Reports from './components/Reports';
import Landing from './components/Landing';
// ... other imports


import { useState } from 'react';

function App() {
  const [role, setRole] = useState(localStorage.getItem('role') || null);

  const PrivateRoute = ({ children, allowed = [] }) => {
    if (!role) return <Navigate to="/login" />;
    if (allowed.length > 0 && !allowed.includes(role)) return <Navigate to="/dashboard" />;
    return children;
  };

  return (
    <Router
       
    future={{ 
      v7_startTransition: true, 
      v7_relativeSplatPath: true 
    }}

  >
      <Navbar role={role} setRole={setRole} />
      <div className="container">
        <Routes>
          
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login setRole={setRole} />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/products" element={<PrivateRoute allowed={['Owner', 'Staff']}><Products /></PrivateRoute>} />
          <Route path="/suppliers" element={<PrivateRoute allowed={['Owner', 'Staff']}><Suppliers /></PrivateRoute>} />
          <Route path="/customers" element={<PrivateRoute allowed={['Owner', 'Staff']}><Customers /></PrivateRoute>} />
          <Route path="/sales" element={<PrivateRoute allowed={['Owner', 'Staff']}><Sales /></PrivateRoute>} />
          <Route path="/purchases" element={<PrivateRoute allowed={['Owner', 'Staff']}><Purchases /></PrivateRoute>} />
          <Route path="/reports" element={<PrivateRoute allowed={['Owner', 'Accountant']}><Reports /></PrivateRoute>} />
          <Route path="*" element={<Navigate to={role ? "/dashboard" : "/login"} />} />
        </Routes>
      </div>
      
    </Router>
  );
}

export default App;