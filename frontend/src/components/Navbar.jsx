import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };
  
  const navLinkClass = (path) => {
    return `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive(path)
        ? 'bg-blue-600 text-white'
        : 'text-gray-700 hover:bg-gray-100'
    }`;
  };
  
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-blue-600">
              EMI Calculator
            </Link>
          </div>
          <div className="flex space-x-4">
            <Link to="/" className={navLinkClass('/')}>
              Home
            </Link>
            <Link to="/prepayment" className={navLinkClass('/prepayment')}>
              Prepayment
            </Link>
            <Link to="/comparison" className={navLinkClass('/comparison')}>
              Comparison
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

