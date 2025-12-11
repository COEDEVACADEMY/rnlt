import React from 'react';
import './PopularMenu.css';

const menuItems = [
  {
    name: 'Nasi Lemak Ayam',
    image: 'https://images.food52.com/tQ1XMY9BuhIokv5S8UvVr6JZFkM=/3f98550d-0c5f-46db-816b-d6a8dcacdac1--2020-1105_nasi-lemak_welcome-to-my-pantry_final_3x2_julia-gartland_170.jpg?w=3840&q=75',
  },
  {
    name: 'Nasi Lemak Special',
    image: 'https://images.food52.com/tQ1XMY9BuhIokv5S8UvVr6JZFkM=/3f98550d-0c5f-46db-816b-d6a8dcacdac1--2020-1105_nasi-lemak_welcome-to-my-pantry_final_3x2_julia-gartland_170.jpg?w=3840&q=75',
  },
  {
    name: 'Nasi Kandar',
    image: 'https://images.food52.com/tQ1XMY9BuhIokv5S8UvVr6JZFkM=/3f98550d-0c5f-46db-816b-d6a8dcacdac1--2020-1105_nasi-lemak_welcome-to-my-pantry_final_3x2_julia-gartland_170.jpg?w=3840&q=75',
  },
  {
    name: 'Jus Alpukat',
    image: 'https://images.food52.com/tQ1XMY9BuhIokv5S8UvVr6JZFkM=/3f98550d-0c5f-46db-816b-d6a8dcacdac1--2020-1105_nasi-lemak_welcome-to-my-pantry_final_3x2_julia-gartland_170.jpg?w=3840&q=75',
  },
];

const PopularMenu = () => {
  return (
    <div className="popular-menu">
      <h2 className="popular-menu-title">Popular Menu</h2>
      <div className="menu-cards">
        {menuItems.map((item, index) => (
          <div className="menu-card" key={index}>
            <img src={item.image} alt={item.name} className="menu-card-image" />
            <div className="menu-card-content">
              <h3 className="menu-card-title">{item.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularMenu;
