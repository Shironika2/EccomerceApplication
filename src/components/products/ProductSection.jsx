import React from 'react';
import ProductCard from './ProductCard';
import { useLike } from '../../hooks/useLike';
import { useAddToCart } from '../../hooks/useAddToCart';

export default function ProductSection({
  products,
  categories,
  loading,
  error,
  onViewAllClick,
  onProductClick,
}) {
  const { likedProducts, toggleLike } = useLike();
  const { addToCart } = useAddToCart();

  const handleBuyNow = (product) => {
    alert(`Buy Now clicked for ${product.title}!`);
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2 text-muted">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger text-center my-5">{error}</div>;
  }

  return (
    <div className="container py-4">
      {categories.map((category, index) => {
        const catData = products.find((p) => p.categoryName === category);
        if (!catData || !catData.items.length) return null;

        return (
          <section key={index} className="mb-5">
            {/* Section Header */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3 className="fw-bold text-dark mb-0 text-capitalize">
                {category}
              </h3>
              <button
                className="btn btn-outline-primary btn-sm rounded-pill px-3"
                onClick={() => onViewAllClick(category)}
              >
                View All
              </button>
            </div>

            {/* Product Cards Carousel Style */}
            <div className="d-flex flex-wrap gap-3 justify-content-start">
              {catData.items.map((product) => (
                <div
                  key={product.id}
                  className="card border-0 shadow-sm rounded-4 overflow-hidden position-relative"
                  style={{
                    width: '200px',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = 'translateY(-5px)')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = 'translateY(0)')
                  }
                >
                  <div
                    className="position-absolute top-0 end-0 m-2"
                    onClick={() => toggleLike(String(product.id))}
                    style={{ cursor: 'pointer', zIndex: 5 }}
                  >
                    <i
                      className={`bi ${
                        likedProducts.has(String(product.id))
                          ? 'bi-heart-fill text-danger'
                          : 'bi-heart text-muted'
                      } fs-5`}
                    ></i>
                  </div>

                  <img
                    src={product.image}
                    alt={product.title}
                    className="card-img-top p-3"
                    style={{ height: '160px', objectFit: 'contain' }}
                    onClick={() => onProductClick(product.id)}
                  />

                  <div className="card-body text-center">
                    <h6
                      className="fw-semibold text-truncate mb-1"
                      title={product.title}
                    >
                      {product.title}
                    </h6>
                    <p className="text-muted small mb-1 text-capitalize">
                      {product.category || 'Uncategorized'}
                    </p>
                    <p className="fw-bold text-danger mb-2">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>

                    <div className="d-flex justify-content-center gap-2">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => addToCart(product, 1)}
                      >
                        <i className="bi bi-cart-plus me-1"></i>Cart
                      </button>
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => handleBuyNow(product)}
                      >
                        <i className="bi bi-lightning-charge me-1"></i>Buy
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
