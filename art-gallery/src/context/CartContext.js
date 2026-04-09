import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (art) => {
    // Avoid duplicates
    if (!cartItems.find(item => item.title === art.title)) {
      setCartItems([...cartItems, art]);
    }
  };

  const removeFromCart = (title) => {
    setCartItems(cartItems.filter(item => item.title !== title));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
