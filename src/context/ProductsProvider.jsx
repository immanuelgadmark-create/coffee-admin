import useProducts from '../hooks/useProducts';
import { ProductsContext } from './productsContext';

export default function ProductsProvider({ children }) {
  const value = useProducts();
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}