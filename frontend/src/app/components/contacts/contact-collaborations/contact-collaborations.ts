import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { MatTableDataSource, MatTableModule } from "@angular/material/table";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Contact } from '../../../domain/Contact';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { setCurrentContact } from '../../../store/contacts.state';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/app.state';
import { Section } from '../../../domain/Section';
import { CollaborationService } from '../../../services/collaboration-service';
import { MatDialog } from '@angular/material/dialog';
import { DeleteCollaborationDialog } from './delete-collaboration/delete-collaboration-dialog';
import { Collaboration } from '../../../domain/Collaboration';

@Component({
  selector: 'app-contact-collaborations',
  imports: [MatTableModule,
    MatProgressSpinnerModule,
    CommonModule,
    MatIconModule,
    RouterModule,
    MatButtonModule,
    MatTooltipModule],
  templateUrl: './contact-collaborations.html',
  styleUrl: './contact-collaborations.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactCollaborations implements OnInit {
  displayedColumns = ['mediaName', 'sections', 'email', 'actions']
  dataSource = new MatTableDataSource<Collaboration>();
  isLoadingResults = false;
  errorMessage?: string;
  contact?: Contact
  userId = signal('');
  readonly deleteDialog: MatDialog = inject(MatDialog);
  private readonly collaborationService = inject(CollaborationService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly store = inject<Store<AppState>>(Store);

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      this.userId.set(params['id']);
    });
  }

  ngOnInit(): void {
    this.isLoadingResults = true;
    this.loadCollaborations();
  }

  sortSections(sections: Section[]): string[] {
    return sections
      .map(section => section.name)
      .sort((a, b) => a.localeCompare(b));
  }

  openDeleteDialog(collaboration: Collaboration) {
    const dialogRef = this.deleteDialog.open(DeleteCollaborationDialog, {
      width: 'auto',
      data: {
        ...collaboration,
        contactName: this.contact?.name || '',
      }
    })
    dialogRef.afterClosed().subscribe((deleted: boolean) => {
      if (deleted) {
        console.log('Collaboration was deleted')
        this.loadCollaborations()
      } else {
        console.log('Collaboration was not deleted')
      }
    });

  }

  private loadCollaborations() {
    this.collaborationService.getContactCollaborations(this.userId())
      .subscribe(data => {
        this.dataSource.data = data.collaborations;
        this.contact = data.contact;
        // Update the current contact in the store
        const currentContact = {name: this.contact?.name};
        console.log("Update the current contact in the store:", currentContact);
        this.store.dispatch(setCurrentContact(currentContact));
        this.isLoadingResults = false;
      })
  }
}
