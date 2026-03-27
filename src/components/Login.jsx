/* (Same as previous) */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../api/index';

const Login = ({ setRole }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ username: '', password: '', role: 'Staff' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        await register(form);
        alert('User registered! Now login.');
        setIsRegister(false);
      } else {
        const res = await login({ username: form.username, password: form.password });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        setRole(res.data.role);
        navigate('/dashboard');
      }
    } catch (err) {
      alert(err.response?.data?.msg || 'Error');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto' }}>
      <h1>{isRegister ? 'Register (Owner only)' : 'Login'}</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        {isRegister && (
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option>Owner</option>
            <option>Staff</option>
            <option>Accountant</option>
          </select>
        )}
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      </form>
      <button onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'Back to Login' : 'Register New User (Owner only)'}
      </button>
    </div>
  );
};

export default Login;