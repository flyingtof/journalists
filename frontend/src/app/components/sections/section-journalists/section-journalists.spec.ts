import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SectionJournalists } from './section-journalists';
import { of } from 'rxjs';

class MockJournalistsService {
  getJournalistsBySection(sectionId: number) {
    return of([{ id: 1, name: 'Jean Dupont' }]);
  }
}

describe('SectionJournalistsComponent', () => {
  let component: SectionJournalists;
  let fixture: ComponentFixture<SectionJournalists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SectionJournalists],
      providers: [{ provide: JournalistsService, useClass: MockJournalistsService }]
    }).compileComponents();
    fixture = TestBed.createComponent(SectionJournalists);
    component = fixture.componentInstance;
    component.section = { id: 1, name: 'Culture' } as SectionDTO;
    fixture.detectChanges();
  });

  it('devrait afficher le nom du journaliste', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Jean Dupont');
  });
});
import { Component, Input, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { JournalistsService } from '../../services/journalists.service';
import { JournalistDTO } from '../../domain/journalist.dto';
import { SectionDTO } from '../../domain/section.dto';

@Component({
  selector: 'app-section-journalists',
  templateUrl: './section-journalists.html',
  styleUrls: ['./section-journalists.scss']
})
export class SectionJournalistsComponent implements OnInit {
  @Input() section!: SectionDTO;
  journalists$!: Observable<JournalistDTO[]>;

  constructor(private journalistsService: JournalistsService) {}

  ngOnInit(): void {
    if (this.section) {
      this.journalists$ = this.journalistsService.getJournalistsBySection(this.section.id);
    }
  }
}

