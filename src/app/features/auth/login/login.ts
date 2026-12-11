
import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import {
  form,
  FormField,
  required,
  email,
  minLength
} from '@angular/forms/signals';
import { AuthService } from '../../../core/services/auth';
import { Router, RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { afterNextRender } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormField,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {

  private authService = inject(AuthService);
  private router = inject(Router);


  private platformId = inject(PLATFORM_ID);

  constructor() {
  afterNextRender(() => {
    console.log('afterNextRender executed');
    console.log('Window width:', window.innerWidth);
  });
}

ngOnInit() {
 if (isPlatformBrowser(this.platformId)) {
    const token = localStorage.getItem('authToken');
    console.log('Token:', token);
  }
}

  loginModel = signal({
    email: '',
    password: ''
  });

  isLoading = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  loginForm = form(this.loginModel, (schema) => {
    required(schema.email, {
      message: 'Email is required'
    });

    email(schema.email, {
      message: 'Please enter a valid email'
    });

    required(schema.password, {
      message: 'Password is required'
    });

    minLength(schema.password, 6, {
      message: 'Password must contain at least 6 characters'
    });
  });

  onLogin(event: Event): void {
     event.preventDefault();
    if (this.loginForm().invalid() || this.isLoading()) {
      return;
    }
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.authService.login(this.loginModel()).subscribe({

      next: (response) => {

        console.log('Login successful:', response);

        this.isLoading.set(false);
        this.successMessage.set('Login successful!');

        // Navigate after successful login
        this.router.navigate(['/dashboard']);

      },

      error: (error) => {

        console.error('Login error:', error);

        this.isLoading.set(false);

        this.errorMessage.set(
          error.error?.message || 'Invalid email or password'
        );

      }

    });
    console.log('Login Data:', this.loginModel());
  }
}
