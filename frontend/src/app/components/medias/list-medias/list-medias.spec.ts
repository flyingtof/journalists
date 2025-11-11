import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListMedias } from './list-medias';

describe('ListMedias', () => {
  let component: ListMedias;
  let fixture: ComponentFixture<ListMedias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListMedias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListMedias);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
