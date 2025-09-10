
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              BoiLagbe
            </Link>
          </div>
          <div className="hidden md:block flex-1 max-w-xl mx-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Icon name="search" className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="search"
                name="search"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Search by title, author, or category"
                type="search"
              />
            </div>
          </div>
          <div className="flex items-center">
             <Link to="/profile" className="flex items-center text-gray-600 hover:text-blue-600">
               <img src="https://picsum.photos/seed/alice/100/100" alt="User Avatar" className="h-8 w-8 rounded-full" />
               <span className="hidden sm:inline ml-2 font-medium">Alice</span>
             </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
