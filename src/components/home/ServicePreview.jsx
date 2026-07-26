import React from 'react';
import { Link } from 'react-router-dom';
const dermatologyImg = "https://plymouthmeetingdermatology.com/wp-content/uploads/2021/12/plym_in_office.jpg";
const laserImg       = "https://silamparitv.disway.id//upload/91e0fb8c3c0514618d6d08096777aa5c.jpeg";
const mainServiceImg = "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=700&q=80";

const ServicePreview = () => {
  return (
    <section id="featured-departments" className="featured-departments section">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Layanan Unggulan Kami</h2>
        <p>Kami menghadirkan rangkaian perawatan kulit dan wajah premium yang disesuaikan khusus untuk kondisi kulit Anda.</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-5">
          {/* Service 1 */}
          <div className="col-lg-6" data-aos="zoom-in" data-aos-delay="100">
            <div className="specialty-card">
              <div className="specialty-content">
                <div className="specialty-meta">
                  <span className="specialty-label">Dermatologi Medis</span>
                </div>
                <h3>Laser Skin Rejuvenation</h3>
                <p>Teknologi laser non-invasif modern untuk meratakan warna kulit wajah, merangsang regenerasi kolagen, dan menyamarkan noda hitam bekas jerawat.</p>
                <div className="specialty-features">
                  <span><i className="bi bi-check-circle-fill"></i>Hasil Terlihat Instan</span>
                  <span><i className="bi bi-check-circle-fill"></i>Downtime Sangat Minim</span>
                </div>
                <Link to="/services/laser-rejuvenation" className="specialty-link">
                  Lihat Detail Perawatan <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
              <div className="specialty-visual">
                <img src={dermatologyImg} alt="Dermatology Treatment" className="img-fluid" />
                <div className="visual-overlay">
                  <i className="bi bi-magic"></i>
                </div>
              </div>
            </div>
          </div>

          {/* Service 2 */}
          <div className="col-lg-6" data-aos="zoom-in" data-aos-delay="200">
            <div className="specialty-card">
              <div className="specialty-content">
                <div className="specialty-meta">
                  <span className="specialty-label">Anti-Aging</span>
                </div>
                <h3>Skin Booster & Hydration</h3>
                <p>Injeksi mikronutrisi Hyaluronic Acid premium untuk melembapkan kulit secara mendalam, mengecilkan pori-pori, dan memberikan efek glowing yang sehat.</p>
                <div className="specialty-features">
                  <span><i className="bi bi-check-circle-fill"></i>Kelembapan Kulit Maksimal</span>
                  <span><i className="bi bi-check-circle-fill"></i>Teknologi Jarum Mikro Presisi</span>
                </div>
                <Link to="/services/facial-glow" className="specialty-link">
                  Lihat Detail Perawatan <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
              <div className="specialty-visual">
                <img src={laserImg} alt="Skin Booster Treatment" className="img-fluid" />
                <div className="visual-overlay">
                  <i className="bi bi-droplet-half"></i>
                </div>
              </div>
            </div>
          </div>

          {/* highlights */}
          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
            <div className="department-highlight">
              <div className="highlight-icon">
                <i className="bi bi-shield-plus"></i>
              </div>
              <h4>Acne Treatment</h4>
              <p>Perawatan intensif menggunakan chemical peeling medis dan terapi cahaya biru untuk membasmi bakteri jerawat.</p>
              <ul className="highlight-list">
                <li>Acne Peeling</li>
                <li>Blue Light Therapy</li>
                <li>Acne Extraction</li>
              </ul>
              <Link to="/services" className="highlight-cta">Selengkapnya</Link>
            </div>
          </div>

          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <div className="department-highlight">
              <div className="highlight-icon">
                <i className="bi bi-people"></i>
              </div>
              <h4>Facial Aesthetic</h4>
              <p>Rangkaian facial wajah premium dengan kombinasi pembersihan mendalam, detoksifikasi serum, dan masker alginate.</p>
              <ul className="highlight-list">
                <li>Deep Cleanse Facial</li>
                <li>Gold Infusion Facial</li>
                <li>Detox Charcoal</li>
              </ul>
              <Link to="/services" className="highlight-cta">Selengkapnya</Link>
            </div>
          </div>

          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
            <div className="department-highlight">
              <div className="highlight-icon">
                <i className="bi bi-activity"></i>
              </div>
              <h4>Skin Brightening</h4>
              <p>Perawatan mencerahkan kulit wajah kusam menggunakan infus multivitamin antioksidan dan mikrodermabrasi ringan.</p>
              <ul className="highlight-list">
                <li>Brightening Infusion</li>
                <li>Microdermabrasion</li>
                <li>Oxy-Geneo Facial</li>
              </ul>
              <Link to="/services" className="highlight-cta">Selengkapnya</Link>
            </div>
          </div>
        </div>

        {/* Emergency/Booking banner */}
        <div className="emergency-banner" data-aos="fade-up" data-aos-delay="400">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <div className="emergency-content">
                <h3>Ingin Konsultasi Masalah Kulit?</h3>
                <p>Jadwalkan konsultasi gratis awal secara online dengan tim dokter spesialis dermatologi Mahamora Aesthetic Clinic.</p>
              </div>
            </div>
            <div className="col-lg-4 text-lg-end">
              <Link to="/consultation" className="emergency-btn text-decoration-none d-inline-block">
                <i className="bi bi-chat-text-fill me-2"></i>
                Konsultasi Online Gratis
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicePreview;
