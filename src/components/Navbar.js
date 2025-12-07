import styled from "styled-components";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FaRibbon } from "react-icons/fa";

const TopBar = styled.div`
  background: linear-gradient(135deg, #6b2b7a 0%, #8b3b8a 100%);
  color: #fff;
  font-size: 13px;
  padding: 8px 18px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: 500;
  letter-spacing: 0.3px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  
  @media (max-width: 720px) {
    font-size: 11px;
    padding: 6px 12px;
    letter-spacing: 0.2px;
  }
`;

const UtilityNav = styled.div`
  background: #fff;
  display: flex;
  justify-content: center;
  gap: 24px;
  padding: 12px 18px;
  font-size: 13px;
  border-bottom: 1px solid #f0f0f0;
  flex-wrap: wrap;

  @media (max-width: 720px) {
    display: none;
  }

  a { 
    color: #555;
    text-decoration: none;
    font-weight: 500;
    transition: all 0.3s ease;
    padding: 4px 0;
    border-bottom: 2px solid transparent;
    
    &:hover {
      color: #6b2b7a;
      border-bottom-color: #e8852f;
    }
  }
`;

const Nav = styled.header`
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  padding: 12px 18px;
  color: #222;
  display: flex;
  gap: 24px;
  justify-content: space-between;
  align-items: center;
  font-size: 15px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  position: sticky;
  top: 0;
  z-index: 60;
  flex-wrap: wrap;

  @media (max-width: 720px) {
    gap: 12px;
    padding: 14px 16px;
    justify-content: space-between;
  }
`;

const MenuToggle = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 18px;
  border-radius: 8px;
  border: 2px solid #6b2b7a;
  background: #fff;
  color: #6b2b7a;
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(107, 43, 122, 0.15);
  transition: all 0.25s ease;

  &:hover {
    background: #6b2b7a;
    color: #fff;
    box-shadow: 0 4px 12px rgba(107, 43, 122, 0.25);
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 720px) {
    display: inline-flex;
  }
