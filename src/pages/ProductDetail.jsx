import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';

const ProductDetail = () => {
  const { id } = useParams();

  const products = {
    cleanser: {
      name: 'Glow Gentle Cleanser',
      price: 'Rp 120.000',
      image:
        'https://medias.watsons.co.id/publishing/WTCID-37860-side-zoom.jpg?version=1728585268',
      description:
        'Glow Gentle Cleanser merupakan pembersih wajah dengan pH seimbang yang mampu mengangkat kotoran, minyak berlebih, dan sisa makeup tanpa membuat kulit terasa kering. Diformulasikan khusus untuk menjaga skin barrier sehingga cocok digunakan setiap hari, bahkan untuk kulit sensitif.',
      usage:
        'Basahi wajah dengan air, tuangkan secukupnya pada telapak tangan, usapkan lembut ke seluruh wajah selama 30–60 detik, kemudian bilas hingga bersih. Gunakan pagi dan malam hari.',
    },

    serum: {
      name: 'Brightening Vitamin C Serum',
      price: 'Rp 210.000',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXSzCRAotpBLKopOIeWbHvywqlvRFxTr2GZCY8Bxi5Zg&s=10',
      description:
        'Serum dengan kandungan Vitamin C berkonsentrasi tinggi yang membantu mencerahkan kulit, menyamarkan noda hitam, meningkatkan produksi kolagen, serta melindungi kulit dari radikal bebas. Teksturnya ringan dan cepat menyerap.',
      usage:
        'Gunakan 2–3 tetes pada wajah yang telah dibersihkan sebelum menggunakan pelembap. Dapat digunakan pagi dan malam hari.',
    },

    sunscreen: {
      name: 'UV Shield Sunscreen SPF 50',
      price: 'Rp 150.000',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh8yxPusmC6ZUv-yTuFRho4YMBmxklOdogvBLsJPLq1Q&s=10',
      description:
        'Tabir surya dengan perlindungan SPF 50 PA++++ yang efektif melindungi kulit dari sinar UVA dan UVB. Formula ringan tanpa whitecast membuat kulit tetap nyaman digunakan sepanjang hari.',
      usage:
        'Gunakan sebanyak dua ruas jari pada wajah dan leher 15 menit sebelum beraktivitas di luar ruangan. Ulangi pemakaian setiap 2–3 jam.',
    },
  };

  const product = products[id];

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h2>Produk tidak ditemukan</h2>
        <Link to="/products" className="btn btn-primary mt-3">
          Kembali ke Produk
        </Link>
      </div>
    );
  }

  return (
    <>
      <Breadcrumb
        title={product.name}
        description="Informasi lengkap produk skincare Mahamora Aesthetic Clinic."
        paths={[
          { name: 'Products', url: '/products' },
          { name: product.name, url: `/products/${id}` },
        ]}
      />

      <section className="product-details section">
        <div className="container">
          <div className="row align-items-center g-5">

            {/* Gambar Produk */}
            <div className="col-lg-6" data-aos="fade-right">
              <div
                className="bg-white shadow-sm rounded-4 p-5 text-center"
                style={{ border: '1px solid #eee' }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="img-fluid"
                  style={{
                    maxHeight: '420px',
                    objectFit: 'contain',
                  }}
                />
              </div>
            </div>

            {/* Informasi Produk */}
            <div className="col-lg-6" data-aos="fade-left">
              <span
                className="badge mb-3"
                style={{
                  backgroundColor: 'var(--accent-color)',
                  color: '#fff',
                  fontSize: '14px',
                  padding: '8px 15px',
                  borderRadius: '30px',
                }}
              >
                Mahamora Skincare
              </span>

              <h2 className="fw-bold">{product.name}</h2>

              <h3
                className="mt-3 mb-4"
                style={{
                  color: 'var(--accent-color)',
                  fontWeight: '700',
                }}
              >
                {product.price}
              </h3>

              <p
                className="text-muted"
                style={{
                  lineHeight: '1.9',
                  textAlign: 'justify',
                }}
              >
                {product.description}
              </p>

              <hr className="my-4" />

              <h5 className="fw-bold">Cara Pemakaian</h5>

              <p
                className="text-muted"
                style={{
                  lineHeight: '1.8',
                }}
              >
                {product.usage}
              </p>

              <div className="d-flex flex-wrap gap-3 mt-5">
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success px-4 py-3"
                >
                  <i className="bi bi-whatsapp me-2"></i>
                  Beli via WhatsApp
                </a>

                <Link
                  to="/products"
                  className="btn btn-outline-secondary px-4 py-3"
                >
                  <i className="bi bi-arrow-left me-2"></i>
                  Kembali ke Produk
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetail;