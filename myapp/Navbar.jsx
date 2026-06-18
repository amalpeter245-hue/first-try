import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-3 flex items-center">
      <h5 className="text-xl font-semibold flex-grow">MyApp</h5>

      <Link
        to="/login"
        className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100"
      >
        Login
      </Link>

      <Link
        to="/signup"
        className="bg-white text-blue-600 px-3 py-1 rounded ml-2 hover:bg-gray-100"
      >
        Signup
      </Link>
    </nav>
  );
};

export default Navbar;