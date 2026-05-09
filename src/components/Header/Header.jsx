import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import LoginModal from '../LoginModal/LoginModal';
import './Header.css';

const Header = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-container flex items-center justify-between">
        <Link to="/" className="logo">
          CODEHUB
        </Link>

        <div className="search-bar">
          <Search className="search-icon" size={18} />
          <input type="text" placeholder="Пошук питань, відповідей та тегів..." />
        </div>

        <div className="header-actions flex items-center gap-4">
          <Link to="/ask" className="btn btn-success">+ Задати питання</Link>
          <button className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }} onClick={() => setIsLoginOpen(true)}>Увійти</button>
          <Link to="/profile" className="avatar">
            SK
          </Link>
        </div>
      </div>
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </header>
  );
};

export default Header;
