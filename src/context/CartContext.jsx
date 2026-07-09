import { createContext, useCallback, useContext, useMemo, useReducer } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'OPEN_CART':
      return { ...state, isOpen: true };
    case 'CLOSE_CART':
      return { ...state, isOpen: false };
    case 'ADD_ITEM': {
      const existing = state.items.find((item) => item.cartId === action.payload.cartId);
      if (existing) {
        return {
          ...state,
          isOpen: true,
          items: state.items.map((item) =>
            item.cartId === action.payload.cartId
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }
      return {
        ...state,
        isOpen: true,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }
    case 'UPDATE_QUANTITY': {
      const { cartId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.cartId !== cartId),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.cartId === cartId ? { ...item, quantity } : item,
        ),
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.cartId !== action.payload.cartId),
      };
    case 'SET_CHECKOUT_LOADING':
      return { ...state, isCheckoutLoading: action.payload };
    case 'SET_CHECKOUT_SUCCESS':
      return { ...state, checkoutSuccess: action.payload };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
}

const initialState = {
  items: [],
  isOpen: false,
  isCheckoutLoading: false,
  checkoutSuccess: false,
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const openCart = useCallback(() => dispatch({ type: 'OPEN_CART' }), []);
  const closeCart = useCallback(() => dispatch({ type: 'CLOSE_CART' }), []);

  const addItem = useCallback((item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  }, []);

  const updateQuantity = useCallback((cartId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { cartId, quantity } });
  }, []);

  const removeItem = useCallback((cartId) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { cartId } });
  }, []);

  const setCheckoutLoading = useCallback((loading) => {
    dispatch({ type: 'SET_CHECKOUT_LOADING', payload: loading });
  }, []);

  const setCheckoutSuccess = useCallback((success) => {
    dispatch({ type: 'SET_CHECKOUT_SUCCESS', payload: success });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const itemCount = useMemo(
    () => state.items.reduce((sum, item) => sum + item.quantity, 0),
    [state.items],
  );

  const subtotal = useMemo(
    () => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.items],
  );

  const value = useMemo(
    () => ({
      ...state,
      itemCount,
      subtotal,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      setCheckoutLoading,
      setCheckoutSuccess,
      clearCart,
    }),
    [
      state,
      itemCount,
      subtotal,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      setCheckoutLoading,
      setCheckoutSuccess,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
