import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { User } from 'src/app/models/user.model';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  editMode = false;

  constructor(public authService: AuthService) {}

  ngOnInit(): void {
    this.user = this.authService.currentUserValue;
  }

  toggleEdit(): void {
    this.editMode = !this.editMode;
  }

  updateProfile(): void {
    if (this.user) {
      this.authService.updateProfile(this.user).subscribe({
        next: () => {
          alert('Profile updated successfully!');
          this.editMode = false;
          localStorage.setItem('currentUser', JSON.stringify(this.user));
        },
        error: () => alert('Failed to update profile.')
      });
    }
  }
}