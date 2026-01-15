import { Link } from "react-router-dom";
import {LOGO_URL} from "../utils/constants";
import { useState } from "react";

const Login = "Login";
const LogOut = "LogOut";

const Header = () => {

  const[isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div className="header">
      <div className="logo">
        <img src={LOGO_URL} alt="logo" />
      </div>

      <div className="nav-items">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="contact">Contact</Link>
          </li>
          <li>
            <Link to="grocery">Grocery</Link>
          </li>
          <li>Cart</li>
          <button
            className="login-btn"
            onClick={() => {
              if (isLoggedIn) setIsLoggedIn(false);
              else setIsLoggedIn(true);
            }}
          >
            {isLoggedIn ? LogOut : Login}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;