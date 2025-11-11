import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteCollaborationDialog } from './delete-collaboration-dialog';

describe('DeleteCollaboration', () => {
  let component: DeleteCollaborationDialog;
  let fixture: ComponentFixture<DeleteCollaborationDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteCollaborationDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteCollaborationDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
