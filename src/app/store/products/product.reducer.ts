
import { createReducer, on } from '@ngrx/store';
import {
  createEntityAdapter,
  EntityState
} from '@ngrx/entity';

import { Product } from '../../core/services/product';
import { ProductActions } from './product.actions';

export interface ProductsState extends EntityState<Product> {
  loading: boolean;
  error: string | null;
  total: number;
}

export const productAdapter = createEntityAdapter<Product>({
  selectId: product => product._id
});

export const initialState: ProductsState =
  productAdapter.getInitialState({
    loading: false,
    error: null,
    total: 0
  });

export const productReducer = createReducer(
  initialState,


  
  // Load Products
  on(ProductActions.loadProducts, state => ({
    ...state,
    loading: true,
    error: null
  })),

  on(ProductActions.loadProductsSuccess, (state, { products, total }) =>
    productAdapter.setAll(products, {
      ...state,
      loading: false,
      total
    })
  ),

  on(ProductActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Create Product
  on(ProductActions.createProduct, state => ({
  ...state,
  loading: true,
  error: null
})),

on(ProductActions.createProductSuccess, (state, { product }) =>
  productAdapter.addOne(product, {
    ...state,
    loading: false,
    error: null
  })
),

on(ProductActions.createProductFailure, (state, { error }) => ({
  ...state,
  loading: false,
  error
})),
 

on(ProductActions.updateProduct, state => ({
  ...state,
  loading: true,
  error: null
})),

on(ProductActions.updateProductSuccess, (state, { product }) =>
  productAdapter.upsertOne(product, {
    ...state,
    loading: false,
    error: null
  })
),

on(ProductActions.updateProductFailure, (state, { error }) => ({
  ...state,
  loading: false,
  error
})),

  // Delete Product Success
on(ProductActions.deleteProduct, state => ({
  ...state,
  loading: true,
  error: null
})),
// Delete Product Failure
on(ProductActions.deleteProductSuccess, (state, { id }) =>
  productAdapter.removeOne(id, {
    ...state,
    loading: false,
    error: null
  })
),
on(ProductActions.deleteProductFailure, (state, { error }) => ({
  ...state,
  loading: false,
  error
})),
);

