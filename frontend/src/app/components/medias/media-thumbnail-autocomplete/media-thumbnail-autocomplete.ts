import { Component, ElementRef, inject, Input, OnInit, ViewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MediaThumbnail } from '../../../domain/Media';
import { CommonModule } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MediaService } from '../../../services/media-service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-media-thumbnail-autocomplete',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
  ],
  templateUrl: './media-thumbnail-autocomplete.html',
  styleUrl: './media-thumbnail-autocomplete.scss',
})
export class MediaThumbnailAutocomplete implements OnInit {

  @Input({required: false}) required: boolean = false;
  @Input({required: true}) parentFormGroup: FormGroup = new FormGroup({});
  filteredMediaThumbnails: MediaThumbnail[] = [];
  @Input() controlNameInParentForm: string = '';
  mediaThumbnails: MediaThumbnail[] = [];
  @ViewChild('mediaInput') mediaInput?: ElementRef<HTMLInputElement> = undefined;
  private readonly service = inject(MediaService)

  ngOnInit(): void {
    console.log('MediaThumbnailAutocomplete initialized with required=', this.required);
    this.service.getAllMedias().subscribe(
      medias => {
        console.log('Fetched medias:', medias);
        this.mediaThumbnails = medias;
        this.filteredMediaThumbnails = medias;
      }
    )
    if (this.required) {
      this.parentFormGroup.get(this.controlNameInParentForm)?.setValidators(Validators.required);
    }
  }

  displayFn(media: MediaThumbnail | null): string {
    return media ? media.name : '';
  }

  filter() {
    if (!this.mediaInput) {
      return;
    }
    const filterValue = this.mediaInput.nativeElement.value.toLowerCase();
    console.log('Filtering media thumbnails with value:', filterValue);
    this.filteredMediaThumbnails = this.mediaThumbnails.filter(o => o.name.toLowerCase().includes(filterValue));
  }

}
