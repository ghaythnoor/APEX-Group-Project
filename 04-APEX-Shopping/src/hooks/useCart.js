import { useState } from "react";

function useCart() {
  const [items, setItems] = useState([]);

  function addToCart(product) {
    setItems((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, 10) }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  }

  function removeItem(id) {
    setItems((previous) => previous.filter((item) => item.id !== id));
  }

  function changeQuantity(id, quantity) {
    if (quantity < 1 || quantity > 10) return;

    setItems((previous) =>
      previous.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  }

  function clearCart() {
    setItems([]);
  }

  let count = 0;
  let subtotal = 0;

  for (const item of items) {
    count += item.quantity;
    subtotal += item.price * item.quantity;
  }

  subtotal = Number(subtotal.toFixed(2));
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 9.99;
  const total = Number((subtotal + shipping).toFixed(2));

  return {
    items,
    count,
    subtotal,
    shipping,
    total,
    addToCart,
    removeItem,
    changeQuantity,
    clearCart
  };
}

export default useCart;
