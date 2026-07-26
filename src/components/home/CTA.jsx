import React from 'react';
import { Link } from 'react-router-dom';
const ctaImg =
  "https://img.magnific.com/foto-gratis/seorang-gadis-muda-cantik-berbaring-di-meja-ahli-kecantikan-dan-menerima-prosedur_343596-4241.jpg?semt=ais_hybrid&w=740&q=80";

const CTA = () => {
  return (
    <section id="call-to-action" className="call-to-action section light-background">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="hero-content">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="content-wrapper" data-aos="fade-up" data-aos-delay="200">
                <h1>Pelayanan Estetika Terbaik Setiap Hari</h1>
                <p>
                  Kulit impian Anda berhak mendapatkan perawatan terbaik. Jadwalkan konsultasi kecantikan sekarang dan temukan formulasi skincare spesifik serta perawatan wajah terbaik bersama dokter dermatologi Mahamora.
                </p>

                <div className="cta-wrapper">
                  <Link to="/booking" className="primary-cta text-decoration-none">
                    <span>Jadwalkan Konsultasi</span>
                    <i className="bi bi-arrow-right"></i>
                  </Link>
                  <Link to="/services" className="secondary-cta text-decoration-none">
                    <span>Lihat Perawatan</span>
                    <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="image-container" data-aos="fade-left" data-aos-delay="300">
                <img src={ctaImg} alt="Medical Excellence" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>

        {/* Highlight features */}
        <div className="features-section">
          <div className="row g-0">
            <div className="col-lg-4">
              <div className="feature-block" data-aos="fade-up" data-aos-delay="200">
                <div className="feature-icon">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h3>Teknologi Estetika Terkini</h3>
                <p>Kami menggunakan mesin laser medis dan peralatan pendukung kecantikan modern bersertifikat FDA.</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="feature-block" data-aos="fade-up" data-aos-delay="300">
                <div className="feature-icon">
                  <i className="bi bi-clock"></i>
                </div>
                <h3>Layanan WhatsApp 24 Jam</h3>
                <p>Tim admin kami siap melayani penjadwalan booking dan pertanyaan seputar produk kapan saja.</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="feature-block" data-aos="fade-up" data-aos-delay="400">
                <div className="feature-icon">
                  <i className="bi bi-people"></i>
                </div>
                <h3>Tim Dokter Spesialis</h3>
                <p>Semua pengerjaan medis estetika ditangani langsung oleh dokter spesialis kulit berlisensi.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Urgent Call Block */}
        <div className="contact-block">
          <div className="row">
            <div className="col-lg-8">
              <div className="contact-content" data-aos="fade-up" data-aos-delay="200">
                <h2>Butuh Bantuan atau Ingin Tanya Produk?</h2>
                <p>Layanan konsultasi WhatsApp kami selalu terbuka untuk membantu Anda memilih produk skincare yang cocok.</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="contact-actions" data-aos="fade-up" data-aos-delay="300">
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="emergency-call text-decoration-none">
                  <i className="bi bi-telephone"></i>
                  <span>+62 812-3456-7890</span>
                </a>
                <Link to="/contact" className="contact-link text-decoration-none text-center">Hubungi Kami</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
