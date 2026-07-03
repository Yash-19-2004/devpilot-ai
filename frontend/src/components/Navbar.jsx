import "../css/Navbar.css";

import {
  FaGithub,
  FaMoon,
  FaCog,
  FaUserCircle,
} from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">

        <h2>DevPilot AI</h2>

      </div>

      <div className="nav-icons">

        <FaMoon className="icon" />

        <FaGithub className="icon" />

        <FaCog className="icon" />

        <FaUserCircle className="icon" />

      </div>

    </nav>
  );
}

export default Navbar;