import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { email, form, FormField, required, schema } from '@angular/forms/signals';
// import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink,FormField],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  
  isLoading = signal(false);
  errorMessage = signal('');
  successMessage = signal('');
   registrationModel = signal({
    name:'',
    email: '',
    password: '',
    confirmPassword:''
  });

registrationForm = form(this.registrationModel,(schema)=>{
  required(schema.name, {
      message: 'Name is required'
    });
     email(schema.email, {
      message: 'Please enter a valid email'
    });
     required(schema.password, {
      message: 'Password is required'
    });

})

  // registerForm = this.fb.nonNullable.group({
  //   name: ['', Validators.required],
  //   email: ['', [Validators.required, Validators.email]],
  //   password: ['', [Validators.required, Validators.minLength(6)]],
  //   confirmPassword: ['', Validators.required]
  // });

  onSubmit(): void {

    if (this.registrationForm().invalid() || this.isLoading()) {
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');
    this.authService.register(this.registrationModel()).subscribe({
      next: (response:any) => {
        this.isLoading.set(false);
        this.successMessage.set(response.message);
        this.router.navigate(['/login']);

      },
      error: (error:any) => {
        this.isLoading.set(false);
        this.errorMessage.set(error.error?.message || 'Registration failed. Please try again.');
      }
    });
  //     return;
  //   }

  //   const { name, email, password, confirmPassword } =
  //     this.registerForm.getRawValue();

  //   if (password !== confirmPassword) {
  //     this.errorMessage = 'Passwords do not match';
  //     return;
  //   }

  //   this.isLoading = true;

  //   this.authService.register({
  //     name,
  //     email,
  //     password
  //   }).subscribe({
  //     next: (response) => {
  //       this.isLoading = false;
  //       this.successMessage = response.message;

  //       this.registerForm.reset();

  //       setTimeout(() => {
  //         this.router.navigate(['/login']);
  //       }, 1500);
  //     },
  //     error: (error) => {
  //       this.isLoading = false;
  //       this.errorMessage =
  //         error.error?.message || 'Registration failed. Please try again.';
  //     }
  //   });
  // }
  }
}