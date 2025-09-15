import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-900 p-4 shadow-md flex justify-between items-center">
      {/* Navigation links */}
      <ul className="flex space-x-6 text-white font-semibold text-lg">
        <li>
          <Link to="/" className="hover:text-gray-300">Home</Link>
        </li>
        <li>
          <Link to="/purchase" className="hover:text-gray-300">Purchase</Link>
        </li>
      </ul>

      {/* Cart icon */}
      <FaShoppingCart
        className="text-2xl text-white cursor-pointer hover:text-gray-300"
        onClick={() => navigate('/cart')}
        title="Go to Cart"
      />
    </nav>
  );
}

export default Navbar;
