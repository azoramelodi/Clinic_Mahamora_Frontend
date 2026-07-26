import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
const heroImg = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80";

// Simple Counter Component to replicate PureCounter in React
const AnimatedCounter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  // Format numbers over 1000 with a trailing plus or clean separation
  if (end >= 1000) {
    return <span>{count.toLocaleString()}+</span>;
  }
  return <span>{count}+</span>;
};

const Hero = () => {
  return (
    <section id="hero" className="hero section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="hero-content">
              <div className="trust-badges mb-4" data-aos="fade-right" data-aos-delay="200">
                <div className="badge-item">
                  <i className="bi bi-shield-check"></i>
                  <span>Terakreditasi Medis</span>
                </div>
                <div className="badge-item">
                  <i className="bi bi-clock"></i>
                  <span>Konsultasi 24/7</span>
                </div>
                <div className="badge-item">
                  <i className="bi bi-star-fill"></i>
                  <span>Rating 4.9/5</span>
                </div>
              </div>

              <h1 data-aos="fade-right" data-aos-delay="300">
                Solusi Kecantikan Kulit Alami & <span className="highlight">Terpercaya</span>
              </h1>

              <p className="hero-description" data-aos="fade-right" data-aos-delay="400">
                Wujudkan kulit sehat, bersih, dan bercahaya bersama Mahamora Aesthetic Clinic. Kami memadukan keahlian dokter dermatologi dengan perawatan berteknologi tinggi untuk hasil maksimal dan aman.
              </p>

              <div className="hero-stats mb-4" data-aos="fade-right" data-aos-delay="500">
                <div className="stat-item">
                  <h3>
                    <AnimatedCounter end={15} />
                  </h3>
                  <p>Tahun Pengalaman</p>
                </div>
                <div className="stat-item">
                  <h3>
                    <AnimatedCounter end={12000} />
                  </h3>
                  <p>Pasien Puas</p>
                </div>
                <div className="stat-item">
                  <h3>
                    <AnimatedCounter end={25} />
                  </h3>
                  <p>Dokter Ahli</p>
                </div>
              </div>

              <div className="hero-actions" data-aos="fade-right" data-aos-delay="600">
                <Link to="/booking" className="btn btn-primary">Daftar Konsultasi</Link>
                <Link to="/services" className="btn btn-outline">
                  <i className="bi bi-magic me-2"></i>
                  Lihat Perawatan
                </Link>
              </div>

              <div className="emergency-contact" data-aos="fade-right" data-aos-delay="700">
                <div className="emergency-icon">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div className="emergency-info">
                  <small>Hubungi Admin (WhatsApp)</small>
                  <strong>+62 812-3456-7890</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-visual" data-aos="fade-left" data-aos-delay="400">
              <div className="main-image">
                <img src={heroImg} alt="Modern Healthcare Facility" className="img-fluid" />
              </div>
              <div className="background-elements">
                <div className="element element-1"></div>
                <div className="element element-2"></div>
                <div className="element element-3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