`;

const Brand = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  font-weight: 900;
  color: #6b2b7a;
  min-width: fit-content;
  flex-shrink: 0;

  @media (max-width: 720px) {
    gap: 8px;
    
    svg {
      width: 24px !important;
      height: 24px !important;
    }
  }
  
  div:first-child {
    font-size: 16px;
    
    @media (max-width: 720px) {
      font-size: 14px;
    }
  }
  
  div:last-child {
    font-size: 11px;
    color: #888;
    font-weight: 500;
    letter-spacing: 0.5px;
    
    @media (max-width: 720px) {
      font-size: 10px;
    }
  }
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 24px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    gap: 16px;
  }

  @media (max-width: 720px) {
    width: 100%;
    justify-content: center;
    gap: 12px;
    flex-direction: column;
    align-items: stretch;
    background: #fff;
    padding: 10px 0 12px 0;
    border-top: 1px solid #f0f0f0;
    box-shadow: 0 10px 30px rgba(0,0,0,0.08);
    display: ${(props) => (props.$open ? "flex" : "none")};
  }

  .mobile-utility {
    display: none;
    flex-direction: column;
    gap: 0;
    padding: 0 12px 8px 12px;
    border-bottom: 1px solid #e8e8e8;
    margin-bottom: 8px;

    a {
      color: #555;
      font-weight: 500;
      font-size: 14px;
      padding: 12px 14px;
      border-radius: 6px;
      transition: background 0.2s ease, color 0.2s ease;

      &:hover {
        background: #f9f6fc;
        color: #6b2b7a;
      }
    }

    @media (max-width: 720px) {
      display: flex;
    }
  }

  a {
    color: #333;
    text-decoration: none;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    padding: 6px 0;
    position: relative;
    
    &:hover {
      color: #6b2b7a;
      
      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: #e8852f;
        border-radius: 1px;
      }
    }

    @media (max-width: 720px) {
      padding: 12px 14px;
      border-radius: 6px;
      width: calc(100% - 24px);
      margin: 0 12px;
      text-align: left;
      background: #fff;
      border: 1px solid #e8e8e8;
      font-size: 15px;
      font-weight: 600;
      
      &:hover {
        background: #f9f6fc;
        border-color: #6b2b7a;
      }
    }
  }

  .donate {
    background: linear-gradient(135deg, #6b2b7a 0%, #8b3b8a 100%);
    color: #fff;
    padding: 10px 20px;
    border-radius: 6px;
    transition: all 0.3s ease;
    border: 2px solid transparent;

    @media (max-width: 720px) {
      padding: 14px 18px;
      width: calc(100% - 24px);
      margin: 8px 12px 0 12px;
      text-align: center;
      font-size: 16px;
      font-weight: 700;
      border-radius: 8px;
    }
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(107, 43, 122, 0.3);
    }
    
    &::after {
      display: none !important;
    }
  }
`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCloseMenu = () => setMenuOpen(false);

  return (
    <>
      <TopBar>
        <div>
          CANCER HELPLINE: <strong style={{ color: "#fff", marginLeft: 6 }}>1800-22-1951</strong>
        </div>
      </TopBar>

      <UtilityNav aria-label="Utility navigation">
        <Link to="/" style={{ color: "#666", textDecoration: "none" }}>Home</Link>
        <Link to="/about" style={{ color: "#666", textDecoration: "none" }}>About Us</Link>
        <Link to="/cancer-info" style={{ color: "#666", textDecoration: "none" }}>Cancer Info</Link>
        <Link to="/partner" style={{ color: "#666", textDecoration: "none" }}>Partner With Us</Link>
        <Link to="/whats-new" style={{ color: "#666", textDecoration: "none" }}>What's New</Link>
        <Link to="/gallery" style={{ color: "#666", textDecoration: "none" }}>Gallery</Link>
        <Link to="/careers" style={{ color: "#666", textDecoration: "none" }}>Careers</Link>
        <Link to="/events" style={{ color: "#666", textDecoration: "none" }}>Events</Link>
        <Link to="/contact" style={{ color: "#666", textDecoration: "none" }}>Contact Us</Link>
      </UtilityNav>

      <Nav role="navigation" aria-label="Main navigation">
        <Brand>
          <FaRibbon size={28} aria-hidden style={{ color: "#6b2b7a" }} />
          <div>
            <div style={{ fontSize: 14 }}>Indian Cancer Society</div>
            <div style={{ fontSize: 11, color: "#777" }}>Rise Against Cancer</div>
          </div>
        </Brand>

        <MenuToggle
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          ☰ Menu
        </MenuToggle>

        <NavLinks $open={menuOpen}>
          <div className="mobile-utility">
            <Link to="/" onClick={handleCloseMenu} style={{ color: "#555", textDecoration: "none" }}>Home</Link>
            <Link to="/about" onClick={handleCloseMenu} style={{ color: "#555", textDecoration: "none" }}>About Us</Link>
            <Link to="/cancer-info" onClick={handleCloseMenu} style={{ color: "#555", textDecoration: "none" }}>Cancer Info</Link>
            <Link to="/partner" onClick={handleCloseMenu} style={{ color: "#555", textDecoration: "none" }}>Partner With Us</Link>
            <Link to="/whats-new" onClick={handleCloseMenu} style={{ color: "#555", textDecoration: "none" }}>What's New</Link>
            <Link to="/gallery" onClick={handleCloseMenu} style={{ color: "#555", textDecoration: "none" }}>Gallery</Link>
            <Link to="/careers" onClick={handleCloseMenu} style={{ color: "#555", textDecoration: "none" }}>Careers</Link>
            <Link to="/events" onClick={handleCloseMenu} style={{ color: "#555", textDecoration: "none" }}>Events</Link>
            <Link to="/contact" onClick={handleCloseMenu} style={{ color: "#555", textDecoration: "none" }}>Contact Us</Link>
          </div>

          <Link to="/" onClick={handleCloseMenu} style={{ color: "#333", textDecoration: "none" }}>Awareness</Link>
          <Link to="/screening" onClick={handleCloseMenu} style={{ color: "#333", textDecoration: "none" }}>Screening</Link>
          <Link to="/cancer-cure" onClick={handleCloseMenu} style={{ color: "#333", textDecoration: "none" }}>Cancer Cure</Link>
          <Link to="/survivorship" onClick={handleCloseMenu} style={{ color: "#333", textDecoration: "none" }}>Survivorship & Rehabilitation</Link>
          <Link to="/donate" onClick={handleCloseMenu} className="donate" style={{ background: "#6b2b7a", color: "#fff", padding: "8px 12px", borderRadius: 6, textDecoration: "none" }}>Donate Now</Link>
        </NavLinks>
      </Nav>
    </>
  );
}
