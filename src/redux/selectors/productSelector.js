import { createSelector } from "@reduxjs/toolkit";
import { selectAllProducts } from "../reducers/productSlice";

export const filteredProductsSelector = createSelector(
    [selectAllProducts, (state) => state.products.filter],
    (products, filter) => {
        const search = filter.search?.toLowerCase().trim() || "";
        const category = filter.category || "";
        const maxPrice = filter.maxPrice ? Number(filter.maxPrice) : null;

        return products.filter((p) => {
            // ✅ SEARCH (safe + case-insensitive)
            const matchSearch = search
                ? p.title?.toLowerCase().includes(search)
                : true;

            // ✅ CATEGORY
            const matchCategory = category
                ? p.category === category
                : true;

            // ✅ PRICE
            const matchPrice = maxPrice !== null
                ? p.price <= maxPrice
                : true;

            return matchSearch && matchCategory && matchPrice;
        });
    }
);