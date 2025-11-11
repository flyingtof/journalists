import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { MatTableDataSource, MatTableModule } from "@angular/material/table";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MediaCollaborations as MediaCollaborationsModel } from '../../../domain/MediaCollaborations';
import { Collaboration } from '../../../domain/Collaboration';
import { CollaborationService } from '../../../services/collaboration-service';

@Component({
  selector: 'app-media-collaborations',
  imports: [
    MatTableModule,
    MatProgressSpinnerModule,
    CommonModule,
    MatIconModule,
    RouterModule,
    MatButtonModule,
    MatTooltipModule
  ],
  templateUrl: './media-collaborations.html',
  styleUrl: './media-collaborations.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MediaCollaborations implements OnInit {
  displayedColumns = ['contactName', 'sections', 'email', 'actions'];
  dataSource = new MatTableDataSource<Collaboration>();
  isLoadingResults = false;
  errorMessage?: string;
  mediaId = signal('');
  mediaName = signal('');
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly collaborationService = inject(CollaborationService);

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      this.mediaId.set(params['id']);
    });
  }

  ngOnInit(): void {
    this.isLoadingResults = true;
    this.loadCollaborations();
  }

  sortSections(sections: { name: string }[]): string[] {
    return sections.map(s => s.name).sort((a, b) => a.localeCompare(b));
  }

  private loadCollaborations() {
    this.collaborationService.getMediaCollaborations(this.mediaId())
      .subscribe({
        next: (data: MediaCollaborationsModel) => {
          this.dataSource.data = data.collaborations;
          this.mediaName.set(data.media.name);
          this.isLoadingResults = false;
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors du chargement des collaborations';
          this.isLoadingResults = false;
        }
      });
  }
}
