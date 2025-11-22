// // import { Component } from '@angular/core';

// // @Component({
// //   selector: 'app-userviewappliedrequest',
// //   templateUrl: './userviewappliedrequest.component.html',
// //   styleUrls: ['./userviewappliedrequest.component.css']
// // })
// // export class UserviewappliedrequestComponent {
// //   appliedRequests = [
// //     { id: 1, className: 'Italian Cooking', status: 'Pending' },
// //     { id: 2, className: 'Baking Basics', status: 'Approved' }
// //   ];

// //   deleteRequest(id: number) {
// //     this.appliedRequests = this.appliedRequests.filter(req => req.id !== id);
// //   }
// // }

// import { Component, OnInit } from '@angular/core';
// import { CookingClassService } from 'src/app/services/cooking-class.service';
// import { CookingClassRequest } from 'src/app/models/cooking-class-request.model';

// @Component({
//   selector: 'app-userviewappliedrequest',
//   templateUrl: './userviewappliedrequest.component.html',
//   styleUrls: ['./userviewappliedrequest.component.css']
// })
// export class UserviewappliedrequestComponent implements OnInit {
//   appliedRequests: CookingClassRequest[] = [];
//   errorMessage = '';

//   constructor(private cookingClassService: CookingClassService) {}

//   ngOnInit(): void {
//     this.loadAppliedRequests();
//   }

//   // ✅ Fetch applied requests for logged-in user
//   loadAppliedRequests(): void {
//     const userId = localStorage.getItem('userId');
//     if (!userId) {
//       this.errorMessage = 'User ID not found. Please log in again.';
//       return;
//     }

//     this.cookingClassService.getCookingClassRequestsByUserId(userId).subscribe({
//       next: (data) => {
//         // Handle single or multiple records
//         this.appliedRequests = Array.isArray(data) ? data : [data];
//       },
//       error: (err) => {
//         this.errorMessage = 'Failed to load applied requests.';
//         console.error('Error fetching applied requests:', err);
//       }
//     });
//   }

//   // ✅ Delete request
//   deleteRequest(requestId: number): void {
//     this.cookingClassService.deleteCookingClassRequest(requestId.toString()).subscribe({
//       next: () => {
//         this.appliedRequests = this.appliedRequests.filter(req => req.CookingClassRequestId !== requestId);
//       },
//       error: (err) => {
//         console.error('Error deleting request:', err);
//       }
//     });
//   }
// }


import { Component, OnInit } from '@angular/core';
import { CookingClassService } from 'src/app/services/cooking-class.service';
import { CookingClassRequest } from 'src/app/models/cooking-class-request.model';
import { CookingClass } from 'src/app/models/cooking-class.model';
import { AuthService } from 'src/app/services/auth.service';
import { User } from 'src/app/models/user.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-userviewappliedrequest',
  templateUrl: './userviewappliedrequest.component.html',
  styleUrls: ['./userviewappliedrequest.component.css']
})
export class UserviewappliedrequestComponent implements OnInit {
  appliedRequests: (CookingClassRequest & { className?: string })[] = [];
  errorMessage = '';
  user : User | null = null;
  
  constructor(private cookingClassService: CookingClassService, private authService:AuthService) {}
  
  ngOnInit(): void {
    this.user = this.authService.currentUserValue;
    this.loadAppliedRequests();
  }

  loadAppliedRequests(): void {
    const userId = String(this.user.UserId);
    if (!userId) {
      Swal.fire({
        icon: 'error',
        title: 'Oops something went wrong',
        text: 'Its not you its us.',
      });
      return;
    }

    this.cookingClassService.getCookingClassRequestsByUserId(userId).subscribe({
      next: (data) => {
        const requests = Array.isArray(data) ? data : [data];
        this.appliedRequests = requests;

        this.appliedRequests.forEach(req => {
          this.cookingClassService.getCookingClassById(req.CookingClassId.toString()).subscribe({
            next: (classData: CookingClass) => {
              req.className = classData.ClassName;
            },
            error: (err) => {
              console.error('Error fetching class details:', err)
              Swal.fire({
                icon: 'error',
                title: 'Oops something went wrong',
                text: 'Its not you its us, please try again later.',
              });
              return;
            }
          });
        });
      },
      error: (err) => {
        // this.errorMessage = 'Failed to load applied requests.';
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Its not you its us.',
        });
        // console.error('Error fetching applied requests:', err);
        return;
      }
    });
  }

  deleteRequest(requestId: number): void {
    this.cookingClassService.deleteCookingClassRequest(requestId.toString()).subscribe({
      next: () => {
        this.appliedRequests = this.appliedRequests.filter(req => req.CookingClassRequestId !== requestId);
      },
      error: (err) => {
        // console.error('Error deleting request:', err);
        // alert('Failed to delete request. Please check server logs.');
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Your data is safe with us, try deleting again.',
        });
        return;
      }
    });
  }
}