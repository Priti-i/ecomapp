import { createSlice } from '@reduxjs/toolkit';

// Helper function to get cart from localStorage
const getCartFromLocalStorage = () => {
  try {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : []; // Default to an empty array if no data
  } catch (error) {
    console.error("Error parsing cart data from localStorage:", error);
    localStorage.removeItem("cart"); // Clear the corrupted data
    return []; // Return an empty array as a fallback
  }
};


const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: getCartFromLocalStorage(),
  },
  reducers: {
    //state:The current data of the Redux store
         //action An object that tells Redux what changes to make.
    addToCart: (state, action) => {
      const newItem = action.payload;
      // Check if item already exists in the cart based on product_id, package, and var_id
      const existingItem = state.items.find(
        (item) =>
          item.product_id === newItem.product_id &&
          item.package === newItem.package &&
          item.var_id === newItem.var_id
      );
      if (existingItem) {
        // Update quantity if item already exists in the cart
        existingItem.quantity += 1;
       // const Totalprice =existingItem.quantity.newItem.sell_price;

      } else {
        // Add new item to cart
        state.items.push({ ...newItem });
      }
      // Save updated cart to localStorage
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    // Action to remove an item from the cart
    removeCart: (state, action) => {
      const { productId, varId } = action.payload;
      state.items = state.items.filter(
        (item) => item.product_id !== productId || item.var_id !== varId
      );
      // Update localStorage after removal
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    // Action to clear the entire cart
    clearCart: (state) => {
      state.items = [];
      localStorage.removeItem('cart');
    },
    // Action to update the quantity of an item in the cart
    updateQuantity: (state, action) => {
      const { productId, varId, quantity } = action.payload;
      const item = state.items.find(
        (item) => item.product_id === productId && item.var_id === varId
      );
      if (item) {
        // Ensure quantity is updated and is not negative
        item.quantity = Math.max(quantity, 1); // To avoid setting quantity to 0 or negative
      }
      // Save updated cart to localStorage
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
  },
});

export const { addToCart,  clearCart, updateQuantity, removeCart } = cartSlice.actions;

export default cartSlice.reducer;
