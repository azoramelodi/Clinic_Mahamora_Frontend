import React, { useState } from 'react';
import Breadcrumb from '../components/common/Breadcrumb';
import { bookingService } from '../services/bookingService';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    treatment: '',
    date: '',
    doctor: '',
    message: ''
  });
  
  const [status, setStatus] = useState({
    loading: false,
    error: '',
    success: false
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: false });
    
    try {
      // Simulate booking API call
      const response = await bookingService.createBooking(formData);
      if (response.success) {
        setStatus({ loading: false, error: '', success: true });
        setFormData({
          name: '',
          email: '',
          phone: '',
          treatment: '',
          date: '',
          doctor: '',
          message: ''
        });
      } else {
        throw new Error('Gagal melakukan pendaftaran. Silakan coba lagi.');
      }
    } catch (err) {
      setStatus({ loading: false, error: err.message || 'Terjadi kesalahan.', success: false });
    }
  };

  return (
    <>
      <Breadcrumb 
        title="Appointment Booking" 
        description="Jadwalkan kunjungan konsultasi atau treatment Anda secara online dengan praktis dan cepat."
        paths={[{ name: 'Booking', url: '/booking' }]}
      />
      
      <section id="appointment" className="appointment section">
        <div className="container" data-aos="fade-up">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="booking-wrapper">
                <div className="booking-header text-center mb-5">
                  <h2>Jadwalkan Kunjungan Anda</h2>
                  <p className="text-muted">
                    Lengkapi formulir di bawah ini untuk memesan slot konsultasi kecantikan. Tim administrasi kami akan menghubungi Anda via WhatsApp/Email untuk konfirmasi jadwal.
                  </p>
                </div>

                <div className="booking-steps mb-5 d-flex justify-content-between">
                  <div className="step text-center px-2">
                    <div className="step-icon mx-auto mb-2 d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--light-background)', color: 'var(--accent-color)', fontSize: '20px' }}>
                      <i className="bi bi-calendar-check"></i>
                    </div>
                    <h6>1. Pilih Treatment</h6>
                  </div>
                  <div className="step text-center px-2">
                    <div className="step-icon mx-auto mb-2 d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--light-background)', color: 'var(--accent-color)', fontSize: '20px' }}>
                      <i className="bi bi-clock"></i>
                    </div>
                    <h6>2. Pilih Tanggal</h6>
                  </div>
                  <div className="step text-center px-2">
                    <div className="step-icon mx-auto mb-2 d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--light-background)', color: 'var(--accent-color)', fontSize: '20px' }}>
                      <i className="bi bi-person-check"></i>
                    </div>
                    <h6>3. Konfirmasi SMS/WA</h6>
                  </div>
                </div>

                <div className="appointment-form p-4 shadow-sm bg-white" style={{ borderRadius: '15px' }}>
                  <form onSubmit={handleSubmit} className="php-email-form">
                    <div className="row gy-4">
                      <div className="col-md-6">
                        <input 
                          type="text" 
                          name="name" 
                          className="form-control" 
                          placeholder="Nama Lengkap" 
                          value={formData.name}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                      <div className="col-md-6">
                        <input 
                          type="email" 
                          name="email" 
                          className="form-control" 
                          placeholder="Alamat Email" 
                          value={formData.email}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                      <div className="col-md-6">
                        <input 
                          type="tel" 
                          name="phone" 
                          className="form-control" 
                          placeholder="No. WhatsApp/Telepon" 
                          value={formData.phone}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                      <div className="col-md-6">
                        <select 
                          name="treatment" 
                          className="form-select" 
                          value={formData.treatment}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Pilih Kategori Treatment</option>
                          <option value="Consultation">Konsultasi Dokter Umum</option>
                          <option value="Facial Glow">Premium Facial Glow</option>
                          <option value="Laser Skin">Laser Skin Rejuvenation</option>
                          <option value="Acne Peel">Acne Clear Chemical Peel</option>
                          <option value="Skin Booster">Micro-Needle Skin Booster</option>
                        </select>
                      </div>
                      <div className="col-md-6">
                        <input 
                          type="date" 
                          name="date" 
                          className="form-control" 
                          value={formData.date}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                      <div className="col-md-6">
                        <select 
                          name="doctor" 
                          className="form-select" 
                          value={formData.doctor}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Pilih Dokter Spesialis</option>
                          <option value="dr-amanda-foster">Dr. Amanda Foster (Dermatologist)</option>
                          <option value="dr-marcus-johnson">Dr. Marcus Johnson (Laser Expert)</option>
                          <option value="dr-rachel-williams">Dr. Rachel Williams (Anti-Aging)</option>
                          <option value="dr-victoria-torres">Dr. Victoria Torres (Skin Care)</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <textarea 
                          name="message" 
                          className="form-control" 
                          rows="4"
                          placeholder="Catatan tambahan mengenai keluhan kulit Anda (opsional)"
                          value={formData.message}
                          onChange={handleChange}
                        ></textarea>
                      </div>
                      <div className="col-12 text-center mt-4">
                        {status.loading && <div className="d-block mb-3 text-primary"><i className="bi bi-arrow-repeat spin"></i> Sedang memproses...</div>}
                        {status.error && <div className="alert alert-danger d-block mb-3">{status.error}</div>}
                        {status.success && <div className="alert alert-success d-block mb-3">Booking berhasil terdaftar! Tim admin kami akan segera menghubungi Anda.</div>}
                        
                        <button type="submit" className="btn btn-primary px-5 py-3" style={{ borderRadius: '30px', fontWeight: '600' }} disabled={status.loading}>
                          Kirim Formulir Booking
                        </button>
                      </div>
                    </div>
                  </form>
                </div>

                <div className="emergency-info text-center mt-4 text-muted small">
                  <p><i className="bi bi-info-circle text-warning me-1"></i> Perlu bantuan cepat? Hubungi Emergency Hotline kami via WhatsApp di <strong>+62 812-3456-7890</strong>.</p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Booking;
