import { Component, signal } from '@angular/core';

import {
  form,
  FormField,
  FormRoot,
  required,
  email,
  minLength
} from '@angular/forms/signals';

@Component({
  selector: 'app-signal-forms-demo',
  standalone: true,
  imports: [FormField, FormRoot],
  templateUrl: './signal-forms-demo.html',
  styleUrl: './signal-forms-demo.scss'
})
export class SignalFormsDemoComponent {

  // 1. Create signal-based model
  registerModel = signal({
    name: '',
    email: '',
    password: ''
  });

  // 2. Create Signal Form
  registerForm = form(
    this.registerModel,
    (schema) => {
      required(schema.name);
      required(schema.email);
      email(schema.email);
      required(schema.password);
      minLength(schema.password, 6);
    },
    {
      submission: {
        action: async (field) => {
          console.log('Registration Data:', field().value());
        }
      }
    }
  );
}
