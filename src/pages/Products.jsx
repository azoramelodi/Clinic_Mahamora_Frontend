import React, { useEffect, useState } from "react";
import Breadcrumb from "../components/common/Breadcrumb";
import { Link } from "react-router-dom";

const Products = () => {
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/products`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Gagal mengambil data produk");
        }
        return response.json();
      })
      .then((data) => {
        setProductsList(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Data produk gagal dimuat.");
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Breadcrumb
        title="Products"
        description="Rangkaian produk skincare dermatologi premium yang diformulasikan dokter untuk perawatan di rumah."
        paths={[{ name: "Products", url: "/products" }]}
      />

      <section className="products section">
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

              {productsList.map((p) => (

                <div
                  className="col-lg-4"
                  key={p.id}
                  data-aos="fade-up"
                >

                  <div
                    className="card h-100 p-4 border-0 shadow-sm text-center"
                    style={{ borderRadius: "12px" }}
                  >

                    <div className="mb-4">

                      <img
                        src={
                          p.image
                            ? `/images/${p.image}`
                            : "https://via.placeholder.com/180"
                        }
                        alt={p.productName}
                        className="img-fluid"
                        style={{
                          width: "180px",
                          height: "180px",
                          objectFit: "contain",
                        }}
                      />

                    </div>

                    <h4>{p.productName}</h4>

                    <h5 className="text-primary mb-3">
                      Rp {Number(p.price).toLocaleString("id-ID")}
                    </h5>

                    <p className="text-muted small">
                      {p.description}
                    </p>

                    <Link
                      to={`/products/${p.id}`}
                      className="btn btn-outline-primary btn-sm mt-auto"
                    >
                      Detail Produk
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

export default Products;