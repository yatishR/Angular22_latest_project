import {
  createFeatureSelector,
  createSelector
} from '@ngrx/store';

import {
  productAdapter,
  ProductsState
} from './product.reducer';

export const selectProductsState =
  createFeatureSelector<ProductsState>('products');

const {
  selectAll,
  selectEntities,
  selectTotal
} = productAdapter.getSelectors();

export const selectAllProducts = createSelector(
  selectProductsState,
  selectAll
);

export const selectProductEntities = createSelector(
  selectProductsState,
  selectEntities
);

export const selectProductsLoading = createSelector(
  selectProductsState,
  state => state.loading
);

export const selectProductsError = createSelector(
  selectProductsState,
  state => state.error
);

export const selectProductsTotal = createSelector(
  selectProductsState,
  state => state.total
);