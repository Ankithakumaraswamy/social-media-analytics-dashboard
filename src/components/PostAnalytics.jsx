import React, { useState } from 'react';
import { Heart, MessageCircle, Share2 } from 'lucide-react';
import { postAnalyticsData } from '../data/dummyData';
import './PostAnalytics.css';

const PostAnalytics = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filters = ['All', 'Top Performing', 'Recent', 'Low Engagement'];
  
  const filteredPosts = activeFilter === 'All' 
    ? postAnalyticsData 
    : postAnalyticsData.filter(post => post.type === activeFilter);

  return (
    <div className="post-analytics glass-card">
      <div className="pa-header">
        <h3>Post Analytics</h3>
        <div className="pa-filters">
          {filters.map(filter => (
            <button 
              key={filter} 
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      
      <div className="pa-grid">
        {filteredPosts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-img-container">
              <img src={post.image} alt="Post thumbnail" className="post-img" />
              <div className="post-type-badge">{post.type}</div>
            </div>
            
            <div className="post-content">
              <p className="post-caption text-sm text-muted">{post.caption}</p>
              
              <div className="post-stats">
                <div className="stat-item">
                  <Heart size={14} className="stat-icon" />
                  <span>{post.likes}</span>
                </div>
                <div className="stat-item">
                  <MessageCircle size={14} className="stat-icon" />
                  <span>{post.comments}</span>
                </div>
                <div className="stat-item">
                  <Share2 size={14} className="stat-icon" />
                  <span>{post.shares}</span>
                </div>
              </div>
              
              <div className="engagement-bar-container">
                <div className="flex-between mb-2">
                  <span className="text-sm font-medium">Engagement</span>
                  <span className="text-sm font-medium">{post.engagementRate}</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: parseFloat(post.engagementRate) * 10 + '%' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostAnalytics;
