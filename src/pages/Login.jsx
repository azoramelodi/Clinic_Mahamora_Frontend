import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '', name: '', phone: '' });
  const [status, setStatus] = useState({ loading: false, error: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '' });

    try {
      if (isRegister) {
        await authService.register(formData);
        setIsRegister(false);
        setStatus({ loading: false, error: '' });
        alert('Registrasi berhasil! Silakan login.');
      } else {
        const response = await authService.login({ email: formData.email, password: formData.password });
        login(response.user, response.token);
        navigate('/');
      }
    } catch (err) {
      setStatus({ loading: false, error: err.message || 'Terjadi kesalahan. Coba lagi.' });
    }
  };

  return (
    <>
      <Breadcrumb
        title={isRegister ? 'Register' : 'Login'}
        description="Masuk ke akun Mahamora Anda untuk melihat riwayat perawatan, status booking, dan poin reward kecantikan Anda."
        paths={[{ name: isRegister ? 'Register' : 'Login', url: '/login' }]}
      />
      <section className="login section">
        <div className="container" data-aos="fade-up">
          <div className="row justify-content-center">
            <div className="col-lg-5 col-md-8">
              <div className="p-4 p-md-5 shadow bg-white" style={{ borderRadius: '15px' }}>
                <h3 className="mb-4 text-center">{isRegister ? 'Daftar Akun Baru' : 'Masuk Akun'}</h3>

                {status.error && (
                  <div className="alert alert-danger mb-3">{status.error}</div>
                )}

                <form onSubmit={handleAuthSubmit}>
                  {isRegister && (
                    <>
                      <div className="mb-3">
                        <label className="form-label">Nama Lengkap</label>
                        <input
                          type="text"
                          name="name"
                          className="form-control"
                          placeholder="Nama Anda"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">No. Telepon / WhatsApp</label>
                        <input
                          type="tel"
                          name="phone"
                          className="form-control"
                          placeholder="0812xxxxxx"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </>
                  )}
                  <div className="mb-3">
                    <label className="form-label">Alamat Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Kata Sandi</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-3"
                    style={{ borderRadius: '30px', fontWeight: '600' }}
                    disabled={status.loading}
                  >
                    {status.loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Memproses...
                      </>
                    ) : (
                      isRegister ? 'Daftar Akun' : 'Masuk Sekarang'
                    )}
                  </button>
                </form>

                <div className="mt-4 text-center">
                  <p className="text-muted small">
                    {isRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
                    <span
                      onClick={() => {
                        setIsRegister(!isRegister);
                        setStatus({ loading: false, error: '' });
                      }}
                      style={{ color: 'var(--accent-color)', cursor: 'pointer', fontWeight: '600' }}
                    >
                      {isRegister ? 'Masuk di sini' : 'Daftar sekarang'}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;
