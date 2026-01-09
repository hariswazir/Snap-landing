import { useState } from "react";
import "./Navbar.css";
import todoSvg from "../assets/icon-todo.svg";
import planningSvg from "../assets/icon-planning.svg";
import reminderSvg from "../assets/icon-reminders.svg";
import calendarSvg from "../assets/icon-calendar.svg";

function Navbar() {
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  const featureItems = [
    { icon: todoSvg, label: "Todo List" },
    { icon: calendarSvg, label: "Calendar" },
    { icon: reminderSvg, label: "Reminders" },
    { icon: planningSvg, label: "Planning" },
  ];

  return (
    <nav className="navbar">
      <div className="logo">snap</div>

      <ul className="menu">
        <li
          className="menu-item"
          onMouseEnter={() => setFeaturesOpen(true)}
          onMouseLeave={() => setFeaturesOpen(false)}
        >
          Features
          {featuresOpen && (
            <div className="dropdown">
              {featureItems.map((item, index) => (
                <div className="dropdown-item" key={index}>
                  <img src={item.icon} alt={item.label} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </li>

        <li
          className="menu-item"
          onMouseEnter={() => setCompanyOpen(true)}
          onMouseLeave={() => setCompanyOpen(false)}
        >
          Company
          {companyOpen && (
            <div className="dropdown compnay">
              <div className="dropdown">
  <div className="dropdown-item no-icon">
    <span>History</span>
  </div>
  <div className="dropdown-item no-icon">
    <span>Our Team</span>
  </div>
  <div className="dropdown-item no-icon">
    <span>Blog</span>
  </div>
</div>

            </div>
          )}
        </li>

        <li>Careers</li>
        <li>About</li>
      </ul>

      <div className="auth">
        <button className="login">Login</button>
        <button className="register">Register</button>
      </div>
    </nav>
  );
}

export default Navbar;
