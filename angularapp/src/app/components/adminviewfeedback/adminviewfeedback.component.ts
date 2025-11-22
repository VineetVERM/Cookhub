import { Component, OnInit } from '@angular/core';
import { Feedback } from '../../models/feedback.model';
import { User } from '../../models/user.model';
import { FeedbackService } from '../../services/feedback.service';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import Swal from 'sweetalert2';
 
@Component({
  selector: 'app-adminviewfeedback',
  templateUrl: './adminviewfeedback.component.html',
  styleUrls: ['./adminviewfeedback.component.css']
})
export class AdminviewfeedbackComponent implements OnInit {
  feedbackList: Feedback[] = [];
  showProfileModal = false;
  showLogoutModal = false;
  selectedUser: User | null = null;
 
  constructor(private feedbackService: FeedbackService, private router: Router, private authService: AuthService) { }
 
  ngOnInit(): void {
    this.loadFeedback();
    this.selectedUser = this.authService.currentUserValue;
  }
 
  loadFeedback(): void {
    this.feedbackService.getAllFeedback().subscribe({
      next: (data) => this.feedbackList = data,
      error: (err) => {
        // console.error('Error loading feedback', err)
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Its not you its us. Please try again later',
        });
        return;
      }
    });
   
  }
 
  showProfile(feedback: Feedback): void {
    this.showProfileModal = true;
  }
 
  closeProfile(): void {
    this.showProfileModal = false;
  }
 
  confirmLogout(): void {
    this.showLogoutModal = true;
  }
 
  closeLogout(): void {
    this.showLogoutModal = false;
  }
 
  logout(): void {
    this.showLogoutModal = false;
    localStorage.clear(); // Clear session
    this.router.navigate(['/login']); // Navigate to login page
  }
}