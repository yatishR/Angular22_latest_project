
import { Component, computed, effect, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { ProductService } from '../../../core/services/product';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { ProductActions } from '../../../store/products/product.actions';

import {
  selectAllProducts,
  selectProductsLoading,
  selectProductsError,
  selectProductsTotal
} from '../../../store/products/product.selectors';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

interface ProductResponse {
  success: boolean;
  data: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './products-list.html',
  styleUrl: './products-list.scss'
})
export class ProductsListComponent {


  constructor() {
    effect(() => {
      console.log('PRODUCT LIST STORE:', this.products());
    });

    this.loadProducts();
  }

  private store = inject(Store);

  products = this.store.selectSignal(selectAllProducts);

  loading = this.store.selectSignal(selectProductsLoading);

  error = this.store.selectSignal(selectProductsError);

  total = this.store.selectSignal(selectProductsTotal);
  isProcessing = computed(() => this.loading());

  private productService = inject(ProductService);
  loadProducts() {
    this.store.dispatch(
      ProductActions.loadProducts({
        page: this.page(),
        limit: this.limit()
      })
    );
  }


  page = signal(1);
  limit = signal(5);
  search = signal('');
  debouncedSearch = toSignal(
    toObservable(this.search).pipe(
      debounceTime(400)
    ),
    { initialValue: '' }
  );
  // filter
  category = signal('');
  minPrice = signal<number | null>(null);
  maxPrice = signal<number | null>(null);
  // Sorting
  sort = signal('createdAt');
  order = signal('desc');



  productsResource = this.productService.getProducts(() => {

    const params: Record<string, string | number | boolean> = {
      page: this.page(),
      limit: this.limit(),
      sort: this.sort(),
      order: this.order()
    };

    if (this.debouncedSearch().trim()) {
      params['search'] = this.debouncedSearch().trim();
    }

    if (this.category()) {
      params['category'] = this.category();
    }

    if (this.minPrice() !== null) {
      params['minPrice'] = this.minPrice()!;
    }

    if (this.maxPrice() !== null) {
      params['maxPrice'] = this.maxPrice()!;
    }

    return params;
  });

  deleteProduct(id: string) {
  const confirmed = confirm(
    'Are you sure you want to delete this product?'
  );

  if (!confirmed) {
    return;
  }

  this.store.dispatch(
    ProductActions.deleteProduct({ id })
  );
}

  onSearch(value: string) {
    this.search.set(value);
    this.page.set(1);
  }

  onCategoryChange(value: string) {
    this.category.set(value);
    this.page.set(1);
  }

  onMinPriceChange(value: string) {
    this.minPrice.set(value === '' ? null : Number(value));
    this.page.set(1);
  }

  onMaxPriceChange(value: string) {
    this.maxPrice.set(value === '' ? null : Number(value));
    this.page.set(1);
  }

  nextPage() {
    this.page.update(value => value + 1);
    this.loadProducts();
  }

  previousPage() {
    if (this.page() > 1) {
      this.page.update(value => value - 1);
      this.loadProducts();
    }
  }
}
