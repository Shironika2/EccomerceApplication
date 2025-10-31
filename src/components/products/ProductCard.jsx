import React from "react";
import { useLike } from "../../hooks/useLike";
import { useAddToCart } from "../../hooks/useAddToCart";

export default function ProductCard({ product, onClick, cardWidth = "240px" }) {
  const productIdString = String(product.id);
  const { likedProducts, toggleLike } = useLike();
  const { addToCart } = useAddToCart();

  return (
    <div
      className="card border-0 position-relative shadow-sm"
      style={{
        width: cardWidth,
        borderRadius: "18px",
        overflow: "hidden",
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(6px)",
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.08)";
      }}
    >
      {/* ❤️ Like icon */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          toggleLike(productIdString);
        }}
        className="position-absolute top-0 end-0 m-2"
        style={{
          background: "rgba(255,255,255,0.85)",
          borderRadius: "50%",
          padding: "6px 8px",
          fontSize: "1.3rem",
          color: likedProducts.has(productIdString) ? "red" : "#bbb",
          transition: "transform 0.25s ease, color 0.25s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.15)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        {likedProducts.has(productIdString) ? "❤️" : "🤍"}
      </div>

      {/* 🖼️ Image */}
      <div
        className="d-flex justify-content-center align-items-center bg-light"
        style={{
          height: "140px",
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

      {/* 📝 Info Section */}
      <div className="p-3 text-center">
        <h6
          className="fw-semibold mb-1"
          style={{
            fontSize: "0.95rem",
            color: "#222",
            lineHeight: "1.2",
            minHeight: "36px",
          }}
        >
          {product.title.length > 25
            ? product.title.substring(0, 25) + "..."
            : product.title}
        </h6>

        <p
          className="fw-bold mb-3"
          style={{
            color: "#198754",
            fontSize: "1rem",
          }}
        >
          ₹{product.price.toLocaleString("en-IN", {
            maximumFractionDigits: 2,
          })}
        </p>

        <button
          className="btn w-100 fw-semibold"
          style={{
            background: "linear-gradient(90deg, #00b09b, #96c93d)",
            border: "none",
            borderRadius: "10px",
            color: "#fff",
            fontSize: "0.9rem",
            padding: "8px 0",
            transition: "transform 0.25s ease, box-shadow 0.25s ease",
          }}
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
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
  );
}
