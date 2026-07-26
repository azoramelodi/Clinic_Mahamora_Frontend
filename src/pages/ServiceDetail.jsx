import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';

const ServiceDetail = () => {
  const { id } = useParams();

  return (
    <>
      <Breadcrumb 
        title="Detail Perawatan" 
        description="Pelajari kegunaan, prosedur, dan hasil dari treatment pilihan Anda."
        paths={[
          { name: 'Treatments', url: '/services' },
          { name: id, url: `/services/${id}` }
        ]}
      />
      <section className="service-details section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8" data-aos="fade-right">
              <h3>Perawatan Estetika: {id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</h3>
              <p className="mt-4">
                Layanan perawatan estetika ini menggunakan teknologi medis bersertifikat internasional dan dilakukan langsung oleh dokter spesialis kecantikan berpengalaman.
              </p>
              <h5 className="mt-4">Manfaat Utama</h5>
              <ul>
                <li>Mencerahkan wajah secara merata</li>
                <li>Menyamarkan bekas jerawat dan flek hitam</li>
                <li>Merangsang regenerasi kolagen kulit baru</li>
                <li>Membuat kulit terasa lebih kenyal dan kencang</li>
              </ul>
              <div className="mt-5">
                <Link to="/booking" className="btn btn-primary px-4 py-2 me-3">Book Appointment</Link>
                <Link to="/services" className="btn btn-outline-secondary px-4 py-2">Kembali ke Treatments</Link>
              </div>
            </div>
            <div className="col-lg-4" data-aos="fade-left">
              <div className="p-4 bg-light rounded-3">
                <h5>Informasi Penting</h5>
                <hr />
                <p><strong>Durasi:</strong> 45 - 60 Menit</p>
                <p><strong>Downtime:</strong> Minimal (1-2 jam kemerahan ringan)</p>
                <p><strong>Interval:</strong> 3-4 minggu sekali</p>
                <p><strong>Tipe Kulit:</strong> Semua tipe kulit</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;
