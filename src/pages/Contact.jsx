import React, { useState } from 'react';
import Breadcrumb from '../components/common/Breadcrumb';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: false });

    // Simulate sending message
    setTimeout(() => {
      setStatus({ loading: false, error: '', success: true });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1000);
  };

  return (
    <>
      <Breadcrumb 
        title="Contact Us" 
        description="Hubungi tim layanan Mahamora Clinic. Kami siap menjawab pertanyaan dan melayani kebutuhan Anda."
        paths={[{ name: 'Contact', url: '/contact' }]}
      />

      <section id="contact" className="contact section">
        <div className="container" data-aos="fade-up">
          <div className="row g-5">
            <div className="col-lg-5">
              <div className="contact-info-wrapper">
                <div className="contact-info-item" data-aos="fade-up" data-aos-delay="100">
                  <div className="info-icon">
                    <i className="bi bi-geo-alt"></i>
                  </div>
                  <div className="info-content">
                    <h3>Lokasi Klinik</h3>
                    <p>Jl. Aesthetic Boulevard No. 123, Design District, Jakarta 10012</p>
                  </div>
                </div>

                <div className="contact-info-item" data-aos="fade-up" data-aos-delay="200">
                  <div className="info-icon">
                    <i className="bi bi-envelope"></i>
                  </div>
                  <div className="info-content">
                    <h3>Email Resmi</h3>
                    <p>info@mahamora.com</p>
                    <p>support@mahamora.com</p>
                  </div>
                </div>

                <div className="contact-info-item" data-aos="fade-up" data-aos-delay="300">
                  <div className="info-icon">
                    <i className="bi bi-headset"></i>
                  </div>
                  <div className="info-content">
                    <h3>Jam Operasional</h3>
                    <p>Senin - Jumat: 09:00 - 18:00 WIB</p>
                    <p>Sabtu: 09:00 - 16:00 WIB</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="contact-form-card" data-aos="fade-up" data-aos-delay="200">
                <h2>Kirim Pesan</h2>
                <p className="mb-4">Punya pertanyaan seputar treatment atau produk skincare kami? Kirimkan pesan Anda melalui formulir di bawah ini.</p>

                <form onSubmit={handleSubmit} className="php-email-form">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <input 
                        type="text" 
                        className="form-control" 
                        name="name" 
                        placeholder="Nama Anda" 
                        value={formData.name}
                        onChange={handleChange}
                        required 
                      />
                    </div>

                    <div className="col-md-6">
                      <input 
                        type="email" 
                        className="form-control" 
                        name="email" 
                        placeholder="Email Anda" 
                        value={formData.email}
                        onChange={handleChange}
                        required 
                      />
                    </div>

                    <div className="col-12">
                      <input 
                        type="text" 
                        className="form-control" 
                        name="subject" 
                        placeholder="Subjek Pesan" 
                        value={formData.subject}
                        onChange={handleChange}
                        required 
                      />
                    </div>

                    <div className="col-12">
                      <textarea 
                        className="form-control" 
                        name="message" 
                        placeholder="Pesan Anda" 
                        rows="6" 
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12 text-center">
                      {status.loading && <div className="d-block mb-3 text-primary"><i className="bi bi-arrow-repeat spin"></i> Sedang mengirim...</div>}
                      {status.error && <div className="alert alert-danger d-block mb-3">{status.error}</div>}
                      {status.success && <div className="alert alert-success d-block mb-3">Pesan Anda berhasil terkirim. Terima kasih!</div>}

                      <button type="submit" className="btn btn-primary px-5 py-3" style={{ borderRadius: '30px', fontWeight: '600' }} disabled={status.loading}>
                        Kirim Pesan
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div className="container-fluid map-container mt-5" data-aos="fade-up">
          <div className="map-overlay"></div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.2482348398!2d106.7891321703666!3d-6.229746487127993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e849e7ecf1%3A0x8fc9c71a3962660d!2sJakarta%20Selatan%2C%20Kota%20Jakarta%20Selatan%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1676961268712!5m2!1sid!2sid"
            width="100%" 
            height="450" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi Mahamora Clinic"
          ></iframe>
        </div>
      </section>
    </>
  );
};

export default Contact;
