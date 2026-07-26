import React from 'react';
import { Link } from 'react-router-dom';
const facilityImg = "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80";

const AboutPreview = () => {
  return (
    <section id="home-about" className="home-about section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0" data-aos="fade-right" data-aos-delay="200">
            <div className="about-content">
              <h2 className="section-heading">Klinik Kecantikan Premium & Terpercaya</h2>
              <p className="lead-text">Selama lebih dari 15 tahun, Mahamora Aesthetic Clinic telah berkomitmen menghadirkan layanan estetika terbaik yang menggabungkan keahlian medis dermatologi dengan teknologi tercanggih.</p>

              <p>Tim dokter spesialis kami bekerja secara kolaboratif untuk merancang rencana perawatan kulit personal yang disesuaikan secara khusus demi mencapai kesehatan kulit optimal dan alami yang bersinar.</p>

              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number">15,000+</div>
                  <div className="stat-label">Pasien Terlayani</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">15+</div>
                  <div className="stat-label">Tahun Pengalaman</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">25+</div>
                  <div className="stat-label">Staf Medis Ahli</div>
                </div>
              </div>

              <div className="cta-section">
                <Link to="/about" className="btn btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
                  Tentang Mahamora
                </Link>
              </div>
            </div>
          </div>

          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="300">
            <div className="about-visual">
              <div className="main-image">
                <img src={facilityImg} alt="Modern medical facility" className="img-fluid" />
              </div>
              <div className="floating-card">
                <div className="card-content">
                  <div className="icon">
                    <i className="bi bi-heart-pulse"></i>
                  </div>
                  <div className="card-text">
                    <h4>Konsultasi Kulit</h4>
                    <p>Dukungan medis penuh dari dokter ahli</p>
                  </div>
                </div>
              </div>
              <div className="experience-badge">
                <div className="badge-content">
                  <span className="years">15+</span>
                  <span className="text">Tahun Layanan Terpercaya</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
