import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-herb-100">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🌿</span>
          <span className="font-display text-xl font-bold text-herb-700">Digital Herbal Garden</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-herb-600 transition-colors">Home</Link>
          <Link to="/plants" className="hover:text-herb-600 transition-colors">Plants</Link>
          <Link to="/remedies" className="hover:text-herb-600 transition-colors">Remedies</Link>
          <Link to="/doctors" className="hover:text-herb-600 transition-colors">Doctors</Link>
          <Link to="/feedback" className="hover:text-herb-600 transition-colors">Feedback</Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="hover:text-herb-600 transition-colors">Admin</Link>
          )}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Hi, <strong>{user.name}</strong></span>
              <button onClick={handleLogout} className="btn-secondary text-sm py-1.5">Logout</button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-secondary text-sm py-1.5">Login</Link>
              <Link to="/register" className="btn-primary text-sm py-1.5">Register</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-gray-600" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 flex flex-col gap-3 text-sm">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-gray-700">Home</Link>
          <Link to="/plants" onClick={() => setMenuOpen(false)} className="text-gray-700">Plants</Link>
          <Link to="/remedies" onClick={() => setMenuOpen(false)} className="text-gray-700">Remedies</Link>
          <Link to="/doctors" onClick={() => setMenuOpen(false)} className="text-gray-700">Doctors</Link>
          <Link to="/feedback" onClick={() => setMenuOpen(false)} className="text-gray-700">Feedback</Link>
          {user ? (
            <button onClick={handleLogout} className="text-left text-red-500">Logout</button>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-herb-600">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="text-herb-600">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
