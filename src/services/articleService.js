import { apiClient } from './api';

const dummyArticles = [
  { id: 'tips-skin-barrier', title: '5 Tips Menjaga Skin Barrier Tetap Sehat', date: '10 Juli 2026', author: 'Dr. Amanda Foster', excerpt: 'Skin barrier yang rusak adalah penyebab utama kulit sensitif dan mudah berjerawat. Simak tips perawatannya di sini...' },
  { id: 'pilihan-treatment-flek', title: 'Pilihan Treatment Terbaik Menghilangkan Flek Hitam', date: '05 Juli 2026', author: 'Dr. Victoria Torres', excerpt: 'Flek hitam akibat paparan sinar matahari seringkali mengganggu penampilan. Pelajari laser treatment terbaik untuk masalah ini...' },
  { id: 'kandungan-skincare-acne', title: 'Mengenal Kandungan Skincare untuk Kulit Berjerawat', date: '28 Juni 2026', author: 'Dr. Marcus Johnson', excerpt: 'Salicylic Acid, Niacinamide, dan Tea Tree Oil adalah bahan aktif populer. Pelajari cara kerjanya mengatasi jerawat...' },
];

export const articleService = {
  getArticles: async () => {
    await apiClient.get('/articles');
    return dummyArticles;
  },

  getArticleById: async (id) => {
    await apiClient.get(`/articles/${id}`);
    return dummyArticles.find(a => a.id === id) || null;
  }
};
