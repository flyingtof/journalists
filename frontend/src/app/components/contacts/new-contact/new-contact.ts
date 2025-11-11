import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ContactService } from '../../../services/contact.service';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-contact',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    CommonModule
  ],
  templateUrl: './new-contact.html',
  styleUrl: './new-contact.scss'
})
export class NewContact {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ContactService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', Validators.email],
  });

  submit() {
    if (this.contactForm.valid) {
      this.service.createContact(this.contactForm.value).subscribe({
        next: (response) => {
          let duration = 1000;
          this.snackBar.open(
            'Contact créé avec succès',
            '',
            { duration: duration, verticalPosition: 'top' }
          );
          setTimeout(() => {
            this.returnToContactList();
          }, duration);
        },
        error: (error) => {
          this.snackBar.open(
             `Erreur lors de la création du contact: ${error?.message}`,
            'Fermer',
            { verticalPosition: 'top' }
          ).afterDismissed().subscribe(()=>this.returnToContactList());
        }
      });
    }
  }

  private returnToContactList() {
    this.router.navigate(['/contacts']).then();
  }
}
