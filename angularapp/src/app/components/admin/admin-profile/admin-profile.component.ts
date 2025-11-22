import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { User } from 'src/app/models/user.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-profile',
  templateUrl: './admin-profile.component.html',
  styleUrls: ['./admin-profile.component.css']
})
export class AdminProfileComponent implements OnInit {
  user: User = {
    UserId: 0,
    Email: '',
    Password: '',
    Username: '',
    MobileNumber: '',
    UserRole: ''
  };

  isEditing = false;
  isChangingPassword = false;
  newPassword = '';
  confirmPassword = '';
  passwordError = '';
  showSuccessMessage = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    const storedUser = this.authService.currentUserValue;
    if (storedUser) {
      this.user = { ...storedUser };
      this.user.Password = this.authService.currentUserValue.Password;
    }
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
  }

  saveChanges() {
    this.authService.updateProfile(this.user).subscribe({
      next: () => {
        localStorage.setItem('currentUser', JSON.stringify(this.user));
        this.toggleEdit();
        // this.showPopup();
        Swal.fire({
          icon: 'success',
          title: 'You are all set',
          text: 'Profile updated successfully',
          timer: 2500,
          timerProgressBar: true,
          showConfirmButton: false,
        });
      },
      error: () => {
        error: (err) => {
          Swal.fire({
            icon: 'error',
            title: 'Oops something went wrong',
            text: 'Its not you its us.',
          });
          return;
          // console.error('Error fetching applied requests:', err)
        }
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Its not you its us.',
        });
        return;
        // alert('Failed to update profile.');
      }
    });
  }

  togglePasswordChange() {
    this.isChangingPassword = !this.isChangingPassword;
    this.newPassword = '';
    this.confirmPassword = '';
    this.passwordError = '';
  }

  changePassword() {
    this.passwordError = '';

    // Basic validations
    if (!this.newPassword || !this.confirmPassword) {
      this.passwordError = 'Please fill in all fields.';
      return;
    }

    if (this.newPassword.length < 8) {
      this.passwordError = 'Password must be at least 8 characters long.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.passwordError = 'Passwords do not match.';
      return;
    }

    if (this.newPassword === this.user.Password) {
      this.passwordError = 'New password cannot be the same as the current password.';
      return;
    }

    // Proceed with update
    this.user.Password = this.newPassword;
    this.authService.updateProfile(this.user).subscribe({
      next: () => {
        localStorage.setItem('currentUser', JSON.stringify(this.user));
        this.togglePasswordChange();
        this.showPopup();
      },
      error: () => {
        this.passwordError = 'Failed to change password.';
      }
    });
  }

  showPopup() {
    this.showSuccessMessage = true;
    setTimeout(() => {
      this.showSuccessMessage = false;
    }, 3000);
  }
}