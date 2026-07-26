import React from "react";
import Breadcrumb from "../components/common/Breadcrumb";
import { Link } from "react-router-dom";

const Services = () => {
  const treatments = [
    {
      id: "facial-glow",
      name: "Premium Facial Glow",
      desc: "Perawatan wajah menyeluruh untuk mengangkat sel kulit mati dan mencerahkan secara instan.",
    },
    {
      id: "laser-rejuvenation",
      name: "Laser Skin Rejuvenation",
      desc: "Teknologi laser non-invasif untuk menyamarkan kerutan, bekas jerawat, dan merangsang kolagen.",
    },
    {
      id: "acne-clear-peel",
      name: "Acne Clear Chemical Peel",
      desc: "Eksfoliasi medis intensif untuk mengontrol kelenjar minyak, jerawat aktif, dan mencerahkan noda hitam.",
    },
  ];

  return (
    <>
      <Breadcrumb
        title="Treatments"
        description="Jelajahi berbagai pilihan perawatan estetika premium yang disesuaikan khusus untuk kondisi kulit Anda."
        paths={[{ name: "Treatments", url: "/services" }]}
      />
      <section className="services section">
        <div className="container">
          <div className="row g-4">
            {treatments.map((t) => (
              <div className="col-lg-4" key={t.id} data-aos="fade-up">
                <div
                  className="card h-100 p-4 border-0 shadow-sm"
                  style={{ borderRadius: "12px" }}
                >
                  <i
                    className="bi bi-magic style-icon mb-3"
                    style={{ fontSize: "32px", color: "var(--accent-color)" }}
                  ></i>
                  <h4>{t.name}</h4>
                  <p className="text-muted">{t.desc}</p>
                  <Link
                    to={`/services/${t.id}`}
                    className="mt-auto text-decoration-none"
                    style={{ fontWeight: "600" }}
                  >
                    Detail Perawatan <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
