import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import { groceries } from "../../data/groceries";
import { useLike } from "../../hooks/useLike";
import { useAddToCart } from "../../hooks/useAddToCart";

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState("");

  const { likedProducts, toggleLike } = useLike();
  const { addToCart } = useAddToCart();

  useEffect(() => {
    if (id) {
      const found = groceries.find((p) => String(p.id) === id);
      setProduct(found || null);
      if (found) setMainImage(found.image);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="container text-center py-5">
        <h5>Product not found.</h5>
      </div>
    );
  }

  const handleThumbnailClick = (img) => setMainImage(img);
  const handleBuyNow = () => {
    navigate("/order-review", { state: { product, quantity } });
  };

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb bg-white px-4 py-3 rounded-4 shadow-sm">
            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none text-primary">
                Home
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link
                to={`/category/${product.category}`}
                className="text-decoration-none text-primary text-capitalize"
              >
                {product.category}
              </Link>
            </li>
            <li className="breadcrumb-item active text-dark" aria-current="page">
              {product.title.length > 40
                ? product.title.substring(0, 40) + "…"
                : product.title}
            </li>
          </ol>
        </nav>

        {/* Product Section */}
        <div className="row g-5">
          {/* Left Side - Image */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <img
                src={mainImage}
                alt={product.title}
                className="w-100"
                style={{
                  height: "440px",
                  objectFit: "contain",
                  backgroundColor: "#fff",
                }}
              />
            </div>

            {/* Thumbnails */}
            <div className="d-flex gap-3 justify-content-center mt-3 flex-wrap">
              {[product.image, product.image, product.image].map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  onClick={() => handleThumbnailClick(img)}
                  className={`border rounded-4 shadow-sm p-2 ${
                    img === mainImage
                      ? "border-primary border-3"
                      : "border-light"
                  }`}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "contain",
                    cursor: "pointer",
                    backgroundColor: "#fff",
                    transition: "all 0.3s ease",
                  }}
                  alt={`Thumbnail ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Side - Product Info */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm p-4 rounded-4">
              {/* Title + Like */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="fw-bold text-dark mb-0">{product.title}</h3>
                <i
                  className={`bi ${
                    likedProducts.has(String(product.id))
                      ? "bi-heart-fill text-danger"
                      : "bi-heart"
                  }`}
                  style={{ fontSize: "1.8rem", cursor: "pointer" }}
                  onClick={() => toggleLike(String(product.id))}
                ></i>
              </div>

              {/* Rating */}
              <div className="d-flex align-items-center mb-3">
                <div className="text-warning me-2">
                  {[...Array(Math.round(product.rating.rate))].map((_, i) => (
                    <i key={i} className="bi bi-star-fill"></i>
                  ))}
                  {[...Array(5 - Math.round(product.rating.rate))].map((_, i) => (
                    <i key={i} className="bi bi-star"></i>
                  ))}
                </div>
                <small className="text-muted me-3">
                  ({product.rating.count} ratings)
                </small>
                <span className="badge bg-success-subtle text-success">
                  In Stock
                </span>
              </div>

              {/* Price Section */}
              <div className="mb-4">
                <span className="text-danger fw-bold fs-2 me-3">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <del className="text-muted me-2">
                  ₹{(product.price * 1.5).toLocaleString("en-IN")}
                </del>
                <span className="badge bg-danger text-white">33% OFF</span>
              </div>

              {/* Quantity + Buttons */}
              <div className="row g-3 align-items-center mb-4">
                <div className="col-md-4">
                  <label htmlFor="quantity" className="form-label fw-semibold">
                    Quantity
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    min={1}
                    value={quantity}
                    className="form-control border-primary-subtle shadow-sm"
                    onChange={(e) => setQuantity(Number(e.target.value))}
                  />
                </div>
                <div className="col-md-8 d-flex gap-3">
                  <button
                    className="btn btn-outline-primary flex-fill fw-semibold py-2"
                    onClick={() => addToCart(product, quantity)}
                  >
                    <i className="bi bi-cart-plus me-2"></i>Add to Cart
                  </button>
                  <button
                    className="btn btn-danger flex-fill fw-semibold py-2"
                    onClick={handleBuyNow}
                  >
                    <i className="bi bi-bag-check me-2"></i>Buy Now
                  </button>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="border-top pt-3 mb-3">
                <h5 className="fw-bold mb-2">Delivery Info</h5>
                <p className="mb-1 text-secondary">
                  {localStorage.getItem("deliveryAddress") ||
                    "Enter address at checkout"}
                </p>
                <p className="text-success small mb-0">
                  Delivery between{" "}
                  {new Date().toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}{" "}
                  and{" "}
                  {new Date(
                    Date.now() + 7 * 24 * 60 * 60 * 1000
                  ).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
              </div>

              {/* Seller Info */}
              <div className="border-top pt-3 mb-3">
                <h5 className="fw-bold mb-2">Seller</h5>
                <p className="mb-0 text-secondary">
                  Raj Enterprises (Verified Seller)
                </p>
              </div>

              {/* Features */}
              <div className="border-top pt-3 mb-3">
                <h5 className="fw-bold mb-2">Product Features</h5>
                <ul className="list-unstyled small mb-0">
                  {[
                    "High Quality Materials",
                    "Durable and Long-lasting",
                    "Easy to Use",
                    "Convenient Maintenance",
                    "Ergonomic Design",
                    "Safe and Reliable",
                  ].map((feature, idx) => (
                    <li key={idx} className="mb-2">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reviews */}
              <div className="border-top pt-3">
                <h5 className="fw-bold mb-3">Customer Reviews</h5>
                {["User123", "Shopaholic"].map((user, idx) => (
                  <div
                    className="d-flex align-items-start mb-3 border-bottom pb-2"
                    key={idx}
                  >
                    <i className="bi bi-person-circle fs-3 text-secondary me-3"></i>
                    <div>
                      <div className="text-warning mb-1">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className="bi bi-star-fill"></i>
                        ))}
                      </div>
                      <p className="mb-1 small text-dark">
                        {user === "User123"
                          ? "Great product! Exactly as described and arrived quickly."
                          : "Excellent value for money. Highly recommend!"}
                      </p>
                      <p className="text-muted small mb-0">— {user}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-dark text-white text-center py-3 mt-5 rounded-top-4 shadow-lg">
          <p className="mb-0">&copy; 2025 JioMart. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
}
