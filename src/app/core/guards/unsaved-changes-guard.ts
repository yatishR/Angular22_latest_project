import { CanDeactivateFn } from '@angular/router';
import { ProductFormComponent } from '../../features/products/product-form/product-form';

export const unsavedChangesGuard: CanDeactivateFn<ProductFormComponent> = (
  component
) => {
  if (component.hasUnsavedChanges()) {
    return confirm(
      'You have unsaved changes. Are you sure you want to leave this page?'
    );
  }

  return true;
};