import { useState, useMemo } from 'react';

/**
 * useProductFilter - Custom hook for managing search and category filters.
 * @param {Array} products - The initial list of products
 * @returns {object} { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, categories, filteredProducts }
 */
const useProductFilter = (products) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  // Extract unique categories from product list
  const categories = useMemo(() => {
    if (!products || products.length === 0) return ['Semua'];
    const cats = ['Semua', ...new Set(products.map((p) => p.category))];
    return cats;
  }, [products]);

  // Filter products by search query and selected category
  const filteredProducts = useMemo(() => {
    if (!products || products.length === 0) return [];
    
    let result = products;

    if (selectedCategory !== 'Semua') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.brand?.toLowerCase().includes(query)
      );
    }

    return result;
  }, [products, searchQuery, selectedCategory]);

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    categories,
    filteredProducts,
  };
};

export default useProductFilter;
