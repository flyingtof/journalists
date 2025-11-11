import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaThumbnailAutocomplete } from './media-thumbnail-autocomplete';

describe('MediaThumbnailAutocomplete', () => {
  let component: MediaThumbnailAutocomplete;
  let fixture: ComponentFixture<MediaThumbnailAutocomplete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaThumbnailAutocomplete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaThumbnailAutocomplete);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
