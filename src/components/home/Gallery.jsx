import React, { useEffect } from 'react';
import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gal1 = "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80";
const gal2 = "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80";
const gal3 = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80";
const gal4 = "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80";
const gal5 = "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80";
const gal6 = "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80";
const gal7 = "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80";
const gal8 = "https://images.unsplash.com/photo-1522337360788-8b13edd793be?auto=format&fit=crop&w=800&q=80";

const galleryItems = [
  { id: 1, img: gal1, title: 'Lobi & Resepsionis Klinik' },
  { id: 2, img: gal2, title: 'Ruang Konsultasi Dokter' },
  { id: 3, img: gal3, title: 'Ruang Perawatan Steril' },
  { id: 4, img: gal4, title: 'Teknologi Laser Estetika' },
  { id: 5, img: gal5, title: 'Perawatan Wajah Premium' },
  { id: 6, img: gal6, title: 'Apotek & Penyerahan Produk' },
  { id: 7, img: gal7, title: 'Layanan Pelanggan (Customer Service)' },
  { id: 8, img: gal8, title: 'Konsultasi Kulit Estetika' },
];

const Gallery = () => {
  useEffect(() => {
    const lightbox = GLightbox({
      selector: '.glightbox',
    });
    return () => {
      lightbox.destroy();
    };
  }, []);

  return (
    <section id="gallery" className="gallery section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Galeri Mahamora</h2>
        <p>Jelajahi keindahan interior klinik kami, fasilitas medis modern, dan suasana perawatan estetika premium yang nyaman.</p>
      </div>

      <div className="container-fluid" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4 justify-content-center">
          {galleryItems.map((item) => (
            <div className="col-xl-3 col-lg-4 col-md-6" key={item.id}>
              <div className="gallery-item h-100 position-relative" style={{ overflow: 'hidden', borderRadius: '10px' }}>
                <img src={item.img} className="img-fluid" alt={item.title} style={{ transition: 'transform 0.4s ease' }} />
                <div className="gallery-links d-flex align-items-center justify-content-center">
                  <a 
                    href={item.img} 
                    title={item.title} 
                    className="glightbox preview-link d-flex align-items-center justify-content-center"
                    style={{ width: '45px', height: '45px', background: 'var(--accent-color)', color: '#fff', borderRadius: '50%' }}
                  >
                    <i className="bi bi-arrows-angle-expand"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
