import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SectionService } from '../../../services/section-service';
import { Section } from '../../../domain/Section';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-edit-section',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './edit-section.html',
  styleUrl: './edit-section.scss'
})
export class EditSection implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sectionService = inject(SectionService);
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  form = this.fb.group({
    id: [''],
    name: ['', Validators.required],
  });

  isEditMode = false;

  ngOnInit(): void {
    const sectionId = this.route.snapshot.paramMap.get('id');
    if (sectionId) {
      this.isEditMode = true;
      this.sectionService.getSectionById(sectionId).subscribe(section => {
        if (section) {
          this.form.patchValue(section);
        } else {
          this.snackBar.open('Rubrique introuvable', undefined, { duration: 4000, verticalPosition: 'top' });
          setTimeout(() => {
            this.router.navigate(['/sections']);
          }, 4000);
        }
      }, () => {
        this.snackBar.open('Rubrique introuvable', undefined, { duration: 4000, verticalPosition: 'top' });
        setTimeout(() => {
          this.router.navigate(['/sections']);
        }, 4000);
      });
    } else {
      // Création : générer un uuid pour l'id
      this.form.patchValue({ id: crypto.randomUUID() });
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    const section: Section = this.form.value as Section;
    if (this.isEditMode) {
      this.sectionService.updateSection(section).subscribe(() => {
        this.router.navigate(['/sections']).then();
      });
    } else {
      this.sectionService.createSection(section).subscribe(() => {
        this.router.navigate(['/sections']).then();
      });
    }
  }
}
