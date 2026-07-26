import { useState } from 'react';
import { bookingService } from '../services/bookingService';

/**
 * useBooking - Custom hook untuk mengelola state form booking appointment
 * Siap diintegrasikan dengan Laravel API melalui bookingService
 */
const useBooking = () => {
  const initialForm = {
    name: '',
    email: '',
    phone: '',
    treatment: '',
    date: '',
    doctor: '',
    message: ''
  };

  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({
    loading: false,
    error: '',
    success: false
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: false });

    try {
      const response = await bookingService.createBooking(formData);
      if (response.success) {
        setStatus({ loading: false, error: '', success: true });
        setFormData(initialForm);
      } else {
        throw new Error('Booking gagal, silakan coba lagi.');
      }
    } catch (err) {
      setStatus({ loading: false, error: err.message || 'Terjadi kesalahan.', success: false });
    }
  };

  const resetForm = () => {
    setFormData(initialForm);
    setStatus({ loading: false, error: '', success: false });
  };

  return { formData, status, handleChange, handleSubmit, resetForm };
};

export default useBooking;
