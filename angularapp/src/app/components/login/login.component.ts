import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { Login } from 'src/app/models/login.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginData: Login = {
    Email: '',
    Password: ''
  };

  errorMessage: string = '';
  successMessage: string = '';
  formSubmitted: boolean = false;
  showLoader: boolean = false;
  captchaToken: string = '';
  showPassword: boolean = false;



  constructor(private authService: AuthService, private router: Router) { }

  onCaptchaResolved(token: string) {
    this.captchaToken = token;
    console.log('CAPTCHA token:', token);
  }

  onSubmit(): void {
    this.formSubmitted = true;
    this.errorMessage = '';

    if (!this.captchaToken) { // Recaptcha
      Swal.fire({
        icon: 'error',
        title: 'Captcha Failed',
        text: 'Bots are not allowed. Please ask a human to login',
      });
      this.errorMessage = 'Please complete the CAPTCHA.';
      return;
    }

    if (this.loginData.Email && this.loginData.Password) {

      this.showLoader = true;

      this.authService.login(this.loginData).subscribe({
        next: (response) => {
          setTimeout(() => {
            Swal.fire({
              icon: 'success',
              title: 'Login Successful',
              text: 'Welcome Back Food Lover',
              timer: 2500,
              timerProgressBar: true,
              showConfirmButton: false,
            });
          }, 2500);
          this.successMessage = 'Logged-in successfully.';

          const role = response.User ? response.User.UserRole : null;

          setTimeout(() => {
            this.showLoader = false;
            if (role === 'Admin') {
              this.router.navigate(['/admin/view-class']);
            } else if (role === 'User') {
              this.router.navigate(['/user/view-class']);
            } else {
              this.errorMessage = 'Unknown user role.';
            }
          }, 1500);
        },
        error: (err) => {
          this.showLoader = false;
          Swal.fire({
            icon: 'error',
            title: 'Invalid Credentials',
            text: 'Invalid Email or Password.',
          });
          this.errorMessage = 'Invalid email or password.';
          return;
        }
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Missing Fields',
        text: 'Please enter both email and password.',
      });
      this.errorMessage = 'Please enter both email and password.';
      return;
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
