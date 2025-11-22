import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CookingClass } from 'src/app/models/cooking-class.model';
import { CookingClassService } from 'src/app/services/cooking-class.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-adminaddclass',
  templateUrl: './adminaddclass.component.html',
  styleUrls: ['./adminaddclass.component.css']
})
export class AdminaddclassComponent implements OnInit {
  
form!: FormGroup;
submitting = false;


constructor(
  private fb: FormBuilder,
  private router: Router,
  private ser: CookingClassService
) {}

ngOnInit(): void {
  this.form = this.fb.group({
    ClassName: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(50)]],
    CuisineType: ['', Validators.required],
    ChefName: ['', Validators.required],
    Location: ['', Validators.required],
    DurationInHours: ['', [Validators.required, Validators.min(1)]],
    Fee: ['', [Validators.required, Validators.min(0)]],
    IngredientsProvided: ['', Validators.required],
    SkillLevel: ['', Validators.required],
    SpecialRequirements: ['', Validators.required]
  });
}

onSubmit(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const payload: CookingClass = {
    ClassName: this.form.value.ClassName,
    CuisineType: this.form.value.CuisineType,
    ChefName: this.form.value.ChefName,
    Location: this.form.value.Location,
    DurationInHours: Number(this.form.value.DurationInHours),
    Fee: Number(this.form.value.Fee),
    IngredientsProvided: this.form.value.IngredientsProvided,
    SkillLevel: this.form.value.SkillLevel,
    SpecialRequirements: this.form.value.SpecialRequirements,
    applied: false
  };

  this.submitting = true;

  this.ser.addCookingClass(payload).subscribe({
    next: () => {
      this.submitting = false;
      Swal.fire({
        icon: 'success',
        title: 'Class Added Successfully',
        text: 'Ready to share the knowledge',
        timer: 2500,
        timerProgressBar: true,
        showConfirmButton: false,
      });
      // alert('Successfully Added');
      this.router.navigate(['/admin/view-class']);
    },
    error: (err) => {
      this.submitting = false;
      if (err?.status === 409) {
        Swal.fire({
          icon: 'error',
          title: 'Class already exists',
          text: 'A Class with the same name already exists',
        });
        return;
        // alert('Cooking class with the same name already exists');
      } else {
        // alert('Something went wrong while adding the class. Please try again.');
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Its not you its us.',
        });
        return;
        // console.error('Add class error:', err);
      }
    }
  });
}
}


// export interface CookingClass {
//   CookingClassId?: number;       
//   ClassName: string;
//   CuisineType: string;
//   ChefName: string;
//   Location: string;
//   DurationInHours: number;
//   Fee: number;
//   IngredientsProvided: string;
//   SkillLevel: string;
//   SpecialRequirements: string;
// }

