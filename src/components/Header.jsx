import { FiMenu, FiBell, FiSettings, FiLogOut } from 'react-icons/fi'
import '../styles/header.css'

function Header({ onMenuClick, sidebarOpen }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <FiMenu size={24} />
        </button>
        <h1 className="page-title">Admin Dashboard</h1>
      </div>

      <div className="header-right">
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search..." 
            className="search-input"
          />
        </div>

        <div className="header-icons">
          <button className="icon-btn" title="Notifications">
            <FiBell size={20} />
            <span className="notification-badge">3</span>
          </button>
          <button className="icon-btn" title="Settings">
            <FiSettings size={20} />
          </button>
          <button className="icon-btn" title="Logout">
            <FiLogOut size={20} />
          </button>
        </div>

        <div className="user-profile">
          <div className="profile-avatar">A</div>
        </div>
      </div>
    </header>
  )
}

export default Header
