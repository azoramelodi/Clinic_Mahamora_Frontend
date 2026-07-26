import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="d-flex align-items-center justify-content-center" style={{ minHeight: '70vh' }}>
      <div className="text-center p-4">
        <h1 style={{ fontSize: '120px', fontWeight: '800', color: 'var(--accent-color)', margin: 0 }}>404</h1>
        <h2 className="my-3" style={{ fontFamily: 'var(--heading-font)' }}>Halaman Tidak Ditemukan</h2>
        <p className="text-muted mb-4">Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.</p>
        <Link to="/" className="btn btn-primary px-5 py-3" style={{ borderRadius: '30px', fontWeight: '600' }}>
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
