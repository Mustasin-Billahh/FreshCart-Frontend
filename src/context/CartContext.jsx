import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Add Item
const addToCart = (product, quantity = 1) => {
  setCart((prevCart) => {
    const existingItem = prevCart.find(
      (item) => item._id === product._id
    );

    if (existingItem) {
      return prevCart.map((item) =>
        item._id === product._id
          ? {
              ...item,
              quantity: item.quantity + quantity,
            }
          : item
      );
    }

    return [...prevCart, { ...product, quantity }];
  });
};

  // Remove Item
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item._id !== id)
    );
  };

  // Update Quantity
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === id
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Clear Cart
  const clearCart = () => {
    setCart([]);
  };

  // Cart Total
  const totalPrice = cart.reduce(
  (total, item) =>
    total + (item.discountPrice || item.price) * item.quantity,
  0
);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartInfo = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalPrice,
    totalItems,
  };

  return (
    <CartContext.Provider value={cartInfo}>
      {children}
    </CartContext.Provider>
  );
};