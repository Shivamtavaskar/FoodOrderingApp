import { Link } from "react-router-dom";
import { LOGO_URL } from "../utils/constants";
import { useState, useContext } from "react";
import UserContext from "../utils/UserContext";

const Login = "Login";
const LogOut = "LogOut";

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const {user} = useContext(UserContext)

  return (
    <header className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={LOGO_URL}
            alt="logo"
            className="h-12 w-auto object-contain"
          />
        </div>

        {/* Navigation */}
        <nav>
          <ul className="flex items-center space-x-6 text-gray-700 font-medium">
            <li className="hover:text-blue-600 transition">
              <Link to="/">Home</Link>
            </li>

            <li className="hover:text-blue-600 transition">
              <Link to="/about">About</Link>
            </li>

            <li className="hover:text-blue-600 transition">
              <Link to="/contact">Contact</Link>
            </li>

            <li className="hover:text-blue-600 transition">
              <Link to="/grocery">Grocery</Link>
            </li>

            <li className="hover:text-blue-600 transition cursor-pointer">
              Cart
            </li>
            <li className="hover:text-blue-600 transition cursor-pointer">
              {user.name}
            </li>

            {/* Login / Logout Button */}
            <button
              className="ml-4 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
              onClick={() => setIsLoggedIn(!isLoggedIn)}
            >
              {isLoggedIn ? LogOut : Login}
            </button>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
