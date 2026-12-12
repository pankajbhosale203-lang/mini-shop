import { createSlice } from '@reduxjs/toolkit'
import products from '../../data/products';
const productsSlice = createSlice({
    name: 'products',
    initialState: {
        items: products,
    },
    reducers: {},
});

export const selectAllProducts = (state) => state.products.items;
export const selectProductsById = (state, id) => state.products.items.find((product) => product.id === id);
export default productsSlice.reducer;