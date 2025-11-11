import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactCollaborations } from './contact-collaborations';

describe('ContactCollaborations', () => {
  let component: ContactCollaborations;
  let fixture: ComponentFixture<ContactCollaborations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactCollaborations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactCollaborations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
