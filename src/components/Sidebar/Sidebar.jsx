import { NavLink } from 'react-router-dom';
import { HelpCircle, LayoutDashboard, Tag, Users, Building, User, Settings } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h4 className="sidebar-title">НАВІГАЦІЯ</h4>
        <nav className="sidebar-nav">
          <NavLink to="/" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'} end>
            <LayoutDashboard size={18} />
            <span>Питання</span>
            <span className="badge nav-badge">142</span>
          </NavLink>
          <NavLink to="/tags" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <Tag size={18} />
            <span>Теги</span>
          </NavLink>
          <NavLink to="/users" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <Users size={18} />
            <span>Користувачі</span>
          </NavLink>
          <NavLink to="/companies" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <Building size={18} />
            <span>Компанії</span>
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-section">
        <h4 className="sidebar-title">МІЙ АКАУНТ</h4>
        <nav className="sidebar-nav">
          <NavLink to="/profile" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <User size={18} />
            <span>Профіль</span>
          </NavLink>
          <NavLink to="/settings" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <Settings size={18} />
            <span>Налаштування</span>
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-section mt-auto">
        <h4 className="sidebar-title">ПІДТРИМКА</h4>
        <nav className="sidebar-nav">
          <NavLink to="/help" className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <HelpCircle size={18} />
            <span>Довідка</span>
          </NavLink>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
