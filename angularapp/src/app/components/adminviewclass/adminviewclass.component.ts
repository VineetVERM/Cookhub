import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CookingClass } from 'src/app/models/cooking-class.model';
import { CookingClassService } from 'src/app/services/cooking-class.service';
import { AgGridModule } from 'ag-grid-angular';
import { FeedbackService } from 'src/app/services/feedback.service';
import Swal from 'sweetalert2';
 
@Component({
  selector: 'app-adminviewclass',
  templateUrl: './adminviewclass.component.html',
  styleUrls: ['./adminviewclass.component.css']
})
export class AdminviewclassComponent implements OnInit {
  classes: CookingClass[] = [];
  filteredClasses: CookingClass[] = [];
  searchTerm = '';

  totalClasses = 0;
  totalUserRequests = 0;
  totalFeedbacks = 0;
  constructor(private service: CookingClassService, private router: Router, private feedbackService: FeedbackService ) { }
 
  columnDefs = [
    { headerName: 'Class Name', field: 'ClassName', flex: 1, resizable: true },
    { headerName: 'Cuisine Type', field: 'CuisineType', flex: 1, resizable: true },
    { headerName: 'Chef Name', field: 'ChefName', flex: 1, resizable: true },
    { headerName: 'Location', field: 'Location', flex: 1, resizable: true },
    { headerName: 'Fee', field: 'Fee', flex: 1, resizable: true },
    { headerName: 'Duration (Hours)', field: 'DurationInHours', flex: 1, resizable: true },
    { headerName: 'Skill Level', field: 'SkillLevel', flex: 1, resizable: true },
    {
      headerName: 'Action',
      cellRenderer: (params: any) => {
        return `
          <button class="btn-edit">Edit</button>
          <button class="btn-delete">Delete</button>
        `;
      },
      width: 150
    }
  ];
 
 
  ngOnInit(): void {
    this.loadClasses();
    this.loadTotals();
  }
 
  loadClasses(): void {
    this.service.getAllCookingClasses().subscribe({
      next: (data) => {
        this.classes = data;
        this.filteredClasses = data;
        console.log(this.filteredClasses);
      },
      error: () => {
        // alert('Failed to load classes')
        Swal.fire({
          icon: 'error',
          title: 'Looks like our pigeons got lost',
          text: 'Failed to load classes. Please try again.',
        });
        return;
      }
    });
  }
 
  onSearch(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredClasses = this.classes.filter(c =>
      c.ClassName.toLowerCase().includes(term) ||
      c.ChefName.toLowerCase().includes(term) ||
      c.CuisineType.toLowerCase().includes(term) ||
      // c.DurationInHours<Number(term) ||
      c.Fee<Number(term) ||
      c.IngredientsProvided.toLowerCase().includes(term) ||
      c.Location.toLowerCase().includes(term) ||
      c.SkillLevel.toLowerCase().includes(term) ||
      c.SpecialRequirements.toLowerCase().includes(term)
    );
  }
 
  onEdit(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/admin/edit-class'], { queryParams: { id } });
    }
  }
 
  onDelete(id: number | undefined): void {
    if (!id) return;
    const confirmDelete = confirm('Are you sure you want to delete this class?');
    if (!confirmDelete) return;
 
    this.service.deleteCookingClass(String(id)).subscribe({
      next: () => {
        // alert('Class deleted successfully');
        Swal.fire({
          icon: 'success',
          title: 'Class deleted successfully',
          text: 'Class deleted successfully',
          timer: 2500,
          timerProgressBar: true,
          showConfirmButton: false,
        });
        this.loadClasses();
      },
      error: () => {
        // alert('Failed to delete class')
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Failed to delete class, please try again later.',
        });
        return;
      }
    });
  }
 
  onCellClicked(event: any): void {
    if (event.colDef.headerName === 'Action') {
      if (event.event.target.classList.contains('btn-edit')) {
        this.onEdit(event.data.CookingClassId);
      } else if (event.event.target.classList.contains('btn-delete')) {
        this.onDelete(event.data.CookingClassId);
      }
    }
  }

  loadTotals(): void {
    this.service.getAllCookingClasses().subscribe(classes => {
      this.totalClasses = classes.length;
    });

    this.service.getAllCookingRequests().subscribe(requests => {
      this.totalUserRequests = requests.length;
    });

    this.feedbackService.getAllFeedback().subscribe(feedbacks => {
      this.totalFeedbacks = feedbacks.length;
    });
  }
}
 
 