import { useContext } from 'react';
import { assets } from '../assets/assets';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const navigate = useNavigate();
  const { setShowRecruiterLogin } = useContext(AppContext);

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      {/* Inner container for centered content */}
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-8 py-3">
        
        {/* Logo */}
        <div
          onClick={() => navigate('/')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <img
            src={assets.hirepoint_logo}
            alt="HirePoint Logo"
            className="w-24 sm:w-28 md:w-32 h-auto"
          />
        </div>

        {/* Right Section */}
        {user ? (
          <div className="flex items-center gap-3 text-sm sm:text-base flex-wrap">
            <Link
              to="/applications"
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Applied Jobs
            </Link>
            <span className="hidden sm:block">|</span>
            <p className="hidden sm:block text-gray-600">
              Hi, {user.firstName + ' ' + user.lastName}
            </p>
            <UserButton />
          </div>
        ) : (
          <div className="flex items-center gap-3 sm:gap-4 text-sm sm:text-base flex-wrap">
            <button
              onClick={() => setShowRecruiterLogin(true)}
              className="text-gray-600 hover:text-blue-600 transition"
            >
              Recruiter Login
            </button>
            <button
              onClick={() => openSignIn()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-7 py-2 rounded-full transition"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
