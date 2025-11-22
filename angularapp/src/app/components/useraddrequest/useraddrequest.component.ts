import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CookingClassService } from 'src/app/services/cooking-class.service';
import { CookingClassRequest } from 'src/app/models/cooking-class-request.model';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-useraddrequest',
  templateUrl: './useraddrequest.component.html',
  styleUrls: ['./useraddrequest.component.css']
})
export class UseraddrequestComponent implements OnInit {
  request = {
    phone: '',
    className: '',
    reason: '',
    DietaryPreferences: ''
  };
  showPopup = false;
  classId: number | null = null;
  user: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private cookingClassService: CookingClassService
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['className']) {
        this.request.className = params['className'];
      }
      if (params['classId']) {
        this.classId = +params['classId'];
      }
    });

    this.user = this.authService.currentUserValue;
  }

  onSubmit() {
    if (
      this.request.phone &&
      this.request.className &&
      this.request.reason &&
      this.request.DietaryPreferences &&
      this.classId
    ) {
      const newRequest: CookingClassRequest = {
        UserId: this.user.UserId,
        CookingClassId: this.classId,
        RequestDate: new Date().toISOString(),
        Status: 'Pending',
        DietaryPreferences: this.request.DietaryPreferences,
        CookingGoals: this.request.reason,
        Comments: `Phone: ${this.request.phone}`
      };

      this.cookingClassService.addCookingClassRequest(newRequest).subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'Enrolled Successfully.',
            text: 'Great Food is one step away.',
            timer: 2500,
            timerProgressBar: true,
            showConfirmButton: false,
          });
          // this.showPopup = true; 
          this.router.navigate(['/user/view-applied-request']);
        },
        error: (err) => {
          console.error('Error adding request:', err);
          Swal.fire({
            icon: 'error',
            title: 'Oops something went wrong',
            text: 'There was an error adding your request, please try again',
          });
          return;
          // alert('Failed to submit request. Please try again.');
        }
      });
    } else {
      // alert('Please fill in all required fields.');
      Swal.fire({
        icon: 'error',
        title: 'Missing Fields',
        text: 'Please fill in all required fields.',
      });
      return;
    }
  }

  closePopup() {
    this.showPopup = false;
    this.router.navigate(['/user/view-applied-request']);
  }

  goBack() {
    // Navigate back to the applied requests list
    this.router.navigate(['/user/view-applied-request']);
  }


}