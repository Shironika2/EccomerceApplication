import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductCard from "../products/ProductCard";
import { groceries } from "../../data/groceries";
import { useLike } from "../../hooks/useLike";
import { useAddToCart } from "../../hooks/useAddToCart";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const { likedProducts, toggleLike } = useLike();
  const { addToCart } = useAddToCart();
  const navigate = useNavigate();

  const currentCategoryName = categoryName ? categoryName.replace(/%20/g, " ") : "";

  useEffect(() => {
    if (!currentCategoryName) {
      setProducts([]);
      return;
    }

    const filteredProducts = groceries.filter(
      (p) => p.category.toLowerCase() === currentCategoryName.toLowerCase()
    );
    setProducts(filteredProducts);
  }, [currentCategoryName]);

  const handleBuyNow = (product) => {
    const productWithQuantity = { ...product, quantity: product.quantity ?? 1 };
    localStorage.setItem("buyNowItem", JSON.stringify(productWithQuantity));
    navigate("/checkout");
  };

  return (
    <div
      className="py-5"
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
      }}
    >
      <div
        className="container p-4 rounded-4 shadow-sm bg-white"
        style={{ maxWidth: "1300px" }}
      >
        <h2
          className="fw-bold mb-4 text-center text-capitalize"
          style={{
            color: "#2b2b2b",
            letterSpacing: "0.5px",
            borderBottom: "3px solid #0d6efd",
            display: "inline-block",
            paddingBottom: "8px",
          }}
        >
          🛒 Category: {currentCategoryName}
        </h2>

        {products.length > 0 ? (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-4 mt-3">
            {products.map((product) => (
              <div key={product.id} className="col">
                <ProductCard
                  product={product}
                  likedProducts={likedProducts}
                  onLikeToggle={toggleLike}
                  onAddToCart={addToCart}
                  onBuyNow={handleBuyNow}
                  onClick={() => navigate(`/products/${product.id}`)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div
            className="text-center mt-5"
            style={{
              color: "#6c757d",
              fontSize: "1.1rem",
              fontWeight: "500",
            }}
          >
            <p>Sorry, no products found in this category.</p>
            <button
              className="btn btn-primary px-4 mt-3"
              onClick={() => navigate("/home")}
            >
              Back to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
