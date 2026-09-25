import { FiHome, FiUsers, FiShoppingCart, FiBarChart2, FiPackage, FiMenu, FiX } from 'react-icons/fi'
import '../styles/sidebar.css'

function Sidebar({ currentPage, setCurrentPage, isOpen, setIsOpen }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FiHome },
    { id: 'users', label: 'Users', icon: FiUsers },
    { id: 'products', label: 'Products', icon: FiPackage },
    { id: 'orders', label: 'Orders', icon: FiShoppingCart },
    { id: 'analytics', label: 'Analytics', icon: FiBarChart2 },
  ]

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">S</span>
          <span className={`logo-text ${isOpen ? 'show' : ''}`}>Sofia</span>
        </div>
        <button className="close-btn" onClick={() => setIsOpen(false)} aria-label="Close menu">
          <FiX size={24} />
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => {
                setCurrentPage(item.id)
                if (window.innerWidth <= 768) {
                  setIsOpen(false)
                }
              }}
              title={item.label}
              aria-label={item.label}
            >
              <Icon size={20} className="nav-icon" />
              <span className={`nav-label ${isOpen ? 'show' : ''}`}>{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="sidebar-footer">
        <div className={`user-info ${isOpen ? 'show' : ''}`}>
          <div className="user-avatar">Admin</div>
          <div className="user-details">
            <p className="user-name">Administrator</p>
            <p className="user-role">System Admin</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
