import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { groceries } from '../../data/groceries';

export default function SearchPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [products] = useState(groceries);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchParams, setSearchParams] = useState({});

  const parseQueryParams = (queryString) => {
    const params = new URLSearchParams(queryString);
    const query = params.get('q') || undefined;
    const category = params.get('category') || undefined;
    return { query, category };
  };

  useEffect(() => {
    const currentSearchParams = parseQueryParams(location.search);
    setSearchParams(currentSearchParams);
  }, [location.search]);

  useEffect(() => {
    let results = [...products];

    if (searchParams.query) {
      const q = searchParams.query.toLowerCase();
      results = results.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (searchParams.category) {
      results = results.filter(
        (p) => p.category.toLowerCase() === searchParams.category.toLowerCase()
      );
    }

    setFilteredProducts(results);
  }, [products, searchParams]);

  const handleProductClick = (productId) => {
    navigate(`/products/${productId}`);
  };

  return (
    <div
      className="d-flex flex-column min-vh-100"
      style={{
        backgroundColor: '#f9fafb',
        fontFamily: 'Poppins, sans-serif',
      }}
    >
      <div className="container py-4 flex-grow-1">
        <h3 className="fw-bold text-center mb-4 text-primary">
          Search Results
        </h3>

        {!filteredProducts.length ? (
          <div className="text-center my-5">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              alt="no results"
              style={{ width: '100px', opacity: 0.7 }}
            />
            <p className="mt-3 text-muted">
              No products found matching your search.
            </p>
            <p className="text-secondary small">
              Try using different keywords or categories.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="col-6 col-sm-4 col-md-3 col-lg-2"
              >
                <div
                  className="card h-100 border-0 shadow-sm hover-card"
                  style={{
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                  onClick={() => handleProductClick(product.id)}
                >
                  <div
                    className="position-relative"
                    style={{ height: '200px', background: '#fff' }}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="img-fluid p-3 mx-auto d-block"
                      style={{
                        height: '100%',
                        objectFit: 'contain',
                      }}
                    />
                  </div>
                  <div className="card-body text-center">
                    <h6 className="fw-semibold mb-2 text-truncate">
                      {product.title}
                    </h6>
                    <p className="text-success mb-1 fw-bold">
                      ₹{product.price.toFixed(2)}
                    </p>
                    <small className="text-muted">
                      <i className="bi bi-star-fill text-warning"></i>{' '}
                      {product.rating.rate} ({product.rating.count})
                    </small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer
        className="text-center py-3 mt-auto"
        style={{
          backgroundColor: '#0d6efd',
          color: 'white',
          fontSize: '0.9rem',
        }}
      >
        &copy; 2025 JioMart. All Rights Reserved.
      </footer>
    </div>
  );
}
