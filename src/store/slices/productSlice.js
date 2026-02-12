import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { product } from '../../api/product';
// import { admin } from '../../api/admin'; // No longer needed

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
      const response = await product.getAdminProducts(page); // Changed to product.getAdminProducts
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
      const response = await product.addProduct(productData); // Changed to product.addProduct
      dispatch(fetchAdminProducts({})); // Re-fetch admin products after creation
      return response.data; // Return API response
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ productId, productData }, { dispatch, rejectWithValue }) => {
    try {
      const response = await product.updateProduct(productId, productData); // Changed to product.updateProduct
      dispatch(fetchAdminProducts({})); // Re-fetch admin products after update
      return response.data; // Return API response
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);


export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (productId, { dispatch, rejectWithValue }) => {
    try {
      const response = await product.deleteProduct(productId); // Changed to product.deleteProduct
      dispatch(fetchAdminProducts({})); // Re-fetch admin products after deletion
      return response.data; // Return API response
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const uploadProductImage = createAsyncThunk(
  'products/uploadProductImage',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await product.uploadImage(formData);
      return response.data;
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
        state.error = null; // Clear error on new fetch
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.products = action.payload.products;
        state.currentPage = action.payload.pagination.current_page;
        state.totalPages = action.payload.pagination.total_pages;
        state.has_pre = action.payload.pagination.has_pre;
        state.has_next = action.payload.pagination.has_next;
        state.error = null; // Clear error on successful fetch
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchAdminProducts.pending, (state) => {
        state.loading = 'pending';
        state.error = null; // Clear error on new admin fetch
      })
      .addCase(fetchAdminProducts.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.products = action.payload.products;
        state.currentPage = action.payload.pagination.current_page;
        state.totalPages = action.payload.pagination.total_pages;
        state.has_pre = action.payload.pagination.has_pre;
        state.has_next = action.payload.pagination.has_next;
        state.error = null; // Clear error on successful admin fetch
      })
      .addCase(fetchAdminProducts.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = 'pending';
        state.error = null; // Clear error on new fetch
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
        state.error = null; // Clear error on successful fetch
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchUniqueCategories.pending, (state) => {
        state.loading = 'pending';
        state.error = null; // Clear error on new fetch
      })
      .addCase(fetchUniqueCategories.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.uniqueCategories = action.payload;
        state.error = null; // Clear error on successful fetch
      })
      .addCase(fetchUniqueCategories.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload;
      })
      // CUD operations for admin, refetching admin products
      .addCase(createProduct.pending, (state) => { state.loading = 'pending'; state.error = null; }) // Add state.error = null;
      .addCase(createProduct.fulfilled, (state) => { state.loading = 'succeeded'; state.error = null; }) // Add state.error = null;
      .addCase(createProduct.rejected, (state, action) => { state.loading = 'failed'; state.error = action.payload; })
      .addCase(updateProduct.pending, (state) => { state.loading = 'pending'; state.error = null; }) // Add state.error = null;
      .addCase(updateProduct.fulfilled, (state) => { state.loading = 'succeeded'; state.error = null; }) // Add state.error = null;
      .addCase(updateProduct.rejected, (state, action) => { state.loading = 'failed'; state.error = action.payload; })
      .addCase(deleteProduct.pending, (state) => { state.loading = 'pending'; state.error = null; }) // Add state.error = null;
      .addCase(deleteProduct.fulfilled, (state) => { state.loading = 'succeeded'; state.error = null; }) // Add state.error = null;
      .addCase(deleteProduct.rejected, (state, action) => { state.loading = 'failed'; state.error = action.payload; })
      .addCase(uploadProductImage.pending, (state) => { state.loading = 'pending'; /* Do not clear global error here */ })
      .addCase(uploadProductImage.fulfilled, (state) => { state.loading = 'succeeded'; /* Do not clear global error here */ })
      .addCase(uploadProductImage.rejected, (state, action) => {
        state.loading = 'failed';
        // Remove this line: state.error = action.payload;
        // The modal handles this error locally with Swal
      });
  },
});

export default productSlice.reducer;