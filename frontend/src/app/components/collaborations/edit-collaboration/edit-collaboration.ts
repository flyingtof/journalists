import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { CollaborationService } from '../../../services/collaboration-service';
import { MediaThumbnail } from '../../../domain/Media';
import { MatIconModule } from '@angular/material/icon';
import { CurrentContactState } from '../../../store/contacts.state';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { Section } from '../../../domain/Section';
import { MediaThumbnailAutocomplete } from '../../medias/media-thumbnail-autocomplete/media-thumbnail-autocomplete';
import { SectionService } from '../../../services/section-service';
import { FloatLabel, FloatLabelModule } from 'primeng/floatlabel';
import { MultiSelect, MultiSelectModule } from 'primeng/multiselect';
import { ContactService } from '../../../services/contact.service';

@Component({
  selector: 'app-edit-collaboration',
  imports: [
    MediaThumbnailAutocomplete,
    ReactiveFormsModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    RouterModule,
    MatIconModule,
    CommonModule,
    MatAutocompleteModule,
    FloatLabel,
    FormsModule,
    MultiSelect,
    MultiSelectModule,
    FloatLabelModule,
  ],
  templateUrl: './edit-collaboration.html',
  styleUrl: './edit-collaboration.scss'
})
export class EditCollaboration implements OnInit {
  currentContactName = '';
  currentContactId = '';
  editMode = false;

  currentMediaId: string = '';
  currentMediaName = "";

  allSections = signal<Section[]>([]);
  initialSelectedSections = signal<Section[]>([]);
  selectedSections: Section[] = [];

  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  collaborationForm = this.fb.group({
    media: [undefined as MediaThumbnail | undefined, Validators.required],
    sections: [[] as Section[], [Validators.required, Validators.minLength(1)]],
    email: [undefined as string | undefined, Validators.email]
  });
  private readonly snackBar = inject(MatSnackBar);
  private readonly collaborationService = inject(CollaborationService);
  private readonly sectionService = inject(SectionService);
  private readonly contactService = inject(ContactService);

  ngOnInit() {
    this.activatedRoute.data.subscribe(value => {
      this.editMode = value['mode'] === 'edit';
    })
    this.activatedRoute.params.subscribe((params) => {
      this.currentContactId = params['contactId'];
      this.currentMediaId = params['mediaId'];
      this.sectionService.getAllSections().subscribe((sections) => {
        console.log('Loaded sections => assign to allSections', sections);
        this.allSections.set(sections);
      });
      this.contactService.getContact(this.currentContactId).subscribe(contact => {
        this.currentContactName = contact.name;
      })
      if (this.editMode) {
        this.collaborationService.getCollaboration(this.currentContactId, this.currentMediaId!!).subscribe(
          collab => {
            console.log('Loaded collaboration', collab);
            if (collab) {
              const media: MediaThumbnail = {
                id: collab.mediaId,
                name: collab.mediaName,
              };
              this.initialSelectedSections.set(collab.sections);
              this.selectedSections = collab.sections;
              this.currentMediaName = media.name;
              this.collaborationForm.setValue({
                media,
                sections: collab.sections,
                email: collab.email
              });
            } else {
              this.snackBar.open('Collaboration introuvable', undefined, {duration: 4000, verticalPosition: 'top'});
              setTimeout(() => {
                this.returnToCollaborations();
              }, 4000);
            }
          },
          () => {
            this.snackBar.open('Collaboration introuvable', undefined, {duration: 4000, verticalPosition: 'top'});
            setTimeout(() => {
              this.returnToCollaborations();
            }, 4000);
          });
      }
    });
  }

  submit() {
    const formValue = this.collaborationForm.value;
    console.log('Form value', formValue);
    let mediaId: string;
    if (this.editMode) {
      mediaId = this.currentMediaId!;
    } else {
      mediaId = this.collaborationForm.value.media?.id!;
    }
    const sectionIds = formValue.sections?.map(section => section.id)
    if (!mediaId || !sectionIds || sectionIds.length === 0) {
      this.snackBar.open('Veuillez remplir tous les champs obligatoires', 'Fermer', {verticalPosition: 'top'});
      return;
    }
    const collaboration = {
      contactId: this.currentContactId,
      mediaId,
      sectionIds,
      email: formValue.email
    };
    if (this.editMode) {
      this.collaborationService.updateCollaboration(collaboration).subscribe({
        next: () => {
          this.snackBar.open('Collaboration mise à jour avec succès', '', {duration: 1000, verticalPosition: 'top'});
          setTimeout(() => {
            this.returnToCollaborations()
          }, 1000);
        },
        error: (err: Error) => {
          console.log('Error updating collaboration', err);
          this.snackBar.open(`Erreur lors de la mise à jour (${err.message})`, 'Fermer', {verticalPosition: 'top'})
            .onAction()
            .subscribe(() => this.returnToCollaborations());
        }
      });
    } else {
      this.collaborationService.createCollaboration(collaboration).subscribe(
        () => {
          this.snackBar.open('Collaboration créée avec succès', '', {duration: 1000, verticalPosition: 'top'});
          setTimeout(() => {
            this.returnToCollaborations()
          }, 1000);
        },
        (err: Error) => {
          console.log('Error creating collaboration', err);
          this.snackBar.open(`Erreur lors de la création (${err.message})`, 'Fermer', {verticalPosition: 'top'})
            .onAction()
            .subscribe(() => this.returnToCollaborations());
        }
      );
    }
  }

  private returnToCollaborations() {
    this.router.navigate(['/contacts', this.currentContactId, 'collaborations']).then();
  }
}
