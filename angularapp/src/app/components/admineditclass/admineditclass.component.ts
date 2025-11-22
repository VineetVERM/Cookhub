import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CookingClassService } from 'src/app/services/cooking-class.service';
import { CookingClass } from 'src/app/models/cooking-class.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admineditclass',
  templateUrl: './admineditclass.component.html',
  styleUrls: ['./admineditclass.component.css']
})
export class AdmineditclassComponent implements OnInit {


  form!: FormGroup;
  classId!: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: CookingClassService
  ) { }

  ngOnInit(): void {
    this.classId = this.route.snapshot.queryParamMap.get('id') || '';
    this.form = this.fb.group({
      ClassName: ['', Validators.required],
      CuisineType: ['', Validators.required],
      ChefName: ['', Validators.required],
      Location: ['', Validators.required],
      DurationInHours: ['', Validators.required],
      Fee: ['', Validators.required],
      IngredientsProvided: ['', Validators.required],
      SkillLevel: ['', Validators.required],
      SpecialRequirements: ['', Validators.required]
    });

    if (this.classId) {
      this.service.getCookingClassById(this.classId).subscribe({
        next: (data) => this.form.patchValue({
          ClassName: data.ClassName,
          CuisineType: data.CuisineType,
          ChefName: data.ChefName,
          Location: data.Location,
          DurationInHours: data.DurationInHours,
          Fee: data.Fee,
          IngredientsProvided: data.IngredientsProvided,
          SkillLevel: data.SkillLevel,
          SpecialRequirements: data.SpecialRequirements
        }),
        error: () => {
          // alert('Failed to load class details')
          Swal.fire({
            icon: 'error',
            title: 'Oops something went wrong',
            text: 'Its not you its us, please try again later',
          });
          return;
        }
      });
    }
  }

  onUpdate(): void {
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

    this.service.updateCookingClass(this.classId, payload).subscribe({
      next: () => {
        // alert('Cooking class updated successfully!');
        setTimeout(() => {
          Swal.fire({
            icon: 'success',
            title: 'You are all set',
            text: 'Class updated successfully',
            timer: 2500,
            timerProgressBar: true,
            showConfirmButton: false,
          });
        }, 2500);
        this.router.navigate(['/admin/view-class']);
      },
      error: () => {
        // alert('Failed to update class')
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Failed to update class, please try again later',
        });
        return;
      }
    });
  }

  //   this.service.updateCookingClass(this.classId, payload).subscribe({
  //     next: () => {
  //       alert('Cooking class updated successfully!');
  //       this.router.navigate(['/admin/view-class']);
  //     },
  //     error: () => alert('Failed to update class')
  //   });
  // }

  onBack(): void {
    this.router.navigate(['/admin/view-class']);
  }
}
