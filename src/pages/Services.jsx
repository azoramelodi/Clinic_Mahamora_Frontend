import React, { useEffect, useState } from "react";
import Breadcrumb from "../components/common/Breadcrumb";
import { Link } from "react-router-dom";

const Services = () => {
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/services`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Gagal mengambil data layanan");
        }
        return response.json();
      })
      .then((data) => {
        setTreatments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Data layanan gagal dimuat.");
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Breadcrumb
        title="Treatments"
        description="Jelajahi berbagai pilihan perawatan estetika premium yang disesuaikan khusus untuk kondisi kulit Anda."
        paths={[{ name: "Treatments", url: "/services" }]}
      />

      <section className="services section">
        <div className="container">

          {loading && (
            <div className="text-center py-5">
              <h5>Loading...</h5>
            </div>
          )}

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="row g-4">
              {treatments.map((t) => (
                <div
                  className="col-lg-4"
                  key={t.id}
                  data-aos="fade-up"
                >
                  <div
                    className="card h-100 p-4 border-0 shadow-sm"
                    style={{ borderRadius: "12px" }}
                  >
                    <i
                      className="bi bi-magic style-icon mb-3"
                      style={{
                        fontSize: "32px",
                        color: "var(--accent-color)",
                      }}
                    ></i>

                    <h4>{t.serviceName}</h4>

                    <p className="text-muted">
                      {t.description}
                    </p>

                    <Link
                      to={`/services/${t.id}`}
                      className="mt-auto text-decoration-none"
                      style={{ fontWeight: "600" }}
                    >
                      Detail Perawatan{" "}
                      <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>
    </>
  );
};

export default Services;