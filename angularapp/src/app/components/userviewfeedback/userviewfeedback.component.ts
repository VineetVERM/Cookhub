import { Component, OnInit } from '@angular/core';
import { Feedback } from 'src/app/models/feedback.model';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';
import { FeedbackService } from 'src/app/services/feedback.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-userviewfeedback',
  templateUrl: './userviewfeedback.component.html',
  styleUrls: ['./userviewfeedback.component.css']
})
export class UserviewfeedbackComponent implements OnInit {
  feedbackList: Feedback[] = [];
  errorMessage: string = '';
  user: User | null = null;

  constructor(private feedbackService: FeedbackService, private authService: AuthService) { }

  ngOnInit(): void {
    this.user = this.authService.currentUserValue;
    if (this.user) {
      this.loadFeedback();
    } else {

      // this.errorMessage = 'User not found. Please log in again.';
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Its not you its us, please try again later',
        });
        return;
        // console.error('Error fetching applied requests:', err)
      }
    }
  }

  loadFeedback(): void {
    const userId = this.user.UserId;
    // console.log("User Id", userId);
    this.feedbackService.getFeedbackByUserId(userId).subscribe({
      next: (data) => {
        this.feedbackList = data;
      },
      error: (err) => {
        // this.errorMessage = err;
        // console.error('Error fetching feedback:', err);
        error: (err) => {
          Swal.fire({
            icon: 'error',
            title: 'Oops something went wrong',
            text: 'Looks like our pigeons got lost',
          });
          return;
        }
      }
    });
  }
}