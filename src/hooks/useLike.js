import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const isUserLoggedIn = () => {
  const userName = localStorage.getItem('userName');
  const userMobile = localStorage.getItem('userMobile');
  return Boolean(
    (userName && userName.trim() !== '') || 
    (userMobile && userMobile.trim() !== '')
  );
};

export const useLike = (initialLikedProducts = new Set()) => {
  const navigate = useNavigate();

  const [likedProducts, setLikedProducts] = useState(() => {
    const saved = localStorage.getItem('likedProducts');
    return saved ? new Set(JSON.parse(saved)) : initialLikedProducts;
  });

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('likedProducts');
      if (saved) setLikedProducts(new Set(JSON.parse(saved)));
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const toggleLike = useCallback(
    (productId) => {
      if (!isUserLoggedIn()) {
        alert('Please sign in to like products.');
        navigate('/login');
        return;
      }

      setLikedProducts((prevLikedProducts) => {
        const saved = localStorage.getItem('likedProducts');
        const currentSet = saved ? new Set(JSON.parse(saved)) : new Set();
        const newLikedProducts = new Set([...currentSet, ...prevLikedProducts]);

        if (newLikedProducts.has(productId)) {
          newLikedProducts.delete(productId); // Unlike
        } else {
          newLikedProducts.add(productId); // Like
        }

        localStorage.setItem('likedProducts', JSON.stringify(Array.from(newLikedProducts)));

        return newLikedProducts;
      });
    },
    [navigate]
  );

  return { likedProducts, toggleLike };
};
