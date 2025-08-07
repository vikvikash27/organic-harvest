import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import ProductCard from '../components/ProductCard';

const HomePage: React.FC = () => {
  const { products, isLoading, error } = useAppContext();

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-on-surface">Freshness Delivered Daily</h1>
        <p className="mt-2 text-lg text-muted">The best organic products, straight from the farm to your door.</p>
      </div>

      {isLoading && (
         <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
         </div>
      )}

      {error && <p className="text-center text-red-500 bg-red-100 p-4 rounded-md">{error}</p>}

      {!isLoading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;