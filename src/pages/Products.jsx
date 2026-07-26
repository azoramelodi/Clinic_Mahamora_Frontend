import React from 'react';
import Breadcrumb from '../components/common/Breadcrumb';
import { Link } from 'react-router-dom';

const Products = () => {
const productsList = [
  {
    id: 'cleanser',
    name: 'Glow Gentle Cleanser',
    price: 'Rp 120.000',
    desc: 'Pembersih wajah lembut pH seimbang untuk kulit sensitif dan berjerawat.',
    image:
      'https://medias.watsons.co.id/publishing/WTCID-37860-side-zoom.jpg?version=1728585268',
  },
  {
    id: 'serum',
    name: 'Brightening Vitamin C Serum',
    price: 'Rp 210.000',
    desc: 'Serum konsentrat Vitamin C untuk mencerahkan noda hitam dan antioksidan.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXSzCRAotpBLKopOIeWbHvywqlvRFxTr2GZCY8Bxi5Zg&s=10',
  },
  {
    id: 'sunscreen',
    name: 'UV Shield Sunscreen SPF 50',
    price: 'Rp 150.000',
    desc: 'Tabir surya ringan tanpa whitecast untuk perlindungan UV maksimal.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh8yxPusmC6ZUv-yTuFRho4YMBmxklOdogvBLsJPLq1Q&s=10',
  },
];

  return (
    <>
      <Breadcrumb 
        title="Products" 
        description="Rangkaian produk skincare dermatologi premium yang diformulasikan dokter untuk perawatan di rumah."
        paths={[{ name: 'Products', url: '/products' }]}
      />
      <section className="products section">
        <div className="container">
          <div className="row g-4">
            {productsList.map((p) => (
              <div className="col-lg-4" key={p.id} data-aos="fade-up">
                <div className="card h-100 p-4 border-0 shadow-sm text-center" style={{ borderRadius: '12px' }}>
                  <div className="mb-4">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="img-fluid"
                    style={{
                      width: '180px',
                      height: '180px',
                      objectFit: 'contain',
                      transition: '0.3s'
                    }}
                  />
                  </div>
                  <h4>{p.name}</h4>
                  <h5 className="text-primary mb-3">{p.price}</h5>
                  <p className="text-muted small">{p.desc}</p>
                  <Link to={`/products/${p.id}`} className="btn btn-outline-primary btn-sm mt-auto">
                    Detail Produk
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

export default Products;
