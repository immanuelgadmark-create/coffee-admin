import { createContext, useContext } from 'react';

export const ProductsContext = createContext(null);

export function useProductsContext() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProductsContext must be used inside ProductsProvider');
  return ctx;
}