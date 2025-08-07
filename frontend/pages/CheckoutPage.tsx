import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";
import { SubscriptionFrequency } from "../types";

const CheckoutPage: React.FC = () => {
  const { user, cart, placeOrder } = useAppContext();
  const navigate = useNavigate();
  const [address, setAddress] = useState(user?.address || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [subscription, setSubscription] = useState<
    SubscriptionFrequency | undefined
  >(undefined);
  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address || !phone) {
      alert("Please fill in delivery details.");
      return;
    }

    setIsPlacingOrder(true);
    // The placeOrder function now calls the backend API
    const newOrder = await placeOrder(address, subscription);
    setIsPlacingOrder(false);

    if (newOrder) {
      alert(`Order #${newOrder.id.split("_")[1]} placed successfully!`);
      navigate("/profile");
    } else {
      alert("Failed to place order. Please try again.");
    }
  };

  if (cart.length === 0) {
    navigate("/");
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-5 gap-8"
      >
        {/* Left Side: Details */}
        <div className="md:col-span-3 space-y-6">
          {/* Delivery Details */}
          <div className="bg-surface rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">1. Delivery Details</h2>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-muted mb-1"
                >
                  Delivery Address
                </label>
                <input
                  type="text"
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-muted mb-1"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
          </div>

          {/* Subscription */}
          <div className="bg-surface rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">
              2. Subscription (Optional)
            </h2>
            <p className="text-sm text-muted mb-4">
              Get these items delivered to you automatically.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {[
                undefined,
                SubscriptionFrequency.Daily,
                SubscriptionFrequency.Weekly,
                SubscriptionFrequency.Monthly,
              ].map((freq, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setSubscription(freq)}
                  className={`flex-1 p-3 text-center border rounded-md transition-colors ${
                    subscription === freq
                      ? "bg-primary-light border-primary-dark text-primary-dark font-semibold"
                      : "hover:border-primary"
                  }`}
                >
                  {freq || "One-time only"}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-surface rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">3. Payment Method</h2>
            <div className="space-y-3">
              {["razorpay", "stripe", "cashfree"].map((method) => (
                <div
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`flex items-center p-4 border rounded-md cursor-pointer ${
                    paymentMethod === method
                      ? "border-primary-dark ring-2 ring-primary-light"
                      : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={paymentMethod === method}
                    className="h-4 w-4 text-primary focus:ring-primary-dark"
                    readOnly
                  />
                  <span className="ml-3 font-medium capitalize">{method}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Order Summary */}
        <div className="md:col-span-2">
          <div className="bg-surface rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} x{item.quantity}
                  </span>
                  <span className="font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between mb-2">
                <span className="text-muted">Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            <button
              type="submit"
              className="w-full mt-6 bg-primary text-on-primary py-3 rounded-md font-semibold hover:bg-primary-dark transition-colors flex items-center justify-center"
              disabled={isPlacingOrder}
            >
              {isPlacingOrder ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Placing Order...
                </>
              ) : (
                `Pay $${cartTotal.toFixed(2)}`
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
