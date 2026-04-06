import React from "react";
import { Link } from "react-router-dom";
import "../styles.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="20" cy="20" r="18" fill="#ff6b35" />
          <path d="M15 15 L20 20 L25 15 L25 25 L20 30 L15 25 Z" fill="white" />
          <circle cx="30" cy="20" r="3" fill="#ff6b35" />
        </svg>
      </div>
      <div className="header-title">
        <h1>MovieFlow</h1>
      </div>
      <nav className="nav-menu">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/watchlist" className="nav-link">
          My List
        </Link>
        <Link to="/trending" className="nav-link">
          Trending
        </Link>
        <Link to="/new" className="nav-link">
          New & Popular
        </Link>
      </nav>
    </header>
  );
}
