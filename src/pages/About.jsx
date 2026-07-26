import React from 'react';
import Breadcrumb from '../components/common/Breadcrumb';

const About = () => {
  return (
    <>
      <Breadcrumb 
        title="About Us" 
        description="Pelajari lebih lanjut tentang filosofi, tim dokter, dan misi kami dalam menghadirkan kecantikan alami Anda."
        paths={[{ name: 'About', url: '/about' }]}
      />
      <section className="about section">
        <div className="container" data-aos="fade-up">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2>Filosofi Mahamora</h2>
              <p className="lead">Kami percaya kecantikan sejati terpancar dari kulit yang sehat terawat.</p>
              <p>
                Mahamora Aesthetic Clinic didirikan dengan komitmen untuk memberikan solusi perawatan kulit wajah dan tubuh terbaik yang didukung oleh keahlian tim medis spesialis kulit dan teknologi estetika medis terdepan. Setiap layanan kami rancang secara personal untuk memberikan hasil yang aman, efektif, dan alami.
              </p>
            </div>
            <div className="col-lg-6 text-center">
              <div style={{ padding: '40px', background: 'var(--light-background)', borderRadius: '15px' }}>
                <i className="bi bi-heart-pulse-fill" style={{ fontSize: '100px', color: 'var(--accent-color)' }}></i>
                <h4 className="mt-3">Aesthetic Excellence</h4>
                <p className="text-muted">Perawatan Estetika Kelas Dunia & Profesional</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
