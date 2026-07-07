import React, { useState } from 'react';
import { FaTachometerAlt, FaBoxOpen, FaUserShield, FaCog, FaBars } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import { Button } from 'react-bootstrap';

function SideBar() {
  const [isOpen, setIsOpen] = useState(true);

  const linkStyle = {
    color: '#fff',
    fontWeight: '500',
    padding: '0.75rem 1rem',
    borderRadius: '0.375rem',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    transition: '0.2s',
  };

  const activeStyle = {
    backgroundColor: '#0d6efd',
    color: '#fff',
  };

  return (
    <>
      {/* Toggle Button for small screens */}
      <div className="d-md-none p-2 bg-primary text-white">
        <Button variant="light" size="sm" onClick={() => setIsOpen(!isOpen)}>
          <FaBars />
        </Button>
      </div>

      {/* Sidebar */}
      {isOpen && (
        <div
          className="d-flex flex-column"
          style={{
            width: '250px',
            minHeight: '100%',
            backgroundColor: '#343a40',
            padding: '1.5rem 1rem',
            borderRight: '1px solid #222',
          }}
        >
          <h4 className="fw-bold text-center mb-4 text-white">Admin Panel</h4>

          <nav className="d-flex flex-column gap-2">
            <NavLink
              to="/admin/home"
              style={({ isActive }) =>
                isActive ? { ...linkStyle, ...activeStyle } : linkStyle
              }
            >
              <FaTachometerAlt className="me-2" /> Dashboard
            </NavLink>

            <NavLink
              to="/admin/manageproducts"
              style={({ isActive }) =>
                isActive ? { ...linkStyle, ...activeStyle } : linkStyle
              }
            >
              <FaBoxOpen className="me-2" /> Manage Products
            </NavLink>

            <NavLink
              to="/admin/manageusers"
              style={({ isActive }) =>
                isActive ? { ...linkStyle, ...activeStyle } : linkStyle
              }
            >
              <FaUserShield className="me-2" /> Manage Users
            </NavLink>

            <NavLink
              to="/admin/settings"
              style={({ isActive }) =>
                isActive ? { ...linkStyle, ...activeStyle } : linkStyle
              }
            >
              <FaCog className="me-2" /> Settings
            </NavLink>
          </nav>
        </div>
      )}
    </>
  );
}

export default SideBar;
