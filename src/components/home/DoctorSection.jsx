import React, { useState } from 'react';
const doctor1 = "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80";
const doctor2 = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80";
const doctor3 = "https://themewagon.github.io/Clinic/assets/img/health/staff-4.webp";
const doctor4 = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80";
const doctor5 = "https://images.unsplash.com/photo-1591604021695-0c69b7c05981?auto=format&fit=crop&w=400&q=80";
const doctor6 = "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80";
import { Link } from 'react-router-dom';

const doctorsData = [
  {
    id: 'dr-aulia',
    name: 'dr. Aulia Maharani, Sp.DVE',
    specialty: 'Spesialis Kulit',
    experience: '12 tahun',
    rating: 4.9,
    reviews: 186,
    status: 'available',
    image: doctor1,
  },
  {
    id: 'dr-fajar',
    name: 'dr. Fajar Nugroho, Sp.DVE',
    specialty: 'Spesialis Laser',
    experience: '15 tahun',
    rating: 4.8,
    reviews: 143,
    status: 'busy',
    image: doctor2,
  },
  {
    id: 'dr-nabila',
    name: 'dr. Nabila Putri, Sp.DVE',
    specialty: 'Spesialis Anti-Aging',
    experience: '10 tahun',
    rating: 5.0,
    reviews: 228,
    status: 'available',
    image: doctor3,
  },
  {
    id: 'dr-rizky',
    name: 'dr. Rizky Pratama, Sp.DVE',
    specialty: 'Spesialis Kulit',
    experience: '18 tahun',
    rating: 4.9,
    reviews: 197,
    status: 'offline',
    image: doctor4,
  },
  {
    id: 'dr-salsa',
    name: 'dr. Salsa Anindita, Sp.DVE',
    specialty: 'Spesialis Perawatan Kulit',
    experience: '8 tahun',
    rating: 4.7,
    reviews: 124,
    status: 'available',
    image: doctor5,
  },
  {
    id: 'dr-bima',
    name: 'dr. Bima Saputra, Sp.DVE',
    specialty: 'Spesialis Laser',
    experience: '14 tahun',
    rating: 4.9,
    reviews: 176,
    status: 'available',
    image: doctor6,
  },
];

const DoctorSection = () => {
  const [searchName, setSearchName] = useState('');
  const [specialty, setSpecialty] = useState('');

  const filteredDoctors = doctorsData.filter((doc) => {
    const matchesName = doc.name.toLowerCase().includes(searchName.toLowerCase());
    const matchesSpecialty = specialty === '' || doc.specialty.toLowerCase() === specialty.toLowerCase();
    return matchesName && matchesSpecialty;
  });

  return (
    <section id="find-a-doctor" className="find-a-doctor section">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Temui Tim Dokter Spesialis Kami</h2>
        <p>Hubungi dokter spesialis bersertifikat kami untuk membantu menangani segala permasalahan kulit dan kecantikan Anda.</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        {/* Interactive Search Section */}
        <div className="row justify-content-center mb-5" data-aos="fade-up" data-aos-delay="200">
          <div className="col-lg-8 text-center">
            <div className="search-section">
              <h3 className="search-title">Temukan Dokter Spesialis Kulit Anda</h3>
              <p className="search-subtitle">Cari dokter berdasarkan nama atau pilih keahlian spesifik.</p>
              
              <div className="search-form">
                <div className="search-input-group">
                  <div className="input-wrapper">
                    <i className="bi bi-person"></i>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="Masukkan nama dokter..." 
                      value={searchName}
                      onChange={(e) => setSearchName(e.target.value)}
                    />
                  </div>
                  <div className="select-wrapper">
                    <i className="bi bi-heart-pulse"></i>
                    <select 
                      className="form-select" 
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                    >
                      <option value="">Semua Spesialisasi</option>
                      <option value="spesialis kulit">Spesialis Kulit (Dermatologist)</option>
                      <option value="spesialis laser">Spesialis Laser</option>
                      <option value="spesialis anti-aging">Spesialis Anti-Aging</option>
                      <option value="spesialis perawatan kulit">Spesialis Perawatan Kulit</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="doctors-grid" data-aos="fade-up" data-aos-delay="300">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doc) => (
              <div className="doctor-profile" key={doc.id} data-aos="zoom-in" data-aos-delay="100">
                <div className="profile-header">
                  <div className="doctor-avatar">
                    <img src={doc.image} alt={doc.name} className="img-fluid" />
                    <div className={`status-indicator ${doc.status}`}></div>
                  </div>
                  <div className="doctor-details">
                    <h4>{doc.name}</h4>
                    <span className="specialty-tag">{doc.specialty}</span>
                    <div className="experience-info">
                      <i className="bi bi-award"></i>
                      <span>{doc.experience} pengalaman</span>
                    </div>
                  </div>
                </div>
                <div className="rating-section">
                  <div className="stars">
                    {Array.from({ length: Math.floor(doc.rating) }).map((_, i) => (
                      <i className="bi bi-star-fill" key={i}></i>
                    ))}
                    {doc.rating % 1 !== 0 && <i className="bi bi-star-half"></i>}
                  </div>
                  <span className="rating-score">{doc.rating}</span>
                  <span className="review-count">({doc.reviews} ulasan)</span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center my-5">
              <i className="bi bi-person-x" style={{ fontSize: '48px', color: '#ccc' }}></i>
              <p className="text-muted mt-2">Tidak ada dokter spesialis yang cocok dengan pencarian Anda.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DoctorSection;
