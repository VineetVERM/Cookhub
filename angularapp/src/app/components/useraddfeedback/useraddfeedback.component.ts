import { Component, OnInit } from '@angular/core';
import { Feedback } from '../../models/feedback.model';
import { User } from '../../models/user.model';
import { FeedbackService } from '../../services/feedback.service';
import { Router } from '@angular/router'; // ✅ Import Router
import { AuthService } from 'src/app/services/auth.service';
import Swal from 'sweetalert2';
 
@Component({
  selector: 'app-useraddfeedback',
  templateUrl: './useraddfeedback.component.html',
  styleUrls: ['./useraddfeedback.component.css']
})
export class UseraddfeedbackComponent implements OnInit {
  feedback: Feedback = {
    UserId: 0,
    FeedbackText: '',
    Date: new Date()
  };
 
  submitted: boolean = false;
  showPopup: boolean = false;
  errorMessage: string = '';
 
  currentUser: User = {
    UserId: this.authService.currentUserValue.UserId,
    Email: 'test@example.com',
    Password: '',
    Username: 'JohnDoe',
    MobileNumber: '9876543210',
    UserRole: 'User'
  };
 
  constructor(private feedbackService: FeedbackService, private router: Router, private authService:AuthService) {}
 
  onSubmit() {
    this.submitted = true;
    this.errorMessage = '';
 
    if (this.feedback.FeedbackText.trim()) {
      this.feedback.UserId = this.currentUser.UserId;
      this.feedback.Date = new Date();
 
      this.feedbackService.createFeedback(this.feedback).subscribe({
        next: (res) => {
          console.log('Response:', res);
          Swal.fire({
            icon: 'success',
            title: 'Feedback Added Successfully',
            text: 'We are grateful for your precious feedback.',
            timer: 2500,
            timerProgressBar: true,
            showConfirmButton: false,
          });
          // this.showPopup = true;
          this.feedback.FeedbackText = '';
          this.submitted = false;
          this.router.navigate(['/user/view-feedback']);
        },
        error: (err) => {
          console.error('Error saving feedback:', err);
          Swal.fire({
            icon: 'error',
            title: 'Oops something went wrong',
            text: 'Failed to save feedback.',
          });
          return;
          // this.errorMessage = err.error?.message || 'Failed to save feedback.';
        }
      });
    }
  }
 
  closePopup() {
    this.showPopup = false;
    this.router.navigate(['/user/view-feedback']);
  }
 
  ngOnInit(): void {
    this.currentUser.UserId = this.authService.currentUserValue.UserId;
  }
}
 