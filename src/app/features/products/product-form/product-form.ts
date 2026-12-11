import { Component, inject, signal } from '@angular/core';

import {
  form,
  FormField,
  required,
  minLength,
  min,
  max
} from '@angular/forms/signals';
import { Router } from '@angular/router';
import { ProductService } from '../../../core/services/product';
import { ActivatedRoute } from '@angular/router';
import { effect } from '@angular/core';
import { Store } from '@ngrx/store';
import { ProductActions } from '../../../store/products/product.actions';
import { Actions, ofType } from '@ngrx/effects';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormField],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss'
})
export class ProductFormComponent {
  private productService = inject(ProductService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private store = inject(Store);
  private actions$ = inject(Actions);
  constructor() {

  this.actions$
  .pipe(
    ofType(ProductActions.createProductSuccess),
    takeUntilDestroyed()
  )
  .subscribe(() => {
    this.isSubmitting.set(false);
    this.hasUnsavedChanges.set(false);
    this.router.navigate(['/dashboard/products']);
  });

this.actions$
  .pipe(
    ofType(ProductActions.createProductFailure),
    takeUntilDestroyed()
  )
  .subscribe(action => {
    this.isSubmitting.set(false);
    this.submitError.set(action.error);
  });

    this.originalProduct.set(
  JSON.stringify(this.productModel())
);
  this.route.paramMap.subscribe(params => {
    const id = params.get('id');

    if (id) {
      this.productId.set(id);
      this.isEditMode.set(true);

      // this.productService.getProductById(id).subscribe({
      //   next: response => {
      //     const product = response.data;

      //     this.productModel.set({
      //       name: product.name,
      //       description: product.description,
      //       price: product.price,
      //       category: product.category,
      //       stock: product.stock
      //     });
      //   },
      //   error: error => {
      //     console.error('Unable to load product:', error);
      //   }
      // });

      this.productService.getProductById(id).subscribe({
  next: response => {
    const product = response.data;

    this.productModel.set({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock
    });

    // Save original product data
    this.originalProduct.set(
      JSON.stringify(this.productModel())
    );
    this.hasUnsavedChanges.set(false);

    console.log('Original Product:', this.originalProduct());
  },
  error: error => {
    console.error('Unable to load product:', error);
  }
});
    }
  });

  // Update Product Success
this.actions$
  .pipe(
    ofType(ProductActions.updateProductSuccess),
    takeUntilDestroyed()
  )
  .subscribe(() => {
    this.isSubmitting.set(false);
    this.hasUnsavedChanges.set(false);
    this.router.navigate(['/dashboard/products']);
  });

// Update Product Failure
this.actions$
  .pipe(
    ofType(ProductActions.updateProductFailure),
    takeUntilDestroyed()
  )
  .subscribe(action => {
    this.isSubmitting.set(false);
    this.submitError.set(action.error);
  });
}
productId = signal<string | null>(null);
isEditMode = signal(false);
originalProduct = signal<string>('');

hasUnsavedChanges = signal(false);
selectedImage = signal<File | null>(null);
isSubmitting = signal(false);
submitError = signal('');

  productModel = signal({
    name: '',
    description: '',
    price: 0,
    category: '',
    stock: 0
  });

  productForm = form(this.productModel, schema => {

    required(schema.name);
    minLength(schema.name, 3);

    required(schema.description);
    minLength(schema.description, 10);

    min(schema.price, 1);

    required(schema.category);

    min(schema.stock, 0);
  });

//  submit() {

//   if (this.productForm().invalid()) {
//     return;
//   }

//   const product = this.productModel();

//   const formData = new FormData();

//   formData.append('name', product.name);
//   formData.append('description', product.description);
//   formData.append('price', String(product.price));
//   formData.append('category', product.category);
//   formData.append('stock', String(product.stock));

//   const image = this.selectedImage();

//   if (image) {
//     formData.append('image', image);
//   }

//   this.isSubmitting.set(true);
//   this.submitError.set('');

//   this.productService.createProduct(formData).subscribe({

//     next: (response) => {

//       console.log('Product created:', response);

//       this.isSubmitting.set(false);

//       this.router.navigate(['/dashboard/products']);
//     },

//     error: (error) => {

//       console.error('Create product error:', error);

//       this.isSubmitting.set(false);

//       this.submitError.set(
//         error.error?.message || 'Unable to create product'
//       );
//     }

//   });

// }
onFormChange() {
  this.checkUnsavedChanges();
}



checkUnsavedChanges() {
  const currentProduct = JSON.stringify(this.productModel());

  const productChanged =
    currentProduct !== this.originalProduct();

  const imageChanged = this.selectedImage() !== null;

  this.hasUnsavedChanges.set(productChanged || imageChanged);
}

submit() {
  if (this.productForm().invalid()) {
    return;
  }

  const product = this.productModel();
  const formData = new FormData();

  // Prepare product data
  formData.append('name', product.name);
  formData.append('description', product.description);
  formData.append('price', String(product.price));
  formData.append('category', product.category);
  formData.append('stock', String(product.stock));

  // Attach image if selected
  const image = this.selectedImage();

  if (image) {
    formData.append('image', image);
  }

  this.isSubmitting.set(true);
  this.submitError.set('');

  if (this.isEditMode()) {
    // UPDATE PRODUCT - NgRx
    this.store.dispatch(
      ProductActions.updateProduct({
        id: this.productId()!,
        formData
      })
    );
  } else {
    // CREATE PRODUCT - NgRx
    this.store.dispatch(
      ProductActions.createProduct({ formData })
    );
  }
}
onImageSelected(event: Event) {

  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];

  if (file) {
    this.selectedImage.set(file);
  }
}

}