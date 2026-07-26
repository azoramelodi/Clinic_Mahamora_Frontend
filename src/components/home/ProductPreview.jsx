import React from 'react';
import { Link } from 'react-router-dom';

const ProductPreview = () => {
  const products = [
    {
      id: 'cleanser',
      name: 'Glow Gentle Cleanser',
      price: 'Rp 120.000',
      label: 'Best Seller',
      image:
        'https://medias.watsons.co.id/publishing/WTCID-37860-side-zoom.jpg?version=1728585268',
    },
    {
      id: 'serum',
      name: 'Brightening Vitamin C Serum',
      price: 'Rp 210.000',
      label: 'Rekomendasi Dokter',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXSzCRAotpBLKopOIeWbHvywqlvRFxTr2GZCY8Bxi5Zg&s=10',
    },
    {
      id: 'sunscreen',
      name: 'UV Shield Sunscreen SPF 50',
      price: 'Rp 150.000',
      label: 'New Arrival',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh8yxPusmC6ZUv-yTuFRho4YMBmxklOdogvBLsJPLq1Q&s=10',
    },
  ];

  return (
    <section
      id="featured-services"
      className="featured-services section light-background"
    >
      <div className="container section-title" data-aos="fade-up">
        <h2>Skincare Dokter Mahamora</h2>
        <p>
          Rangkaian produk perawatan kulit wajah premium yang diformulasikan
          khusus oleh dokter spesialis kulit kami.
        </p>
      </div>

      <div
        className="container"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="row g-4">
          {products.map((product) => (
            <div
              className="col-lg-4 col-md-6"
              key={product.id}
              data-aos="fade-up"
            >
              <div
                className="p-4 bg-white shadow-sm border-0 h-100 d-flex flex-column text-center position-relative"
                style={{ borderRadius: '15px' }}
              >
                {/* Label */}
                <div
                  className="position-absolute px-3 py-1 text-white small"
                  style={{
                    top: '15px',
                    right: '15px',
                    background: 'var(--accent-color)',
                    borderRadius: '20px',
                    fontSize: '11px',
                    fontWeight: '600',
                  }}
                >
                  {product.label}
                </div>

                {/* Gambar Produk */}
                <div className="my-4 text-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid"
                    style={{
                      width: '180px',
                      height: '180px',
                      objectFit: 'contain',
                      transition: '0.3s',
                    }}
                  />
                </div>

                {/* Nama */}
                <h4
                  className="mb-2"
                  style={{
                    fontFamily: 'var(--heading-font)',
                    fontSize: '18px',
                    fontWeight: '600',
                  }}
                >
                  {product.name}
                </h4>

                {/* Harga */}
                <p
                  className="mb-3"
                  style={{
                    color: 'var(--accent-color)',
                    fontSize: '18px',
                    fontWeight: '700',
                  }}
                >
                  {product.price}
                </p>

                {/* Deskripsi */}
                <p className="text-muted small flex-grow-1">
                  Diformulasikan secara klinis untuk membantu melindungi skin
                  barrier dan menjaga keremajaan kulit Anda di rumah.
                </p>

                {/* Tombol */}
                <Link
                  to={`/products/${product.id}`}
                  className="btn btn-outline-primary mt-auto"
                  style={{
                    borderRadius: '30px',
                    padding: '10px 20px',
                    fontWeight: '600',
                  }}
                >
                  Lihat Detail Produk
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link
            to="/products"
            className="btn btn-primary px-5 py-3"
            style={{
              borderRadius: '30px',
              fontWeight: '600',
            }}
          >
            Lihat Semua Produk
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductPreview;