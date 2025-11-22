import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {
  captchaToken: string = '';
  user: User = {
    UserId: 0,
    Email: '',
    Password: '',
    Username: '',
    MobileNumber: '',
    UserRole: 'User' // Set default role
  }

  formSubmitted: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  showLoader: boolean = false;
  confirmPassword: string = '';


  constructor(public ser: AuthService, public rt: Router) { }

  ngOnInit(): void {
  }

  onCaptchaResolved(token: string) {
    this.captchaToken = token;
    console.log('CAPTCHA token:', token);
  }

  onSubmit() {
    this.formSubmitted = true;
    this.errorMessage = '';
    this.successMessage = '';


    if (this.user.Password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    if (!this.captchaToken) { // Recaptcha
      Swal.fire({
        icon: 'error',
        title: 'Captcha Failed',
        text: 'Bots are not allowed. Please ask a human to login',
      });
      this.errorMessage = 'Please complete the CAPTCHA.';
      return;
    }

    console.log('Registration attempt with:', this.user); // Debug log

    if (this.user.Username && this.user.UserRole && this.user.Password && this.user.MobileNumber && this.user.Email) {
      this.ser.register(this.user).subscribe({
        next: (res) => {
          console.log('Registration successful:', res);
          Swal.fire({
            icon: 'success',
            title: 'Registration Successful',
            text: 'Your account has been created. Redirecting to login...',
            timer: 2500,
            timerProgressBar: true,
            showConfirmButton: false,
          });
          setTimeout(() => {
            this.showLoader = true;
            this.successMessage = '';
          }, 1500);
          setTimeout(() => {
            this.rt.navigate(['/login']);
          }, 2500);

          setTimeout(() => {
            this.showLoader = false;
            this.rt.navigate(['/login']);
          }, 2500); // 2.5 sec loader before redirect
        },
        error: (err) => {
          Swal.fire({
            icon: 'error',
            title: 'Registration Failed',
            text: 'Registration Failed. Please try again.',
          });
          return;
          // console.error('Registration error:', err);
          // this.errorMessage = err.error?.Message || err.error?.message || 'Registration failed. Please try again.';
        }
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Missing Fields',
        text: 'Please fill in all required fields.',
      });
      return;
      // this.errorMessage = 'Please fill in all required fields.';
    }
  }
}