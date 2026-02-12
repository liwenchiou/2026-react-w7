import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { product } from '../../api/product';
import { admin } from '../../api/admin';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ page = 1, category = '' }, { rejectWithValue }) => {
    try {
      const response = await product.getProducts(page, category);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchAdminProducts = createAsyncThunk(
  'products/fetchAdminProducts',
  async ({ page = 1 }, { rejectWithValue }) => {
    try {
      const response = await admin.getProducts(page);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchAllProducts = createAsyncThunk(
  'products/fetchAllProducts',
  async (_, { rejectWithValue }) => {
    try {
      // Calls getProducts without page, which will default to page 1 based on product.js implementation.
      const response = await product.getProducts();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchUniqueCategories = createAsyncThunk(
  'products/fetchUniqueCategories',
  async (_, { rejectWithValue }) => {
    try {
      let allProducts = [];
      let currentPage = 1;
      let totalPages = 1;

      do {
        const response = await product.getProducts(currentPage);
        allProducts = allProducts.concat(response.data.products);
        totalPages = response.data.pagination.total_pages;
        currentPage += 1;
      } while (currentPage <= totalPages);

      const uniqueCategories = ['全部', ...new Set(allProducts.map((p) => p.category))];
      return uniqueCategories;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData, { dispatch, rejectWithValue }) => {
    try {
      await admin.createProduct(productData);
      dispatch(fetchAdminProducts({})); // Re-fetch admin products after creation
      return { success: true };
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ productId, productData }, { dispatch, rejectWithValue }) => {
    try {
      await admin.updateProduct(productId, productData);
      dispatch(fetchAdminProducts({})); // Re-fetch admin products after update
      return { success: true };
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);


export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (productId, { dispatch, rejectWithValue }) => {
    try {
      await admin.deleteProduct(productId);
      dispatch(fetchAdminProducts({})); // Re-fetch admin products after deletion
      return { success: true };
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const productSlice = createSlice({
  name: 'product',
  initialState: {
    products: [],
    productsAll: [], // Re-added for HomePage featured products
    uniqueCategories: [],
    loading: 'idle',
    error: null,
    currentPage: 1,
    totalPages: 1,
    has_pre: false,
    has_next: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = 'pending';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.products = action.payload.products;
        state.currentPage = action.payload.pagination.current_page;
        state.totalPages = action.payload.pagination.total_pages;
        state.has_pre = action.payload.pagination.has_pre;
        state.has_next = action.payload.pagination.has_next;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchAdminProducts.pending, (state) => {
        state.loading = 'pending';
      })
      .addCase(fetchAdminProducts.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.products = action.payload.products;
        state.currentPage = action.payload.pagination.current_page;
        state.totalPages = action.payload.pagination.total_pages;
        state.has_pre = action.payload.pagination.has_pre;
        state.has_next = action.payload.pagination.has_next;
      })
      .addCase(fetchAdminProducts.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = 'pending';
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        if (action.payload && Array.isArray(action.payload.products)) {
          state.productsAll = action.payload.products;
        } else if (Array.isArray(action.payload)) { // Fallback if API returns array directly
          state.productsAll = action.payload;
        } else {
          state.productsAll = [];
        }
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchUniqueCategories.pending, (state) => {
        state.loading = 'pending';
      })
      .addCase(fetchUniqueCategories.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.uniqueCategories = action.payload;
      })
      .addCase(fetchUniqueCategories.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      // CUD operations for admin, refetching admin products
      .addCase(createProduct.pending, (state) => { state.loading = 'pending'; })
      .addCase(createProduct.fulfilled, (state) => { state.loading = 'succeeded'; })
      .addCase(createProduct.rejected, (state, action) => { state.loading = 'failed'; state.error = action.payload; })
      .addCase(updateProduct.pending, (state) => { state.loading = 'pending'; })
      .addCase(updateProduct.fulfilled, (state) => { state.loading = 'succeeded'; })
      .addCase(updateProduct.rejected, (state, action) => { state.loading = 'failed'; state.error = action.payload; })
      .addCase(deleteProduct.pending, (state) => { state.loading = 'pending'; })
      .addCase(deleteProduct.fulfilled, (state) => { state.loading = 'succeeded'; })
      .addCase(deleteProduct.rejected, (state, action) => { state.loading = 'failed'; state.error = action.payload; });
  },
});

export default productSlice.reducer;