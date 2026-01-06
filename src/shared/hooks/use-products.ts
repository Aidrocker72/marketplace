import { useState, useEffect, useCallback } from 'react';
import { productService } from '@shared/lib/services';
import { IProduct, IFilterOptions } from '@types';
import { MockApi } from '../api/mock-api';
import { IUseProductsReturn } from '../lib/types';

interface UseProductsOptions {
  initialFilters?: IFilterOptions & { q?: string };
  initialPage?: number;
  initialLimit?: number;
}

export const useProducts = (
  options: UseProductsOptions = {}
): IUseProductsReturn => {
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

  const mockApi = new MockApi();
  const useMock = import.meta.env.VITE_USE_MOCK_DATA === 'true';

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
        const { q, ...otherFilters } = appliedFilters;

        let response;
        if (q && !useMock) {
          response = await productService.searchProducts(q, {
            ...otherFilters,
            page: pageParam,
            limit: limitParam,
          });
        }

        if (q || useMock) {
          const data = await mockApi.getAllProducts(
            limitParam,
            pageParam,
            otherFilters
          );

          response = {
            products: data.products,
            total: data.total,
          };
        } else {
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
  );

  const updateFilters = useCallback(
    (newFilters: IFilterOptions & { q?: string }) => {
      setFilters(prev => ({ ...prev, ...newFilters }));
      setPage(1);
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

        if (useMock) {
          const allProductsResponseMock = await mockApi.getAllProducts(
            1000,
            1,
            filters
          );

          return allProductsResponseMock.products.filter(product =>
            ids.includes(product.id)
          );
        }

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
