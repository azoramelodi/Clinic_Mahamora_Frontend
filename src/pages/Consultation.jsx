import React, { useState } from 'react';
import Breadcrumb from '../components/common/Breadcrumb';

const Consultation = () => {
  const [skinType, setSkinType] = useState('');
  const [concerns, setConcerns] = useState([]);
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState({ name: '', phone: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const skinTypes = [
    { id: 'oily', name: 'Oily Skin (Berminyak)', desc: 'Kulit tampak berkilau, pori-pori besar, rentan jerawat/komedo.' },
    { id: 'dry', name: 'Dry Skin (Kering)', desc: 'Kulit terasa kencang/kaku, bersisik, kusam, gampang merah.' },
    { id: 'combination', name: 'Combination (Kombinasi)', desc: 'Berminyak di area T-zone (dahi, hidung) dan kering di pipi.' },
    { id: 'sensitive', name: 'Sensitive (Sensitif)', desc: 'Mudah gatal, perih, kemerahan setelah memakai produk baru.' },
    { id: 'normal', name: 'Normal Skin', desc: 'Kandungan minyak dan air seimbang, jarang ada masalah kulit.' },
  ];

  const skinConcerns = [
    { id: 'acne', name: 'Jerawat Aktif / Bruntusan' },
    { id: 'dark-spots', name: 'Flek Hitam / Noda Bekas Jerawat' },
    { id: 'wrinkles', name: 'Kerutan Halus / Penuaan Dini' },
    { id: 'dullness', name: 'Kulit Kusam / Warna Tidak Rata' },
    { id: 'redness', name: 'Kemerahan / Iritasi Sensitif' },
    { id: 'scars', name: 'Bopeng / Tekstur Kasar' },
  ];

  const handleConcernToggle = (id) => {
    setConcerns((prev) => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const handleConsultSubmit = (e) => {
    e.preventDefault();
    if (!skinType || concerns.length === 0 || !contact.name || !contact.phone) {
      alert('Mohon lengkapi semua pilihan konsultasi.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      // Logic recommendation based on input
      let recommendation = '';
      if (skinType === 'oily') {
        recommendation = 'Kami merekomendasikan treatment "Acne Clear Chemical Peel" atau "Laser Skin Rejuvenation" didukung dengan skincare ber-kandungan Salicylic Acid dan Niacinamide.';
      } else if (skinType === 'dry') {
        recommendation = 'Kami merekomendasikan treatment "Micro-Needle Skin Booster" didukung dengan pemakaian Hydrating Serum mengandung Hyaluronic Acid dan Ceramide.';
      } else if (skinType === 'combination') {
        recommendation = 'Kami merekomendasikan treatment "Premium Facial Glow" untuk membersihkan komedo di T-Zone dan menyeimbangkan kelembapan kulit pipi.';
      } else {
        recommendation = 'Kami menyarankan konsultasi tatap muka langsung dengan Dr. Amanda Foster untuk analisis kulit mendalam menggunakan Skin Analyzer modern.';
      }

      setResult({
        skinType,
        concerns,
        recommendation,
      });
    }, 1500);
  };

  return (
    <>
      <Breadcrumb 
        title="Skin Consultation" 
        description="Analisis kulit mandiri interaktif secara gratis dan dapatkan rekomendasi treatment/skincare dari dokter ahli kami."
        paths={[{ name: 'Consultation', url: '/consultation' }]}
      />

      <section className="consultation section">
        <div className="container" data-aos="fade-up">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="p-4 p-md-5 shadow bg-white" style={{ borderRadius: '15px' }}>
                {!result ? (
                  <form onSubmit={handleConsultSubmit}>
                    {/* Step 1: Skin Type */}
                    <div className="mb-5">
                      <h4 className="mb-3 text-primary"><i className="bi bi-patch-question me-2"></i>1. Pilih Tipe Kulit Anda</h4>
                      <p className="text-muted small">Pilih deskripsi yang paling mewakili kondisi kulit wajah Anda sehari-hari.</p>
                      <div className="row g-3">
                        {skinTypes.map((type) => (
                          <div className="col-md-6" key={type.id}>
                            <div 
                              className={`p-3 border rounded-3 h-100 cursor-pointer transition ${skinType === type.id ? 'border-primary bg-light' : ''}`}
                              onClick={() => setSkinType(type.id)}
                              style={{ cursor: 'pointer', border: skinType === type.id ? '2px solid var(--accent-color) !important' : '1px solid #ddd' }}
                            >
                              <div className="d-flex align-items-center">
                                <input 
                                  type="radio" 
                                  name="skinType" 
                                  checked={skinType === type.id} 
                                  onChange={() => setSkinType(type.id)} 
                                  className="me-3"
                                />
                                <div>
                                  <h6 className="mb-1">{type.name}</h6>
                                  <p className="text-muted mb-0 small">{type.desc}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Step 2: Skin Concerns */}
                    <div className="mb-5">
                      <h4 className="mb-3 text-primary"><i className="bi bi-shield-exclamation me-2"></i>2. Pilih Masalah Kulit Utama</h4>
                      <p className="text-muted small">Anda dapat memilih lebih dari satu masalah kulit yang ingin diatasi.</p>
                      <div className="row g-2">
                        {skinConcerns.map((concern) => (
                          <div className="col-md-4 col-sm-6" key={concern.id}>
                            <button
                              type="button"
                              onClick={() => handleConcernToggle(concern.id)}
                              className={`btn w-100 text-start py-3 px-3 border rounded-3 ${concerns.includes(concern.id) ? 'btn-primary border-primary' : 'btn-light border-light'}`}
                              style={{
                                backgroundColor: concerns.includes(concern.id) ? 'var(--accent-color)' : '#f8f9fa',
                                color: concerns.includes(concern.id) ? '#fff' : 'inherit',
                                border: '1px solid #e0e0e0',
                                fontSize: '14px',
                                fontWeight: '500'
                              }}
                            >
                              <i className={`bi ${concerns.includes(concern.id) ? 'bi-check-circle-fill me-2' : 'bi-circle me-2'}`}></i>
                              {concern.name}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Step 3: Contact Info */}
                    <div className="mb-5">
                      <h4 className="mb-3 text-primary"><i className="bi bi-person-lines-fill me-2"></i>3. Informasi Kontak Anda</h4>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <input 
                            type="text" 
                            className="form-control py-3" 
                            placeholder="Nama Lengkap" 
                            value={contact.name}
                            onChange={(e) => setContact({...contact, name: e.target.value})}
                            required
                          />
                        </div>
                        <div className="col-md-6">
                          <input 
                            type="tel" 
                            className="form-control py-3" 
                            placeholder="Nomor WhatsApp (Aktif)" 
                            value={contact.phone}
                            onChange={(e) => setContact({...contact, phone: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="text-center">
                      <button 
                        type="submit" 
                        className="btn btn-primary px-5 py-3" 
                        style={{ borderRadius: '30px', fontWeight: '600' }}
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Menganalisis Kulit...
                          </>
                        ) : 'Lihat Hasil Analisis Kulit'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center p-3" data-aos="zoom-in">
                    <i className="bi bi-journal-medical text-success" style={{ fontSize: '70px' }}></i>
                    <h3 className="mt-3">Hasil Rekomendasi Awal</h3>
                    <p className="text-muted">Halo <strong>{contact.name}</strong>, berdasarkan tipe kulit dan keluhan Anda:</p>
                    
                    <div className="p-4 my-4 bg-light rounded-3 text-start mx-auto" style={{ maxWidth: '600px', borderLeft: '5px solid var(--accent-color)' }}>
                      <p><strong>Tipe Kulit:</strong> {skinTypes.find(t => t.id === result.skinType)?.name}</p>
                      <p><strong>Masalah Kulit:</strong> {result.concerns.map(c => skinConcerns.find(sc => sc.id === c)?.name).join(', ')}</p>
                      <hr />
                      <p className="mb-0 text-dark" style={{ lineHeight: '1.6' }}>
                        <strong>Rekomendasi Ahli:</strong> {result.recommendation}
                      </p>
                    </div>

                    <div className="mt-4">
                      <a href={`https://wa.me/6281234567890?text=Halo%20Mahamora,%20saya%20${contact.name}%20baru%20saja%20melakukan%20Skin%20Consultation%20online.%20Tipe%20kulit%20saya%20${result.skinType}%20dengan%20keluhan%20${result.concerns.join(',%20')}.%20Bisa%20bantu%20booking%20jadwal?`} target="_blank" rel="noopener noreferrer" className="btn btn-success px-4 py-3 me-3" style={{ borderRadius: '30px' }}>
                        <i className="bi bi-whatsapp me-2"></i> Klaim Jadwal & Diskon Perawatan
                      </a>
                      <button onClick={() => setResult(null)} className="btn btn-outline-secondary px-4 py-3" style={{ borderRadius: '30px' }}>
                        Konsultasi Ulang
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Consultation;
