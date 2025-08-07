import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";
import Icon from "../components/common/Icon";
import { generateRecipeSuggestion } from "../services/geminiService";
import ReactMarkdown from "react-markdown";

const CartItemRow: React.FC<{ item: import("../types").CartItem }> = ({
  item,
}) => {
  const { updateQuantity } = useAppContext();
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-200">
      <div className="flex items-center gap-4">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-16 h-16 rounded-md object-cover"
        />
        <div>
          <p className="font-semibold text-on-surface">{item.name}</p>
          <p className="text-sm text-muted">${item.price.toFixed(2)}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="p-1 rounded-full hover:bg-gray-100 transition"
          >
            <Icon
              name={item.quantity === 1 ? "trash" : "minus"}
              className="w-5 h-5 text-muted"
            />
          </button>
          <span className="font-bold w-8 text-center">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="p-1 rounded-full hover:bg-gray-100 transition"
          >
            <Icon name="plus" className="w-5 h-5 text-muted" />
          </button>
        </div>
        <p className="font-semibold w-20 text-right">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
    </div>
  );
};

const RecipeModal: React.FC<{
  onClose: () => void;
  content: string;
  isLoading: boolean;
}> = ({ onClose, content, isLoading }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-primary-dark flex items-center gap-2">
            <Icon name="sparkles" className="w-7 h-7" />
            AI Recipe Suggestion
          </h3>
          <button
            onClick={onClose}
            className="text-muted hover:text-on-surface"
          >
            <Icon name="x" className="w-6 h-6" />
          </button>
        </div>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="mt-4 text-muted">
              Gemini is thinking up a tasty recipe...
            </p>
          </div>
        ) : (
          <div className="prose prose-sm sm:prose-base max-w-none">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};

const CartPage: React.FC = () => {
  const { cart, user } = useAppContext();
  const history = useHistory();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recipe, setRecipe] = useState("");
  const [isLoadingRecipe, setIsLoadingRecipe] = useState(false);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (user) {
      history.push("/checkout");
    } else {
      history.push("/login");
    }
  };

  const handleGetRecipe = async () => {
    setIsModalOpen(true);
    setIsLoadingRecipe(true);
    const suggestion = await generateRecipeSuggestion(cart);
    setRecipe(suggestion);
    setIsLoadingRecipe(false);
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <Icon name="cart" className="w-24 h-24 text-gray-300 mx-auto" />
        <h2 className="mt-6 text-2xl font-semibold text-on-surface">
          Your cart is empty
        </h2>
        <p className="mt-2 text-muted">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block bg-primary text-on-primary px-6 py-3 rounded-md font-semibold hover:bg-primary-dark transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-surface rounded-lg shadow-md p-6">
          {cart.map((item) => (
            <CartItemRow key={item.id} item={item} />
          ))}
        </div>
        <div className="md:col-span-1">
          <div className="bg-surface rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <span className="text-muted">Subtotal</span>
              <span className="font-medium">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-muted">Delivery</span>
              <span className="font-medium text-primary">FREE</span>
            </div>
            <div className="border-t pt-4 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full mt-6 bg-primary text-on-primary py-3 rounded-md font-semibold hover:bg-primary-dark transition-colors"
            >
              Proceed to Checkout
            </button>
            <button
              onClick={handleGetRecipe}
              className="w-full mt-3 bg-secondary text-on-secondary py-3 rounded-md font-semibold hover:bg-secondary-dark transition-colors flex items-center justify-center gap-2"
            >
              <Icon name="sparkles" className="w-5 h-5" />
              Get Recipe Ideas
            </button>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <RecipeModal
          onClose={() => setIsModalOpen(false)}
          content={recipe}
          isLoading={isLoadingRecipe}
        />
      )}
    </>
  );
};

export default CartPage;
