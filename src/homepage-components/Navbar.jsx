import React from "react";
import { useNavigate } from "react-router-dom";
import logo from '../assets/homepage/logo.jpeg'

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <img src={logo} alt="Vaid PR Logo" className="logo-img" />
      <nav>
        {["Home", "About", "Services", "Portfolio", "Clients", "Contact"].map((item) => (
          <button 
            key={item} 
            className="nav-button" 
            onClick={() => navigate(`/${item.toLowerCase()}`)}
          >
            {item}
          </button>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;
