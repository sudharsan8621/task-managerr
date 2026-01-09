import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Navbar as BsNavbar, Nav, Container, Button, Dropdown } from 'react-bootstrap';
import { FiHome, FiList, FiUser, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <BsNavbar bg="white" expand="lg" className="shadow-sm sticky-top">
      <Container>
        <BsNavbar.Brand as={Link} to="/dashboard" className="fw-bold text-primary">
          📋 Task Manager
        </BsNavbar.Brand>
        
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
        
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link
              as={Link}
              to="/dashboard"
              className={`d-flex align-items-center ${isActive('/dashboard') ? 'text-primary fw-medium' : ''}`}
            >
              <FiHome className="me-1" /> Dashboard
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/tasks"
              className={`d-flex align-items-center ${isActive('/tasks') ? 'text-primary fw-medium' : ''}`}
            >
              <FiList className="me-1" /> Tasks
            </Nav.Link>
          </Nav>
          
          <Nav>
            <Dropdown align="end">
              <Dropdown.Toggle
                variant="light"
                id="dropdown-user"
                className="d-flex align-items-center border-0"
              >
                <div
                  className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                  style={{ width: '32px', height: '32px', fontSize: '14px' }}
                >
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="d-none d-md-inline">{user?.name || 'User'}</span>
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item as={Link} to="/profile">
                  <FiUser className="me-2" /> Profile
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogout} className="text-danger">
                  <FiLogOut className="me-2" /> Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;