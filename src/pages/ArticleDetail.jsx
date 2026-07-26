import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';

const ArticleDetail = () => {
  const { id } = useParams();

  return (
    <>
      <Breadcrumb 
        title="Detail Artikel" 
        description="Edukasi kesehatan kulit terpercaya yang diverifikasi langsung oleh dokter kami."
        paths={[
          { name: 'Articles', url: '/articles' },
          { name: id, url: `/articles/${id}` }
        ]}
      />
      <section className="article-details section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8" data-aos="fade-up">
              <h2>{id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</h2>
              <div className="d-flex align-items-center text-muted my-3 small">
                <i className="bi bi-person-circle me-2"></i>
                <span className="me-4">Ditulis oleh: Tim Medis Mahamora</span>
                <i className="bi bi-calendar3 me-2"></i>
                <span>Diperbarui: Juli 2026</span>
              </div>
              <hr />
              <div className="content mt-4" style={{ lineHeight: '1.8' }}>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <h5>Kesimpulan</h5>
                <p>
                  Kesehatan kulit jangka panjang membutuhkan komitmen harian yang konsisten dan dukungan produk yang tepat serta gaya hidup yang sehat.
                </p>
              </div>
              <div className="mt-5 text-center">
                <Link to="/articles" className="btn btn-outline-primary px-4">Kembali ke Artikel</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ArticleDetail;
