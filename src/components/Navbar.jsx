import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between; /* Brand on left, links on right */
  align-items: center;
  background: #1a202c;
  padding: 16px 40px;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const Brand = styled(Link)`
  color: #ffffff;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: 0.5px;

  /* Just a little styling flair for the brand name */
  span {
    color: #3182ce; 
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 24px;
`;

const StyledLink = styled(Link)`
  color: #e2e8f0;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: color 0.2s ease-in-out;
  
  &:hover {
    color: #63b3ed;
  }

  &.focus, &:focus {
    color: #3182ce;
  }
`;

const Navbar = () => {
  return (
    <Nav>
      <Brand to="/">
        Care<span>Sync</span>
      </Brand>
      
      <NavLinks>
        <StyledLink to="/">Appointments</StyledLink>
        <StyledLink to="/add">Add New</StyledLink>
        <StyledLink to="/overview">Doctor Overview</StyledLink>
      </NavLinks>
    </Nav>
  );
};

export default Navbar;