import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Breadcrumb from "../components/common/Breadcrumb";

const ServiceDetail = () => {
  const { id } = useParams();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/services/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Gagal mengambil detail service");
        }
        return res.json();
      })
      .then((data) => {
        setService(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <h3>Loading...</h3>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="text-center py-5">
        <h3>Service tidak ditemukan.</h3>
      </div>
    );
  }

  return (
    <>
      <Breadcrumb
        title="Detail Perawatan"
        description="Pelajari kegunaan, prosedur, dan hasil dari treatment pilihan Anda."
        paths={[
          { name: "Treatments", url: "/services" },
          { name: service.serviceName, url: `/services/${service.id}` },
        ]}
      />

      <section className="service-details section">
        <div className="container">
          <div className="row">

            <div className="col-lg-8" data-aos="fade-right">

              <h3>{service.serviceName}</h3>

              <p className="mt-4">
                {service.description}
              </p>

              <h5 className="mt-4">Manfaat Utama</h5>

              <ul>
                <li>{service.benefit1}</li>
                <li>{service.benefit2}</li>
                <li>{service.benefit3}</li>
                <li>{service.benefit4}</li>
              </ul>

              <div className="mt-5">
                <Link
                  to="/booking"
                  className="btn btn-primary px-4 py-2 me-3"
                >
                  Book Appointment
                </Link>

                <Link
                  to="/services"
                  className="btn btn-outline-secondary px-4 py-2"
                >
                  Kembali ke Treatments
                </Link>
              </div>

            </div>

            <div className="col-lg-4" data-aos="fade-left">
              <div className="p-4 bg-light rounded-3">

                <h5>Informasi Penting</h5>

                <hr />

                <p>
                  <strong>Durasi:</strong> {service.duration}
                </p>

                <p>
                  <strong>Downtime:</strong> {service.downtime}
                </p>

                <p>
                  <strong>Interval:</strong> {service.intervalTime}
                </p>

                <p>
                  <strong>Tipe Kulit:</strong> {service.skinType}
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;