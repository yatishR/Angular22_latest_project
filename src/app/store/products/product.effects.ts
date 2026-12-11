import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { catchError, map, of, switchMap } from 'rxjs';

import { ProductService } from '../../core/services/product';
import { ProductActions } from './product.actions';

@Injectable()
export class ProductEffects {

  private actions$ = inject(Actions);
  private productService = inject(ProductService);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),

      switchMap(({ page, limit }) =>
        this.productService.getProductsFromApi(page, limit).pipe(

          map(response =>
            ProductActions.loadProductsSuccess({
              products: response.data,
              total: response.pagination.total
            })
          ),

          catchError(error =>
            of(
              ProductActions.loadProductsFailure({
                error: error.error?.message || 'Unable to load products'
              })
            )
          )
        )
      )
    )
  );
 createProduct$ = createEffect(() =>
  this.actions$.pipe(
    ofType(ProductActions.createProduct),

    switchMap(({ formData }) =>
      this.productService.createProduct(formData).pipe(
        map(response =>
          ProductActions.createProductSuccess({
            product: response.data
          })
        ),

        catchError(error =>
          of(
            ProductActions.createProductFailure({
              error: error.error?.message || 'Unable to create product'
            })
          )
        )
      )
    )
  )
);
updateProduct$ = createEffect(() =>
  this.actions$.pipe(
    ofType(ProductActions.updateProduct),

    switchMap(({ id, formData }) => {
      console.log('Update action received. Product ID:', id);
      console.log('FormData:', Array.from(formData.entries()));

      return this.productService.updateProduct(id, formData).pipe(
        map(response => {
          console.log('Update API response:', response);

          return ProductActions.updateProductSuccess({
            product: response.data
          });
        }),

        catchError(error => {
          console.error('Update API error:', error);

          return of(
            ProductActions.updateProductFailure({
              error: error.error?.message || 'Unable to update product'
            })
          );
        })
      );
    })
  )
);

deleteProduct$ = createEffect(() =>
  this.actions$.pipe(
    ofType(ProductActions.deleteProduct),

    switchMap(({ id }) =>
      this.productService.deleteProduct(id).pipe(
        map(() =>
          ProductActions.deleteProductSuccess({ id })
        ),

        catchError(error =>
          of(
            ProductActions.deleteProductFailure({
              error: error.error?.message || 'Unable to delete product'
            })
          )
        )
      )
    )
  )
);
}