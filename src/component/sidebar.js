import React from 'react';

const Sidebar = ({ isExpanded, toggleSidebar }) => {
  const menuItems = [
    { icon: "🏠", label: "Home" },
    { icon: "🔧", label: "Services" },
    { icon: "👨‍⚕️", label: "Doctors" },
    { icon: "⭐", label: "Reviews" },
    { icon: "📞", label: "Contact" },
    { icon: "👤", label: "Profile" }
  ];

  return (
    <div className={`sidebar ${isExpanded ? 'expanded' : 'collapsed'}`}>
      <button className="toggle-btn" onClick={toggleSidebar}>
        {isExpanded ? '◀' : '▶'}
      </button>
      <ul className="nav flex-column">
        {menuItems.map((item, index) => (
          <li key={index} className="nav-item">
            <a className="nav-link" href="#">
              <span className="icon">{item.icon}</span>
              {isExpanded && <span className="label">{item.label}</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
