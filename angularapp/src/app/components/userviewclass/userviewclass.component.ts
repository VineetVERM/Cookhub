

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CookingClass } from 'src/app/models/cooking-class.model';
import { CookingClassService } from 'src/app/services/cooking-class.service';
import { AuthService } from 'src/app/services/auth.service';
import { CookingClassRequest } from 'src/app/models/cooking-class-request.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-userviewclass',
  templateUrl: './userviewclass.component.html',
  styleUrls: ['./userviewclass.component.css']
})
export class UserviewclassComponent implements OnInit {
  searchTerm: string = '';
  classes: Array<CookingClass & { applied?: boolean }> = [];
  errorMessage: string = '';
  userId: string = '';
  modalOpen = false;
  selectedClass: CookingClass | null = null;
  
  constructor(
    private router: Router,
    private cookingClassService: CookingClassService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.userId = String(this.authService.currentUserValue?.UserId);
    this.loadClasses();
  }

  loadClasses(): void {
    this.cookingClassService.getAllCookingClasses().subscribe({
      next: (data) => {
        this.classes = data;

        this.cookingClassService.getCookingClassRequestsByUserId(this.userId).subscribe({
          next: (requests: CookingClassRequest[]) => {
            const appliedIds = requests.map(r => r.CookingClassId);
            this.classes.forEach(c => {
              if (appliedIds.includes(c.CookingClassId)) {
                (c as CookingClass & { applied?: boolean }).applied = true;
              }
            });
          },
          error: (err) => {
            Swal.fire({
              icon: 'error',
              title: 'Oops something went wrong',
              text: 'Looks like our pigeons got lost',
            });
            return;
            // console.error('Error fetching applied requests:', err)
          }
        });
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Looks like our pigeons got lost',
        });
        return;
      }
    });
  }

  filteredClasses(): CookingClass[] {
    return this.classes.filter(c =>
      c.ClassName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      c.CuisineType.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
      c.ChefName.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
      c.Fee<Number(this.searchTerm) ||
      c.IngredientsProvided.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      c.Location.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      c.SkillLevel.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  apply(classItem: CookingClass): void {
    this.router.navigate(['/user/add-request'], {
      queryParams: {
        classId: classItem.CookingClassId,
        className: classItem.ClassName
      }
    });

    (classItem as CookingClass & { applied?: boolean }).applied = true;
  }


  openModal(classItem: CookingClass): void {
    this.selectedClass = classItem;
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
    this.selectedClass = null;
  }

}