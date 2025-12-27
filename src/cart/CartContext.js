import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartContext = createContext();

const initialState = {
  items: [], // [{id, name, price, qty, image}]
};

function reducer(state, action) {
  switch (action.type) {
    case "INIT":
      return action.payload || initialState;
    case "ADD": {
      const { id, name, price, image } = action.item;
      const idx = state.items.findIndex(i => i.id === id);
      let items;
      if (idx !== -1) {
        items = state.items.map((i, k) => k === idx ? { ...i, qty: i.qty + 1 } : i);
      } else {
        items = [...state.items, { id, name, price, image, qty: 1 }];
      }
      return { ...state, items };
    }
    case "REMOVE_ONE": {
      const items = state.items
        .map(i => i.id === action.id ? { ...i, qty: i.qty - 1 } : i)
        .filter(i => i.qty > 0);
      return { ...state, items };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter(i => i.id !== action.id) };
    case "CLEAR":
      return initialState;
    default:
      return state;
    }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // init from localStorage once
  useEffect(() => {
    const saved = localStorage.getItem("CART_STATE");
    if (saved) dispatch({ type: "INIT", payload: JSON.parse(saved) });
  }, []);

  // persist on change
  useEffect(() => {
    localStorage.setItem("CART_STATE", JSON.stringify(state));
  }, [state]);

  const totalQty = useMemo(() => state.items.reduce((a, i) => a + i.qty, 0), [state.items]);
  const totalPrice = useMemo(() => state.items.reduce((a, i) => a + i.qty * i.price, 0), [state.items]);

  const value = {
    items: state.items,
    totalQty,
    totalPrice,
    addItem: (item) => dispatch({ type: "ADD", item }),
    removeOne: (id) => dispatch({ type: "REMOVE_ONE", id }),
    remove: (id) => dispatch({ type: "REMOVE", id }),
    clearCart: () => dispatch({ type: "CLEAR" })
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
