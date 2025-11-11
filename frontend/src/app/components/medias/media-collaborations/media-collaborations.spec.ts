import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaCollaborations } from './media-collaborations';

describe('MediaCollaborations', () => {
  let component: MediaCollaborations;
  let fixture: ComponentFixture<MediaCollaborations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaCollaborations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaCollaborations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
