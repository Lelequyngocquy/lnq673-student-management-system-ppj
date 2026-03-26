import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand shadow-sm bg-white">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <i className="bi bi-house-door-fill"></i> Home
        </Link>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link rounded" to="/manage">
                <i className="bi bi-people-fill"></i> Students
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link rounded" to="/courses">
                <i className="bi bi-journals"></i> Courses
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link rounded" to="/fees">
                <i className="bi bi-currency-dollar"></i> Fees
              </Link>
            </li>
          </ul>
          <ul className="navbar-nav ms-auto"> {/* Đẩy Setting về cuối */}
            <li className="nav-item">
              <Link className="nav-link rounded" to="/setting">
                <i className="bi bi-person-fill-gear"></i> User
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>    
  );
};

export default Navbar;
