import { useState, useEffect } from 'react';
import { productService } from '@shared/lib/services';
import { IProduct, IFilterOptions } from '@types';

interface UseProductsOptions {
  initialFilters?: IFilterOptions & { q?: string };
  initialPage?: number;
  initialLimit?: number;
}

interface UseProductsReturn {
  products: IProduct[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  filters: IFilterOptions & { q?: string };
  fetchProducts: (filters?: IFilterOptions & { q?: string }, page?: number, limit?: number) => Promise<void>;
  updateFilters: (newFilters: IFilterOptions & { q?: string }) => void;
  updatePage: (newPage: number) => void;
  refetch: () => Promise<void>;
}

export const useProducts = (options: UseProductsOptions = {}): UseProductsReturn => {
  const { initialFilters = {}, initialPage = 1, initialLimit = 12 } = options;
  
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(initialPage);
  const [limit, setLimit] = useState<number>(initialLimit);
  const [filters, setFilters] = useState<IFilterOptions & { q?: string }>(initialFilters);

  const fetchProducts = async (filterOptions?: IFilterOptions & { q?: string }, pageNum: number = page, limitNum: number = limit) => {
    try {
      setLoading(true);
      setError(null);
      
      const appliedFilters = filterOptions || filters;
      // Разделяем фильтры и параметр поиска
      const { q, ...otherFilters } = appliedFilters;
      
      const response = await productService.getAllProducts({
        ...otherFilters,
        page: pageNum,
        limit: limitNum
      });
      
      // Если есть поисковый запрос, выполняем поиск
      if (q) {
        // В реальном приложении здесь будет вызов поискового метода
        // const searchResponse = await productService.searchProducts(q, {
        //   ...otherFilters,
        //   page: pageNum,
        //   limit: limitNum
        // });
        // setProducts(searchResponse.products);
        // setTotal(searchResponse.total);
      } else {
        setProducts(response.products);
        setTotal(response.total);
      }
      
      setProducts(response.products);
      setTotal(response.total);
      setPage(pageNum);
      setLimit(limitNum);
      
      if (filterOptions) {
        setFilters(appliedFilters);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters: IFilterOptions & { q?: string }) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setPage(1); // Сброс на первую страницу при изменении фильтров
  };

  const updatePage = (newPage: number) => {
    setPage(newPage);
  };

  const refetch = async () => {
    await fetchProducts(undefined, page, limit);
  };

  useEffect(() => {
    fetchProducts();
  }, [filters, page, limit]);

  return {
    products,
    loading,
    error,
    total,
    page,
    limit,
    filters,
    fetchProducts,
    updateFilters,
    updatePage,
    refetch
  };
};