import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const person1 = "https://randomuser.me/api/portraits/men/32.jpg";
const person2 = "https://randomuser.me/api/portraits/women/44.jpg";
const person3 = "https://randomuser.me/api/portraits/men/65.jpg";
const person4 = "https://randomuser.me/api/portraits/women/68.jpg";

const testimonials = [
  {
    id: 1,
    name: 'Andi Pratama',
    username: '@andipratama',
    rating: 5,
    text: 'Treatment Laser Rejuvenation di Mahamora benar-benar membuat kulit saya jauh lebih bersih dan bekas jerawat memudar. Dokter dan therapist sangat ramah serta profesional.',
    image: person1,
  },
  {
    id: 2,
    name: 'Putri Maharani',
    username: '@putrimaharani',
    rating: 5,
    text: 'Sudah hampir 4 bulan memakai skincare dokter Mahamora. Wajah saya sekarang jauh lebih cerah, lembap, dan jerawat juga sangat berkurang. Sangat puas dengan hasilnya.',
    image: person2,
  },
  {
    id: 3,
    name: 'Rizky Saputra',
    username: '@rizkysaputra',
    rating: 5,
    text: 'Awalnya ragu mencoba treatment Skin Booster, tetapi setelah konsultasi dengan dokter saya jadi yakin. Hasilnya wajah terlihat lebih segar, glowing, dan pori-pori mengecil.',
    image: person3,
  },
  {
    id: 4,
    name: 'Nabila Azzahra',
    username: '@nabilaazz',
    rating: 5,
    text: 'Tempatnya nyaman, bersih, dan pelayanan sangat premium. Setelah Chemical Peeling di Mahamora, kulit terasa lebih halus, komedo berkurang, dan makeup jadi lebih menempel.',
    image: person4,
  },
];

const Testimonial = () => {
  return (
    <section
      id="featured-testimonials"
      className="featured-testimonials section"
    >
      <div className="container section-title" data-aos="fade-up">
        <h2>Apa Kata Pasien Kami</h2>
        <p>
          Simak pengalaman nyata para pasien yang telah mempercayakan
          perawatan kulit mereka kepada Mahamora Aesthetic Clinic.
        </p>
      </div>

      <div
        className="container"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="testimonials-14">
          <Swiper
            modules={[Pagination, Autoplay]}
            loop={true}
            speed={600}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            slidesPerView={3}
            spaceBetween={24}
            pagination={{
              el: '.swiper-pagination',
              type: 'bullets',
              clickable: true,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="init-swiper"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="testimonial-item">
                  <div className="stars">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <i
                        className="bi bi-star-fill"
                        key={i}
                      ></i>
                    ))}
                  </div>

                  <p>"{item.text}"</p>

                  <div className="profile">
                    <img
                      src={item.image}
                      className="testimonial-img"
                      alt={item.name}
                    />

                    <div className="info">
                      <h4>
                        {item.name}{' '}
                        <i className="bi bi-patch-check-fill text-primary"></i>
                      </h4>

                      <span>{item.username}</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}

            <div className="swiper-pagination mt-4 position-relative"></div>
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;