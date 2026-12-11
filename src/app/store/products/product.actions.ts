import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Product } from '../../core/services/product';

export const ProductActions = createActionGroup({
    source: 'Products',


    events: {
        'Create Product Failure': props<{
            error: string;
        }>(),

        'Update Product Failure': props<{ error: string }>(),
        'Load Products': props<{
            page: number;
            limit: number;
        }>(),

        'Load Products Success': props<{
            products: Product[];
            total: number;
        }>(),

        'Load Products Failure': props<{
            error: string;
        }>(),

        'Create Product': props<{
            formData: FormData;
        }>(),

        'Create Product Success': props<{
            product: Product;
        }>(),

        'Update Product': props<{
            id: string;
            formData: FormData;
        }>(),

        'Update Product Success': props<{
            product: Product;
        }>(),

        'Delete Product': props<{
            id: string;
        }>(),

        'Delete Product Success': props<{
            id: string;
        }>(),
        'Delete Product Failure': props<{ error: string }>()
    }
});