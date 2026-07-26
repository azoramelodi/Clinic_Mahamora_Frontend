import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [mobileNavActive, setMobileNavActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdowns, setDropdowns] = useState({});
  const location = useLocation();

  // Handle scroll event for sticky header shadow and height
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
        document.body.classList.add('scrolled');
      } else {
        setScrolled(false);
        document.body.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setMobileNavActive(false);
    document.body.classList.remove('mobile-nav-active');
  }, [location]);

  const toggleMobileNav = () => {
    const active = !mobileNavActive;
    setMobileNavActive(active);
    if (active) {
      document.body.classList.add('mobile-nav-active');
    } else {
      document.body.classList.remove('mobile-nav-active');
    }
  };

  const toggleDropdown = (key) => {
    setDropdowns((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <header id="header" className="header fixed-top">
      <div className="topbar d-flex align-items-center" style={{ background: 'var(--heading-color)', padding: '6px 0' }}>
        <div className="container d-flex justify-content-center justify-content-md-between">
          <div className="contact-info d-flex align-items-center gap-4">
            <span className="d-flex align-items-center gap-2" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>
              <i className="bi bi-envelope-fill" style={{ color: 'var(--accent-color)' }}></i>
              <a href="mailto:info@mahamora.com" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none' }}>info@mahamora.com</a>
            </span>
            <span className="d-none d-md-flex align-items-center gap-2" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>
              <i className="bi bi-telephone-fill" style={{ color: 'var(--accent-color)' }}></i>
              +62 812-3456-7890
            </span>
            <span className="d-none d-lg-flex align-items-center gap-2" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>
              <i className="bi bi-clock-fill" style={{ color: 'var(--accent-color)' }}></i>
              Senin – Sabtu, 08.00 – 20.00
            </span>
          </div>
          <div className="d-none d-md-flex align-items-center gap-3">
            <a href="#!" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', transition: '0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            ><i className="bi bi-instagram"></i></a>
            <a href="#!" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', transition: '0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            ><i className="bi bi-tiktok"></i></a>
            <a href="#!" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', transition: '0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#25d366'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            ><i className="bi bi-whatsapp"></i></a>
          </div>
        </div>
      </div>

      <div className="branding d-flex align-items-center">
        <div className="container position-relative d-flex align-items-center justify-content-between">
          <Link to="/" className="logo d-flex align-items-center">
            <h1 className="sitename">Mahamora</h1>
          </Link>

          <nav id="navmenu" className="navmenu">
            <ul>
              <li>
                <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Beranda
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Perawatan
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Produk
                </NavLink>
              </li>
              <li>
                <NavLink to="/booking" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Reservasi
                </NavLink>
              </li>
              <li>
                <NavLink to="/consultation" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Konsultasi
                </NavLink>
              </li>
              <li>
                <Link to="/login" className="btn-get-started d-md-none ms-3 py-2 text-center text-white" style={{ background: 'var(--accent-color)', borderRadius: '4px', padding: '5px 15px' }}>
                  Masuk
                </Link>
              </li>
            </ul>
            <i 
              className={`mobile-nav-toggle d-xl-none bi ${mobileNavActive ? 'bi-x' : 'bi-list'}`} 
              onClick={toggleMobileNav}
            ></i>
          </nav>

          <Link to="/login" className="btn-getstarted d-none d-md-flex align-items-center" style={{ background: 'var(--accent-color)', color: '#fff', padding: '8px 20px', borderRadius: '4px', fontSize: '14px', fontWeight: '500' }}>
            Masuk / Daftar
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
