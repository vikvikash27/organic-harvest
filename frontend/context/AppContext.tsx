import React, { createContext, useState, useEffect } from "react";
import {
  Product,
  CartItem,
  Order,
  User,
  OrderStatus,
  Subscription,
  SubscriptionFrequency,
} from "../types";

const API_URL = "http://localhost:5001/api";

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  user: User | null;
  isAdmin: boolean;
  orders: Order[];
  subscriptions: Subscription[];
  isLoading: boolean;
  error: string | null;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  login: (
    credentials: {
      phone?: string;
      otp?: string;
      email?: string;
      password?: string;
    },
    role: "user" | "admin"
  ) => Promise<boolean>;
  logout: () => void;
  placeOrder: (
    deliveryAddress: string,
    subscriptionChoice?: SubscriptionFrequency
  ) => Promise<Order | null>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  addProduct: (productData: Omit<Product, "id">) => Promise<void>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch initial products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`${API_URL}/products`);
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(
          "Failed to load products. Please ensure the backend server is running."
        );
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const fetchUserData = async (userId: string, userIsAdmin: boolean) => {
    try {
      setIsLoading(true);
      const [ordersRes, subscriptionsRes] = await Promise.all([
        fetch(`${API_URL}/orders?userId=${userId}&isAdmin=${userIsAdmin}`),
        fetch(
          `${API_URL}/subscriptions?userId=${userId}&isAdmin=${userIsAdmin}`
        ),
      ]);
      const ordersData = await ordersRes.json();
      const subscriptionsData = await subscriptionsRes.json();
      setOrders(ordersData);
      setSubscriptions(subscriptionsData);
    } catch (err) {
      setError("Failed to load user data.");
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (
    credentials: {
      phone?: string;
      otp?: string;
      email?: string;
      password?: string;
    },
    role: "user" | "admin"
  ): Promise<boolean> => {
    const endpoint = role === "admin" ? "/auth/admin-login" : "/auth/login";
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      if (!response.ok) throw new Error("Invalid credentials");
      const data = await response.json();
      setUser(data.user);
      setIsAdmin(data.isAdmin);
      await fetchUserData(data.user.id, data.isAdmin);
      return true;
    } catch (err) {
      setError("Login failed. Please check your credentials.");
      alert("Login failed. Please check your credentials.");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    setCart([]);
    setOrders([]);
    setSubscriptions([]);
  };

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const placeOrder = async (
    deliveryAddress: string,
    subscriptionChoice?: SubscriptionFrequency
  ) => {
    if (!user || cart.length === 0) return null;
    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          items: cart,
          deliveryAddress,
          subscriptionChoice,
        }),
      });
      if (!response.ok) throw new Error("Failed to place order");
      const newOrder = await response.json();
      setOrders((prev) => [newOrder, ...prev]);
      if (newOrder.subscription) {
        setSubscriptions((prev) => [...prev, newOrder.newSubscription]);
      }
      clearCart();
      return newOrder;
    } catch (err) {
      setError("Failed to place order.");
      return null;
    }
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      const response = await fetch(`${API_URL}/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error("Failed to update order status");
      const updatedOrder = await response.json();
      setOrders((prevOrders) =>
        prevOrders.map((o) => (o.id === orderId ? updatedOrder : o))
      );
    } catch (err) {
      setError("Failed to update order status.");
    }
  };

  const addProduct = async (productData: Omit<Product, "id">) => {
    try {
      const response = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
      if (!response.ok) throw new Error("Failed to add product");
      const newProduct = await response.json();
      setProducts((prev) => [...prev, newProduct]);
    } catch (err) {
      setError("Failed to add product.");
      alert("Failed to add product.");
    }
  };

  const value = {
    products,
    cart,
    user,
    isAdmin,
    orders,
    subscriptions,
    isLoading,
    error,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    login,
    logout,
    placeOrder,
    updateOrderStatus,
    addProduct,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
