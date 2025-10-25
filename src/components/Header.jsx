import React from 'react';
import { NavLink } from 'react-router-dom';


function Header() {
  return (
    <header className="header">
      <div className="logo">Explore World</div>
      <nav className="nav">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/about" className="nav-link">About</NavLink>
        <NavLink to="/contact" className="nav-link">Contact</NavLink>
      </nav>
    </header>
  );
}

export default Header;
