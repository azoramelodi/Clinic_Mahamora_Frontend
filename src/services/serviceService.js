import { apiClient } from './api';

const dummyTreatments = [
  { id: 'facial-glow', name: 'Premium Facial Glow', desc: 'Perawatan wajah menyeluruh untuk mengangkat sel kulit mati dan mencerahkan secara instan.' },
  { id: 'laser-rejuvenation', name: 'Laser Skin Rejuvenation', desc: 'Teknologi laser non-invasif untuk menyamarkan kerutan, bekas jerawat, dan merangsang kolagen.' },
  { id: 'acne-clear-peel', name: 'Acne Clear Chemical Peel', desc: 'Eksfoliasi medis intensif untuk mengontrol kelenjar minyak, jerawat aktif, dan mencerahkan noda hitam.' },
];

export const serviceService = {
  getServices: async () => {
    await apiClient.get('/services');
    return dummyTreatments;
  },

  getServiceById: async (id) => {
    await apiClient.get(`/services/${id}`);
    return dummyTreatments.find(t => t.id === id) || null;
  }
};
