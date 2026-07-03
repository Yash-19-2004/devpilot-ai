import "../css/Sidebar.css";

import {
  FaHome,
  FaCode,
  FaBug,
  FaFileAlt,
  FaDatabase,
  FaSearch,
  FaPlug,
  FaGitAlt,
  FaRobot,
} from "react-icons/fa";

function Sidebar({ selectedTool, setSelectedTool }) {

  const menuItems = [
    { name: "Dashboard", icon: <FaHome /> },
    { name: "Code Review", icon: <FaCode /> },
    { name: "Bug Finder", icon: <FaBug /> },
    { name: "README Generator", icon: <FaFileAlt /> },
    { name: "SQL Generator", icon: <FaDatabase /> },
    { name: "Regex Generator", icon: <FaSearch /> },
    { name: "API Docs", icon: <FaPlug /> },
    { name: "Commit Message", icon: <FaGitAlt /> },
    { name: "AI Assistant", icon: <FaRobot /> },
  ];

  return (
    <aside className="sidebar">
      <ul>
        {menuItems.map((item) => (
          <li
            key={item.name}
            className={selectedTool === item.name ? "active" : ""}
            onClick={() => setSelectedTool(item.name)}
          >
            {item.icon}
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;