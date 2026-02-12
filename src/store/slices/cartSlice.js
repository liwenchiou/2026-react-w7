import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cart } from '../../api/cart';
import { order } from '../../api/order';

export const getCart = createAsyncThunk(
  'cart/getCart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await cart.getCart();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ productId, qty = 1 }, { dispatch, rejectWithValue }) => {
    try {
      const response = await cart.addToCart({ product_id: productId, qty });
      dispatch(getCart());
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async ({ cartItemId, productId, qty }, { dispatch, rejectWithValue }) => {
    try {
      const response = await cart.updateCart(cartItemId, { product_id: productId, qty });
      dispatch(getCart());
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const deleteCartItem = createAsyncThunk(
  'cart/deleteCartItem',
  async (cartItemId, { dispatch, rejectWithValue }) => {
    try {
      const response = await cart.deleteCartItem(cartItemId);
      dispatch(getCart());
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const createOrder = createAsyncThunk(
  'cart/createOrder',
  async (orderData, { dispatch, rejectWithValue }) => {
    try {
      const response = await order.createOrder(orderData);
      dispatch(getCart());
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    cartItems: [],
    final_total: 0,
    loading: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCart.pending, (state) => {
        state.loading = 'pending';
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.cartItems = action.payload.carts;
        state.final_total = action.payload.final_total;
      })
      .addCase(getCart.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      .addCase(addToCart.pending, (state) => {
        state.loading = 'pending';
      })
      .addCase(addToCart.fulfilled, (state) => {
        state.loading = 'succeeded';
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      .addCase(updateCartItem.pending, (state) => {
        state.loading = 'pending';
      })
      .addCase(updateCartItem.fulfilled, (state) => {
        state.loading = 'succeeded';
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      .addCase(deleteCartItem.pending, (state) => {
        state.loading = 'pending';
      })
      .addCase(deleteCartItem.fulfilled, (state) => {
        state.loading = 'succeeded';

      })
      .addCase(deleteCartItem.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      .addCase(createOrder.pending, (state) => {
        state.loading = 'pending';
      })
      .addCase(createOrder.fulfilled, (state) => {
        state.loading = 'succeeded';
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      });
  },
});

export default cartSlice.reducer;
