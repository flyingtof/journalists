import { Component, inject, signal, Signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { Section } from '../../../domain/Section';
import { CommonModule } from '@angular/common';
import { SectionService } from '../../../services/section-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sections-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButton, MatIcon, RouterModule],
  templateUrl: './sections-list.html',
  styleUrl: './sections-list.scss'
})
export class SectionsList {
  private readonly service = inject(SectionService);
  sections: Signal<Section[]> = signal([]);
  displayedColumns: string[] = ['name', 'actions'];
  constructor() {
    this.sections = toSignal(this.service.getAllSections(), { initialValue: [] });
  }
}
