import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="footer position-relative">
      {/* Main Footer */}
      <div className="footer-top py-5" style={{ background: 'var(--heading-color)' }}>
        <div className="container">
          <div className="row g-4">
            {/* Brand Column */}
            <div className="col-lg-4 col-md-6">
              <Link to="/" className="d-inline-block mb-3 text-decoration-none">
                <h4 className="fw-bold mb-0" style={{ color: '#fff', fontSize: '1.6rem', letterSpacing: '-0.5px' }}>
                  Mahamora
                </h4>
                <small style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
                  Aesthetic Clinic
                </small>
              </Link>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: '1.7', maxWidth: '300px' }}>
                Solusi kecantikan & kesehatan kulit modern. Kami memadukan teknologi medis terkini dengan pelayanan profesional untuk merawat kulit Anda.
              </p>
              <div className="mt-4 d-flex gap-3">
                <a href="#!" aria-label="Instagram" style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', transition: '0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-color)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                ><i className="bi bi-instagram"></i></a>
                <a href="#!" aria-label="Facebook" style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', transition: '0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-color)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                ><i className="bi bi-facebook"></i></a>
                <a href="#!" aria-label="TikTok" style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', transition: '0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-color)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                ><i className="bi bi-tiktok"></i></a>
                <a href="#!" aria-label="WhatsApp" style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', transition: '0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#25d366'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                ><i className="bi bi-whatsapp"></i></a>
              </div>
            </div>

            {/* Navigasi */}
            <div className="col-lg-2 col-md-6 col-6">
              <h6 className="fw-semibold mb-3" style={{ color: '#fff', fontSize: '0.85rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Navigasi</h6>
              <ul className="list-unstyled d-flex flex-column gap-2">
                {[
                  { to: '/', label: 'Beranda' },
                  { to: '/services', label: 'Perawatan' },
                  { to: '/products', label: 'Produk' },
                  { to: '/booking', label: 'Reservasi' },
                  { to: '/consultation', label: 'Konsultasi' },
                ].map(item => (
                  <li key={item.to}>
                    <Link to={item.to} style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', transition: '0.2s', textDecoration: 'none' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                      onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
                    >{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Layanan */}
            <div className="col-lg-2 col-md-6 col-6">
              <h6 className="fw-semibold mb-3" style={{ color: '#fff', fontSize: '0.85rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Perawatan</h6>
              <ul className="list-unstyled d-flex flex-column gap-2">
                {['Perawatan Wajah', 'Laser Estetika', 'Terapi Jerawat', 'Anti Penuaan', 'Skin Booster', 'Filler & Botox'].map(s => (
                  <li key={s}>
                    <Link to="/services" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', transition: '0.2s', textDecoration: 'none' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                      onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
                    >{s}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kontak */}
            <div className="col-lg-4 col-md-6">
              <h6 className="fw-semibold mb-3" style={{ color: '#fff', fontSize: '0.85rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Hubungi Kami</h6>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex gap-3 align-items-start">
                  <i className="bi bi-geo-alt-fill" style={{ color: 'var(--accent-color)', fontSize: '1rem', marginTop: '2px', flexShrink: 0 }}></i>
                  <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', lineHeight: '1.6' }}>
                    Jl. Aesthetic Boulevard No. 123,<br />Jakarta Selatan, Indonesia
                  </span>
                </div>
                <div className="d-flex gap-3 align-items-center">
                  <i className="bi bi-telephone-fill" style={{ color: 'var(--accent-color)', fontSize: '1rem', flexShrink: 0 }}></i>
                  <a href="tel:+6281234567890" style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', textDecoration: 'none' }}>+62 812-3456-7890</a>
                </div>
                <div className="d-flex gap-3 align-items-center">
                  <i className="bi bi-envelope-fill" style={{ color: 'var(--accent-color)', fontSize: '1rem', flexShrink: 0 }}></i>
                  <a href="mailto:info@mahamora.com" style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', textDecoration: 'none' }}>info@mahamora.com</a>
                </div>
                <div className="d-flex gap-3 align-items-center">
                  <i className="bi bi-clock-fill" style={{ color: 'var(--accent-color)', fontSize: '1rem', flexShrink: 0 }}></i>
                  <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem' }}>Senin – Sabtu, 08.00 – 20.00 WIB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="py-3" style={{ background: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(4px)' }}>
        <div className="container">
          <div className="row align-items-center g-2">
            <div className="col-md-6">
              <p className="mb-0 small" style={{ color: 'rgba(255,255,255,0.45)' }}>
                © {currentYear} <strong style={{ color: 'rgba(255,255,255,0.7)' }}>Mahamora Aesthetic Clinic</strong>. Hak cipta dilindungi.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <div className="d-flex gap-3 justify-content-md-end">
                {['Kebijakan Privasi', 'Syarat & Ketentuan', 'Kebijakan Cookie'].map(label => (
                  <a key={label} href="#!" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', textDecoration: 'none', transition: '0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                  >{label}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
