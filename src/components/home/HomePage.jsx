import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./HomePage.css";
import { HashLink } from "react-router-hash-link";

import banner from "../../assets/FrontBanner.jpg";
import { groceries } from "../../data/groceries";

const categories = [
  { name: "Edible Oils", icon: "bi-droplet-half", color: "#ffcc80" },
  { name: "Flour & Grains", icon: "bi-basket3", color: "#a5d6a7" },
  { name: "Fruits & Vegetables", icon: "bi-fire", color: "#f48fb1" },
  { name: "Beverages", icon: "bi-cup-hot", color: "#90caf9" },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) setUserName(storedName);
  }, []);

  const handleCategoryClick = (category) => {
    navigate(`/category/${encodeURIComponent(category)}`);
  };

  const handleProductClick = (id) => {
    navigate(`/products/${id}`);
  };

  // Group products by category
  const productsByCategory = categories.map((cat) => ({
    ...cat,
    items: groceries.filter((p) => p.category === cat.name).slice(0, 4),
  }));

  return (
    <div className="home-page">
      {/* 🌈 Hero Section */}
      <div
        className="hero-section position-relative text-center text-white mx-4 rounded-4 overflow-hidden shadow-sm"
        style={{ marginTop: "20px" }}
      >
        <img
          src={banner}
          alt="Shop Banner"
          className="img-fluid w-100 hero-banner"
          style={{
            borderRadius: "1rem",
            maxHeight: "450px",
            objectFit: "cover",
          }}
        />

        <div className="hero-overlay d-flex flex-column justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100">
          <h1 className="fw-bold display-5 mb-3">Welcome to GrowMart</h1>
          <p className="lead mb-4">
            Shop fresh, fast, and affordable groceries every day!
          </p>

          {/* ✅ Smooth scroll using HashLink */}
          <HashLink
            smooth
            to="#product-section"
            className="btn btn-light btn-lg fw-semibold shadow-sm"
          >
            Shop Now <i className="bi bi-arrow-right-circle ms-2"></i>
          </HashLink>
        </div>
      </div>

      {/* 🛒 Categories */}
      <section className="container my-5">
      <h3
   className="category-heading fw-bold text-center mb-4">
  Shop by Category
</h3>



        <div className="row g-4 justify-content-center">
          {categories.map((cat) => (
            <div className="col-6 col-md-3" key={cat.name}>
              <div
                className="category-card text-center p-4 shadow-sm rounded-4"
                style={{
                  background: `${cat.color}33`,
                  cursor: "pointer",
                  transition: "transform 0.3s ease",
                }}
                onClick={() => handleCategoryClick(cat.name)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <i
                  className={`bi ${cat.icon} fs-1 mb-3`}
                  style={{ color: cat.color }}
                ></i>
                <h6 className="fw-bold">{cat.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🏷️ Featured per Category */}
      <section id="product-section" className="bg-light py-5">
        <div className="container">
          <h3 className="fw-bold text-center text-dark mb-5">
            Featured Groceries
          </h3>

          {productsByCategory.map(
            (cat) =>
              cat.items.length > 0 && (
                <div key={cat.name} className="mb-5">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className="fw-semibold text-dark">{cat.name}</h4>
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => handleCategoryClick(cat.name)}
                    >
                      View All
                    </button>
                  </div>

                  <div className="d-flex overflow-auto gap-3 pb-2 hide-scrollbar">
                    {cat.items.map((product) => (
                      <div
                        key={product.id}
                        className="card shadow-sm border-0 rounded-4"
                        style={{
                          minWidth: "200px",
                          cursor: "pointer",
                          transition: "transform 0.3s ease",
                        }}
                        onClick={() => handleProductClick(product.id)}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.transform =
                            "translateY(-5px)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.transform = "translateY(0)")
                        }
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          className="card-img-top p-3"
                          style={{
                            height: "160px",
                            objectFit: "contain",
                          }}
                        />
                        <div className="card-body text-center">
                          <h6 className="fw-semibold mb-1">
                            {product.title.length > 22
                              ? product.title.substring(0, 22) + "..."
                              : product.title}
                          </h6>
                          <p className="text-success fw-bold mb-1">
                            ₹{product.price}
                          </p>
                          <small className="text-muted">
                            <i className="bi bi-star-fill text-warning me-1"></i>
                            {product.rating.rate} ({product.rating.count})
                          </small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
          )}
        </div>
      </section>

      {/* 💬 Footer */}
      <footer className="footer bg-dark text-white text-center py-4 mt-5">
        <div className="container">
          <p className="mb-1">
            &copy; {new Date().getFullYear()} GrowMart — Your Trusted Grocery
            Partner
          </p>
          <div>
            <i className="bi bi-facebook mx-2"></i>
            <i className="bi bi-instagram mx-2"></i>
            <i className="bi bi-twitter-x mx-2"></i>
          </div>
        </div>
      </footer>
    </div>
  );
}
