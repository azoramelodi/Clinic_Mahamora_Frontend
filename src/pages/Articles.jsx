import React from 'react';
import Breadcrumb from '../components/common/Breadcrumb';
import { Link } from 'react-router-dom';

const Articles = () => {
  const articlesList = [
    { id: 'tips-skin-barrier', title: '5 Tips Menjaga Skin Barrier Tetap Sehat', date: '10 Juli 2026', author: 'Dr. Amanda Foster', excerpt: 'Skin barrier yang rusak adalah penyebab utama kulit sensitif dan mudah berjerawat. Simak tips perawatannya di sini...' },
    { id: 'pilihan-treatment-flek', title: 'Pilihan Treatment Terbaik Menghilangkan Flek Hitam', date: '05 Juli 2026', author: 'Dr. Victoria Torres', excerpt: 'Flek hitam akibat paparan sinar matahari seringkali mengganggu penampilan. Pelajari laser treatment terbaik untuk masalah ini...' },
    { id: 'kandungan-skincare-acne', title: 'Mengenal Kandungan Skincare untuk Kulit Berjerawat', date: '28 Juni 2026', author: 'Dr. Marcus Johnson', excerpt: 'Salicylic Acid, Niacinamide, dan Tea Tree Oil adalah bahan aktif populer. Pelajari cara kerjanya mengatasi jerawat...' },
  ];

  return (
    <>
      <Breadcrumb 
        title="Articles & News" 
        description="Tips kecantikan kulit, ulasan medis dari dokter spesialis, serta berita terbaru seputar Mahamora Clinic."
        paths={[{ name: 'Articles', url: '/articles' }]}
      />
      <section className="articles section">
        <div className="container">
          <div className="row g-4">
            {articlesList.map((a) => (
              <div className="col-lg-4" key={a.id} data-aos="fade-up">
                <div className="card h-100 p-4 border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                  <div className="d-flex justify-content-between text-muted small mb-2">
                    <span>{a.date}</span>
                    <span>{a.author}</span>
                  </div>
                  <h4>{a.title}</h4>
                  <p className="text-muted small mt-2">{a.excerpt}</p>
                  <Link to={`/articles/${a.id}`} className="mt-auto text-decoration-none" style={{ fontWeight: '600' }}>
                    Baca Selengkapnya <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Articles;
