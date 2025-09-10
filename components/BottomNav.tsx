
import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon from './Icon';

const BottomNav: React.FC = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center w-full text-xs transition-colors duration-200 ${
      isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'
    }`;

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-[0_-2px_5px_-1px_rgba(0,0,0,0.1)] z-40 md:hidden">
      <nav className="flex justify-around h-16">
        <NavLink to="/" className={navLinkClass}>
          <Icon name="home" className="w-6 h-6 mb-1" />
          <span>Home</span>
        </NavLink>
        <NavLink to="/wishlist" className={navLinkClass}>
          <Icon name="bookmark" className="w-6 h-6 mb-1" />
          <span>Wishlist</span>
        </NavLink>
        <NavLink
          to="/add"
          className="flex flex-col items-center justify-center -mt-4"
        >
          <div className="bg-blue-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
            <Icon name="add" className="w-8 h-8" />
          </div>
        </NavLink>
        <NavLink to="/messages" className={navLinkClass}>
          <Icon name="chat" className="w-6 h-6 mb-1" />
          <span>Messages</span>
        </NavLink>
        <NavLink to="/profile" className={navLinkClass}>
          <Icon name="user" className="w-6 h-6 mb-1" />
          <span>Profile</span>
        </NavLink>
      </nav>
    </footer>
  );
};

export default BottomNav;
