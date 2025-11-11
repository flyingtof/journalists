import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCollaboration } from './edit-collaboration';

describe('NewCollaboration', () => {
  let component: EditCollaboration;
  let fixture: ComponentFixture<EditCollaboration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditCollaboration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditCollaboration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
