/* (Same as previous) */
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ role, setRole }) => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    setRole(null);
    navigate('/login');
  };

  if (!role) return null;

  return (
    <nav>
      <ul>
        <li><Link to="/dashboard">Dashboard</Link></li>
        {(role === 'Owner' || role === 'Staff') && (
          <>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/suppliers">Suppliers</Link></li>
            <li><Link to="/customers">Customers</Link></li>
            <li><Link to="/sales">Sales</Link></li>
            <li><Link to="/purchases">Purchases</Link></li>
          </>
        )}
        {(role === 'Owner' || role === 'Accountant') && (
          <li><Link to="/reports">Reports</Link></li>
        )}
        <li><button onClick={logout}>Logout ({role})</button></li>
      </ul>
    </nav>
  );
};

export default Navbar;