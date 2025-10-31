import React from "react";
import { groceries } from "../../data/groceries";

export default function ProductList() {
  return (
    <div
      className="container py-4"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "1.5rem",
      }}
    >
      {groceries.map((product) => (
        <div
          key={product.id}
          className="card shadow-sm border-0 position-relative"
          style={{
            borderRadius: "16px",
            overflow: "hidden",
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(6px)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.08)";
          }}
        >
          {/* 🖼️ Product Image */}
          <div
            className="bg-light d-flex justify-content-center align-items-center"
            style={{
              height: "160px",
              overflow: "hidden",
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{
                height: "100%",
                width: "auto",
                objectFit: "contain",
                mixBlendMode: "multiply",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>

          {/* 📝 Product Info */}
          <div className="p-3 text-center">
            <h6
              className="fw-bold mb-1"
              style={{
                fontSize: "1rem",
                color: "#222",
                lineHeight: "1.3",
              }}
            >
              {product.title.length > 25
                ? product.title.substring(0, 25) + "..."
                : product.title}
            </h6>

            <p
              className="text-muted mb-1"
              style={{ fontSize: "0.9rem", height: "40px", overflow: "hidden" }}
            >
              {product.description}
            </p>

            <p
              className="fw-bold text-success mb-2"
              style={{ fontSize: "1rem" }}
            >
              ₹{product.price.toFixed(2)}
            </p>

            <span
              className="badge bg-light text-dark border"
              style={{ fontSize: "0.8rem" }}
            >
              {product.category}
            </span>

            <p className="mt-2 mb-0 text-muted" style={{ fontSize: "0.85rem" }}>
              In Stock: <strong>{product.quantity}</strong>
            </p>

            <button
              className="btn w-100 fw-semibold mt-3"
              style={{
                background: "linear-gradient(90deg, #007bff, #00bfff)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                padding: "8px 0",
                fontSize: "0.9rem",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
              }}
              onClick={() => alert(`Added ${product.title} to cart`)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              🛒 Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
