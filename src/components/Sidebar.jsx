import React from 'react';
import { Home, BarChart2, Users, Settings, LogOut, MessageSquare } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar glass">
      <div className="sidebar-logo">
        <div className="logo-icon"></div>
        <h2>Aura</h2>
      </div>

      <nav className="sidebar-nav">
        <a href="#" className="nav-item active">
          <Home size={20} />
          <span>Dashboard</span>
        </a>
        <a href="#" className="nav-item">
          <BarChart2 size={20} />
          <span>Analytics</span>
        </a>
        <a href="#" className="nav-item">
          <Users size={20} />
          <span>Audience</span>
        </a>
        <a href="#" className="nav-item">
          <MessageSquare size={20} />
          <span>Posts</span>
        </a>
      </nav>

      <div className="sidebar-bottom">
        <a href="#" className="nav-item">
          <Settings size={20} />
          <span>Settings</span>
        </a>
        
        <div className="profile-section">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" 
            alt="User Avatar" 
            className="avatar"
          />
          <div className="profile-info">
            <h4>lifeofankitha</h4>
            <span className="text-muted text-sm">@lifeofankitha</span>
          </div>
          <button className="logout-btn" title="Logout">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
