import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { User } from 'src/app/models/user.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent implements OnInit {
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
        Swal.fire({
          icon: 'success',
          title: 'Profile Updated Sucessfully',
          text: 'You are all set',
          timer: 2500,
          timerProgressBar: true,
          showConfirmButton: false,
        });
        // this.showPopup();
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Something went wrong.',
          text: 'Failed to update updateProfile.',
        });
        return;
      }
    });
  }

  togglePasswordChange() {
    this.isChangingPassword = !this.isChangingPassword;
    this.newPassword = '';
    this.confirmPassword = '';
    this.passwordError = '';
  }

  // changePassword() {
  //   if (this.newPassword !== this.confirmPassword) {
  //     this.passwordError = 'Passwords do not match.';
  //     return;
  //   }

  //   if (this.newPassword === this.user.Password) {
  //     this.passwordError = 'New password cannot be the same as the current password.';
  //     return;
  //   }

  //   this.user.Password = this.newPassword;
  //   this.authService.updateProfile(this.user).subscribe({
  //     next: () => {
  //       localStorage.setItem('currentUser', JSON.stringify(this.user));
  //       this.togglePasswordChange();
  //       this.showPopup();
  //     },
  //     error: () => {
  //       this.passwordError = 'Failed to change password.';
  //     }
  //   });
  // }

  changePassword() {
    this.passwordError = '';
  
    // Basic validations
    if (!this.newPassword || !this.confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Fields',
        text: 'Please fill in all required fields.',
      });
      return;
    }
  
    if (this.newPassword.length < 8) {
      Swal.fire({
        icon: 'error',
        title: 'Start caring about your security',
        text: 'Password must be at least 8 characters long.',
      });
      return;
    }
  
    if (this.newPassword !== this.confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'You pressed the wrong key',
        text: 'Passwords do not match.',
      });
      return;
    }
  
    // Check if new password is same as current password
    if (this.newPassword === this.user.Password) {
      Swal.fire({
        icon: 'error',
        title: 'Cannot change password',
        text: 'New password cannot be the same as the current password.',
      });
      return;
    }
  
    // Proceed with update
    this.user.Password = this.newPassword;
    this.authService.updateProfile(this.user).subscribe({
      next: () => {
        localStorage.setItem('currentUser', JSON.stringify(this.user));
        this.togglePasswordChange();
        Swal.fire({
          icon: 'success',
          title: 'Password Changed successfully.',
          text: 'You are all set to use your new password',
          timer: 2500,
          timerProgressBar: true,
          showConfirmButton: false,
        });
        // this.showPopup();
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Failed to change password',
        });
        return;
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