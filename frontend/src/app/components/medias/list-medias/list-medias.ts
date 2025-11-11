import { Component, inject, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { Media } from '../../../domain/Media';
import { MediaService } from '../../../services/media-service';
import { MatButton } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-list-medias',
  imports: [MatTableModule, MatPaginatorModule, CommonModule, MatButton, MatIconModule, RouterModule],
  templateUrl: './list-medias.html',
  styleUrl: './list-medias.scss'
})
export class ListMedias implements OnInit {
  displayedColumns = ['name', 'type', 'actions'];
  medias = signal<Media[]>([]);
  totalCount = signal(0);
  pageSize = signal(10);
  pageIndex = signal(0);

  private readonly service = inject(MediaService);

  ngOnInit() {
    this.loadMedias();
  }

  onPageChange(event: PageEvent) {
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);
    this.loadMedias();
  }

  loadMedias() {
    this.service.getMedias(this.pageSize(), this.pageIndex())
      .subscribe({
        next: (response) => {
          this.medias.set(response.items);
          this.totalCount.set(response.totalCount);
        },
        error: (e) => {
          console.error("Error fetching medias", e);
          // Gérer l'erreur de manière appropriée
        }
      });
  }
}
