import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Breadcrumb from "../components/common/Breadcrumb";

const ProductDetail = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Produk tidak ditemukan");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <h2>Loading...</h2>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h2>Produk tidak ditemukan</h2>

        <Link to="/products" className="btn btn-primary mt-3">
          Kembali ke Produk
        </Link>
      </div>
    );
  }

  return (
    <>
      <Breadcrumb
        title={product.productName}
        description="Informasi lengkap produk skincare Mahamora Aesthetic Clinic."
        paths={[
          { name: "Products", url: "/products" },
          { name: product.productName, url: `/products/${product.id}` },
        ]}
      />

      <section className="product-details section">
        <div className="container">
          <div className="row align-items-center g-5">

            {/* Gambar Produk */}
            <div className="col-lg-6" data-aos="fade-right">
              <div
                className="bg-white shadow-sm rounded-4 p-5 text-center"
                style={{ border: "1px solid #eee" }}
              >
                <img
                  src={`/images/${product.image}`}
                  alt={product.productName}
                  className="img-fluid"
                  style={{
                    maxHeight: "420px",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>

            {/* Informasi Produk */}
            <div className="col-lg-6" data-aos="fade-left">

              <span
                className="badge mb-3"
                style={{
                  backgroundColor: "var(--accent-color)",
                  color: "#fff",
                  fontSize: "14px",
                  padding: "8px 15px",
                  borderRadius: "30px",
                }}
              >
                Mahamora Skincare
              </span>

              <h2 className="fw-bold">
                {product.productName}
              </h2>

              <h3
                className="mt-3 mb-4"
                style={{
                  color: "var(--accent-color)",
                  fontWeight: "700",
                }}
              >
                Rp {Number(product.price).toLocaleString("id-ID")}
              </h3>

              {/* Deskripsi */}
              <p
                className="text-muted"
                style={{
                  lineHeight: "1.9",
                  textAlign: "justify",
                }}
              >
                {product.description}
              </p>

              <hr className="my-4" />

              {/* Cara Pemakaian */}
              <h5 className="fw-bold">
                Cara Pemakaian
              </h5>

              <p
                className="text-muted"
                style={{
                  lineHeight: "1.8",
                  textAlign: "justify",
                }}
              >
                {product.usage}
              </p>

              <hr className="my-4" />

              {/* Stok */}
              <h5 className="fw-bold">
                Stok Produk
              </h5>

              <p className="text-muted">
                {product.stock} pcs tersedia
              </p>

              <div className="d-flex flex-wrap gap-3 mt-5">

                <a
                  href={`https://wa.me/6285799674714?text=${encodeURIComponent(
`Halo Admin Mahamora 👋

Saya ingin melakukan pemesanan produk.

Nama :
Produk : ${product.productName}
Jumlah :
Alamat :
No. HP :

Terima kasih.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success px-4 py-3"
                >
                  <i className="bi bi-whatsapp me-2"></i>
                  Beli via WhatsApp
                </a>

                <Link
                  to="/products"
                  className="btn btn-outline-secondary px-4 py-3"
                >
                  <i className="bi bi-arrow-left me-2"></i>
                  Kembali ke Produk
                </Link>

              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetail;