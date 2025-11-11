import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogRef } from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CollaborationService } from '../../../../services/collaboration-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Section } from '../../../../domain/Section';

interface DialogData {
  mediaName: string;
  mediaId: string;
  contactName: string;
  contactId: string;
  sections: Section[];
}


@Component({
  selector: 'app-delete-collaboration',
  imports: [
    MatDialogContent,
    MatDialogActions,
    MatButton,
    MatIcon,
  ],
  templateUrl: './delete-collaboration-dialog.html',
  styleUrl: './delete-collaboration-dialog.scss'
})
export class DeleteCollaborationDialog {

  readonly dialogRef = inject(MatDialogRef<DeleteCollaborationDialog>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  private readonly collaborationService = inject(CollaborationService);
  private readonly snackBar = inject(MatSnackBar);

  // noinspection JSUnusedGlobalSymbols
  onNoClick(): void {
    this.notifyDeletionCanceled();
  }

  delete() {
    const collaborationDescription = `Collaboration on "${this.data.mediaName}" for ${this.data.contactName}`;
    this.collaborationService.deleteCollaboration(this.data.contactId, this.data.mediaId)
      .subscribe({
        next: () => {
          this.snackBar.open(
            `${collaborationDescription} deleted`,
            'OK',
            {duration: 5000, verticalPosition: 'top'});
          this.notifyDeletionConfirmed();
        },
        error: (err) => {
          this.snackBar.open(
            `${collaborationDescription} could not be deleted: ${err.message}`,
            'OK',
            {duration: 5000, verticalPosition: 'top'});
          this.notifyDeletionCanceled();
        }
      });
  }

  notifyDeletionCanceled() {
    this.dialogRef.close(false);
  }

  private notifyDeletionConfirmed() {
    this.dialogRef.close(true);
  }
}
