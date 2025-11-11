import { Component, inject, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule, Sort, SortDirection } from '@angular/material/sort';
import { take } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../../services/contact.service';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/app.state';
import { MatIcon } from '@angular/material/icon';
import { selectListContactsPagination, setPagination } from '../../../store/contacts.state';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltip } from '@angular/material/tooltip';
import { MultiSelectModule } from 'primeng/multiselect';
import { SectionService } from '../../../services/section-service';
import { Section } from '../../../domain/Section';
import { FloatLabelModule } from 'primeng/floatlabel';
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-list-contacts',
  styleUrls: ['list-contacts.scss'],
  templateUrl: 'list-contacts.html',
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatProgressSpinnerModule,
    RouterModule,
    MatIcon,
    MatButtonModule,
    MatSlideToggleModule,
    MatTooltip,
    FormsModule,
    MultiSelectModule,
    FloatLabelModule,
  ]
})
export class ListContacts implements OnInit {
  displayedColumns = ['name'];
  resultsLength = signal(0);
  pageSize = signal(0);
  pageIndex = signal(0);
  isLoadingResults = signal(true);
  sortField = signal('');
  sortDirection = signal('' as SortDirection);
  dataSource = signal<any[]>([]);
  errorMessage = signal<string | undefined>(undefined);
  showFilterDialog = signal(false);
  availableSections: Section[] = [];
  selectedSections: Section[] = [];
  private readonly store = inject<Store<AppState>>(Store);
  private readonly contactService = inject(ContactService);
  private readonly sectionService = inject(SectionService);
  private readonly snackBar = inject(MatSnackBar);


  public get filterDisabled(): boolean {
    return this.selectedSections.length === 0;
  }

  ngOnInit() {
    // Initialisation unique des paramètres depuis le store
    this.store.select(selectListContactsPagination)
      .pipe(take(1))
      .subscribe(pagination => {
        this.sortField.set(pagination.sortField)
        this.sortDirection.set(pagination.sortDirection)
        this.pageIndex.set(pagination.pageIndex);
        this.pageSize.set(pagination.pageSize);
        this.loadData();
      });
    this.sectionService.getAllSections().subscribe(value => {
      this.availableSections = value;
    })
  }

  onPageChange($event: PageEvent) {
    this.pageSize.set($event.pageSize);
    this.pageIndex.set($event.pageIndex);
    this.loadData();
  }

  onSortChange($event: Sort) {
    this.sortField.set($event.active);
    this.sortDirection.set($event.direction);
    this.loadData();
  }

  toggleFilterDialog() {
    this.showFilterDialog.set(!this.showFilterDialog())
  }

  applyFilter() {
    this.loadData();
  }

  resetFilter() {
    this.selectedSections = [];
  }

  private loadData() {
    this.isLoadingResults.set(true);
    this.contactService.getContacts({
      pageSize: this.pageSize(),
      pageIndex: this.pageIndex(),
      sortField: this.sortField(),
      sortDirection: this.sortDirection(),
      sectionIds: this.selectedSections.map(s => s.id)
    }).subscribe(data => {
      this.isLoadingResults.set(false)
      this.dataSource.set(data.items);
      this.resultsLength.set(data.totalCount);
      this.store.dispatch(setPagination({
        pageIndex: this.pageIndex(),
        pageSize: this.pageSize(),
        sortField: this.sortField(),
        sortDirection: this.sortDirection()
      }));
      this.snackBar.open('Liste chargée', '', {duration: 1000, verticalPosition: 'top'});
    });
  }
}
