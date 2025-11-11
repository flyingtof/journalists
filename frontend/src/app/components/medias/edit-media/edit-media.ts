import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MediaService } from '../../../services/media-service';
import { Media } from '../../../domain/Media';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-edit-media',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './edit-media.html',
  styleUrl: './edit-media.scss'
})
export class EditMedia implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly mediaService = inject(MediaService);
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  form = this.fb.group({
    id: [''],
    name: ['', Validators.required],
    type: ['', Validators.required]
  });

  isEditMode = false;

  ngOnInit(): void {
    const mediaId = this.route.snapshot.paramMap.get('id');
    if (mediaId) {
      this.isEditMode = true;
      this.mediaService.getMediaById(mediaId).subscribe(media => {
        if (media) {
          this.form.patchValue(media);
        } else {
          this.snackBar.open('Média introuvable', undefined, { duration: 4000, verticalPosition: 'top' });
          setTimeout(() => {
            this.router.navigate(['/medias']);
          }, 4000);
        }
      }, () => {
        this.snackBar.open('Média introuvable', undefined, { duration: 4000, verticalPosition: 'top' });
        setTimeout(() => {
          this.router.navigate(['/medias']);
        }, 4000);
      });
    } else {
      // Création : générer un uuid pour l'id
      this.form.patchValue({ id: crypto.randomUUID() });
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    const media: Media = this.form.value as Media;
    if (this.isEditMode) {
      this.mediaService.updateMedia(media).subscribe(() => {
        this.router.navigate(['/medias']).then();
      });
    } else {
      this.mediaService.createMedia(media).subscribe(() => {
        this.router.navigate(['/medias']).then();
      });
    }
  }
}
