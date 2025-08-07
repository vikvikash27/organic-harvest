
import React from 'react';
import { Product } from '../types';
import { useAppContext } from '../hooks/useAppContext';
import Icon from './common/Icon';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cart, addToCart, updateQuantity } = useAppContext();
  const cartItem = cart.find(item => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleIncrease = () => {
    if (cartItem) {
      updateQuantity(product.id, cartItem.quantity + 1);
    }
  };

  const handleDecrease = () => {
    if (cartItem) {
      updateQuantity(product.id, cartItem.quantity - 1);
    }
  };

  return (
    <div className="bg-surface rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl flex flex-col">
      <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-on-surface">{product.name}</h3>
        <p className="text-sm text-muted mt-1">{product.unit}</p>
        <p className="text-xs text-muted mt-2 flex-grow">{product.description}</p>
        <div className="flex justify-between items-center mt-4">
          <p className="text-xl font-bold text-primary-dark">${product.price.toFixed(2)}</p>
          {cartItem ? (
            <div className="flex items-center gap-2">
              <button onClick={handleDecrease} className="bg-primary-light text-primary-dark rounded-full p-1.5 hover:bg-green-200 transition-colors">
                <Icon name={cartItem.quantity === 1 ? 'trash' : 'minus'} className="w-4 h-4" />
              </button>
              <span className="font-bold text-on-surface w-8 text-center">{cartItem.quantity}</span>
              <button onClick={handleIncrease} className="bg-primary-light text-primary-dark rounded-full p-1.5 hover:bg-green-200 transition-colors" disabled={cartItem.quantity >= product.stock}>
                <Icon name="plus" className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button onClick={handleAddToCart} className="bg-primary text-on-primary px-4 py-2 rounded-md font-semibold text-sm hover:bg-primary-dark transition-colors flex items-center gap-2" disabled={product.stock === 0}>
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;