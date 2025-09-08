import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-2.5 fixed left-0 right-0 top-0 z-50">
      <div className="flex flex-wrap justify-between items-center">
        <div className="flex justify-start items-center">
          <Link to="/" className="flex items-center">
            <span className="self-center text-2xl font-semibold whitespace-nowrap text-primary-700">SkillForge</span>
          </Link>
        </div>

        <div className="flex items-center lg:order-2">
          {/* Profile dropdown button */}
          <button
            type="button"
            className="flex items-center text-sm rounded-full focus:ring-4 focus:ring-gray-300 ml-2"
            onClick={toggleProfileMenu}
          >
            <span className="sr-only">Open user menu</span>
            <div className="w-8 h-8 rounded-full bg-primary-700 flex items-center justify-center text-white">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <span className="ml-2 hidden md:inline-block">{user?.name || 'User'}</span>
          </button>
          
          {/* Profile dropdown menu */}
          {isProfileMenuOpen && (
            <div className="absolute top-12 right-4 z-50 my-4 text-base list-none bg-white divide-y divide-gray-100 rounded shadow">
              <div className="px-4 py-3">
                <span className="block text-sm text-gray-900">{user?.name}</span>
                <span className="block text-sm font-medium text-gray-500 truncate">{user?.email}</span>
              </div>
              <ul className="py-1">
                <li>
                  <Link
                    to={`/dashboard/${user?.role?.toLowerCase()}`}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setIsProfileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setIsProfileMenuOpen(false)}
                  >
                    Profile
                  </Link>
                </li>
                <li>
                  <Link
                    to="/settings"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setIsProfileMenuOpen(false)}
                  >
                    Settings
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => {
                      logout();
                      setIsProfileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Sign out
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;