import { createContext, useContext, useMemo, useReducer, useState } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const key = action.product.id;
      const existing = state.items[key] || { product: action.product, quantity: 0 };
      const quantity = Math.max(1, (existing.quantity || 0) + (action.quantity || 1));
      return { ...state, items: { ...state.items, [key]: { product: action.product, quantity } } };
    }
    case 'update': {
      const { id, quantity } = action;
      const items = { ...state.items };
      if (quantity <= 0) delete items[id]; else items[id] = { ...items[id], quantity };
      return { ...state, items };
    }
    case 'clear': return { items: {} };
    default: return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: {} });
  const [open, setOpen] = useState(false);
  const totalUSD = useMemo(() => {
    return Object.values(state.items).reduce((sum, { product, quantity }) => sum + (product.priceUSD * quantity), 0);
  }, [state]);
  const totalILS = useMemo(() => {
    return Object.values(state.items).reduce((sum, { product, quantity }) => sum + (product.priceILS * quantity), 0);
  }, [state]);
  const value = useMemo(() => ({ state, dispatch, open, setOpen, totalUSD, totalILS }), [state, open, totalUSD, totalILS]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() { return useContext(CartContext); }


