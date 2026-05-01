import React from 'react';
import { Search, Bell, Moon, Sun, Download } from 'lucide-react';
import './Header.css';

const Header = ({ theme, toggleTheme }) => {
  return (
    <header className="header">
      <div className="search-bar glass">
        <Search size={18} className="search-icon" />
        <input type="text" placeholder="Search analytics..." />
      </div>

      <div className="header-actions">
        <button className="icon-btn glass" onClick={toggleTheme} title="Toggle Theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        <button className="icon-btn glass" title="Notifications">
          <Bell size={20} />
          <span className="badge"></span>
        </button>
        
        <button className="btn btn-primary shadow-sm">
          <Download size={18} />
          <span>Export</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
