import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { unsavedChangesGuard } from './core/guards/unsaved-changes-guard';

export const routes: Routes = [

    {
        path: 'login',
        loadComponent: () =>
            import('./features/auth/login/login')
                .then(m => m.LoginComponent)
    },
    {
        path: 'register',
        loadComponent: () =>
            import('./features/auth/register/register.component')
                .then(m => m.RegisterComponent)
    },
    {
        path: 'dashboard',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./layout/dashboard-layout/dashboard-layout')
                .then(m => m.DashboardLayout),
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./features/dashboard/dashboard-home/dashboard-home')
                        .then(m => m.DashboardHome)
            },

            {
                path: 'products/create',
                canDeactivate: [unsavedChangesGuard],
                loadComponent: () =>
                    import('./features/products/product-form/product-form')
                        .then(m => m.ProductFormComponent)
            },
            {
                path: 'products/edit/:id',
                canDeactivate: [unsavedChangesGuard],
                loadComponent: () =>
                    import('./features/products/product-form/product-form')
                        .then(m => m.ProductFormComponent)
            },
            {
                path: 'products',
                loadComponent: () =>
                    import('./features/products/products-list/products-list')
                        .then(m => m.ProductsListComponent)
            }
        ]
    },

    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    }
];


