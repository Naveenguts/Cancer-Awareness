import styled from "styled-components";
import { Link } from "react-router-dom";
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
`;

const Brand = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  font-weight: 900;
  color: #6b2b7a;
  min-width: fit-content;
  
  div:first-child {
    font-size: 16px;
  }
  
  div:last-child {
    font-size: 11px;
    color: #888;
    font-weight: 500;
    letter-spacing: 0.5px;
  }
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 24px;
  align-items: center;
  flex-wrap: wrap;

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
  }

  .donate {
    background: linear-gradient(135deg, #6b2b7a 0%, #8b3b8a 100%);
    color: #fff;
    padding: 10px 20px;
    border-radius: 6px;
    transition: all 0.3s ease;
    border: 2px solid transparent;
    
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
  return (
    <>
      <TopBar>
        <div>
          CANCER HELPLINE: <strong style={{ color: "#6b2b7a", marginLeft: 6 }}>1800-22-1951</strong>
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

        <NavLinks>
          <Link to="/" style={{ color: "#333", textDecoration: "none" }}>Awareness</Link>
          <Link to="/screening" style={{ color: "#333", textDecoration: "none" }}>Screening</Link>
          <Link to="/cancer-cure" style={{ color: "#333", textDecoration: "none" }}>Cancer Cure</Link>
          <Link to="/survivorship" style={{ color: "#333", textDecoration: "none" }}>Survivorship & Rehabilitation</Link>
          <Link to="/donate" className="donate" style={{ background: "#6b2b7a", color: "#fff", padding: "8px 12px", borderRadius: 6, textDecoration: "none" }}>Donate Now</Link>
        </NavLinks>
      </Nav>
    </>
  );
}
