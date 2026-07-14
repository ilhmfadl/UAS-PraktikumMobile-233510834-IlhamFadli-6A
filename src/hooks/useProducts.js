import { useState, useEffect } from 'react';
import { fetchProducts } from '../services/product';

/**
 * useProducts - Custom hook for fetching and managing product data state.
 * @returns {object} { products, isLoading, isRefreshing, error, loadProducts }
 */
const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadProducts = async (refresh = false) => {
    if (refresh) setIsRefreshing(true);
    else setIsLoading(true);
    setError(null);

    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return {
    products,
    isLoading,
    isRefreshing,
    error,
    loadProducts,
  };
};

export default useProducts;
