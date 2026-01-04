import { useState, useEffect, useCallback } from 'react';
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
  fetchProducts: (
    filters?: IFilterOptions & { q?: string },
    page?: number,
    limit?: number
  ) => Promise<void>;
  fetchProductsByIds: (ids: string[]) => Promise<IProduct[]>;
  updateFilters: (newFilters: IFilterOptions & { q?: string }) => void;
  updatePage: (newPage: number) => void;
  refetch: () => Promise<void>;
}

export const useProducts = (
  options: UseProductsOptions = {}
): UseProductsReturn => {
  const { initialFilters = {}, initialPage = 1, initialLimit = 12 } = options;

  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(initialPage);
  const [limit, setLimit] = useState<number>(initialLimit);
  const [filters, setFilters] = useState<IFilterOptions & { q?: string }>(
    initialFilters
  );

  const fetchProducts = useCallback(
    async (
      filterOptions?: IFilterOptions & { q?: string },
      pageParam: number = page,
      limitParam: number = limit
    ) => {
      try {
        setLoading(true);
        setError(null);

        const appliedFilters = filterOptions || filters;
        console.log(appliedFilters);
        // Разделяем фильтры и параметр поиска
        const { q, ...otherFilters } = appliedFilters;

        let response;
        if (q) {
          // Выполняем поиск
          response = await productService.searchProducts(q, {
            ...otherFilters,
            page: pageParam,
            limit: limitParam,
          });
        } else {
          // Получаем обычные продукты
          response = await productService.getAllProducts({
            ...otherFilters,
            page: pageParam,
            limit: limitParam,
          });
        }

        setProducts(response.products);
        setTotal(response.total);
        setPage(pageParam);
        setLimit(limitParam);

        setFilters(appliedFilters);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to fetch products'
        );
        setProducts([]);
      } finally {
        setLoading(false);
      }
    },
    [page, limit, filters]
  ); // зависимости только те, которые не изменяются внутри функции

  const updateFilters = useCallback(
    (newFilters: IFilterOptions & { q?: string }) => {
      setFilters(prev => ({ ...prev, ...newFilters }));
      setPage(1); // Сброс на первую страницу при изменении фильтров
    },
    []
  );

  const updatePage = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const refetch = useCallback(async () => {
    await fetchProducts(undefined, page, limit);
  }, [fetchProducts, page, limit]);

  const fetchProductsByIds = useCallback(
    async (ids: string[]): Promise<IProduct[]> => {
      try {
        setLoading(true);
        setError(null);

        // Получаем все продукты и фильтруем по ID
        // Используем уникальный вызов без фильтров, чтобы избежать проблем с кэшированием
        const allProductsResponse = await productService.getAllProducts({
          page: 1,
          limit: 1000,
        });

        const filteredProducts = allProductsResponse.products.filter(product =>
          ids.includes(product.id)
        );

        return filteredProducts;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to fetch products by IDs'
        );
        return [];
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts, filters, page, limit]);

  return {
    products,
    loading,
    error,
    total,
    page,
    limit,
    filters,
    fetchProducts,
    fetchProductsByIds,
    updateFilters,
    updatePage,
    refetch,
  };
};
