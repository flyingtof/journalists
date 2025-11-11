import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { Contact } from '../../../domain/Contact';
import { ContactService } from '../../../services/contact.service';
import { MatList, MatListItem } from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section-journalists',
  templateUrl: './section-journalists.html',
  imports: [
    CommonModule,
    MatList,
    MatListItem,
    MatIcon,
    MatProgressSpinner
  ],
  styleUrls: ['./section-journalists.scss']
})
export class SectionJournalists implements OnInit {
  journalists$!: Observable<Contact[]>;

  constructor(
    private route: ActivatedRoute,
    private contactService: ContactService
  ) {}

  ngOnInit(): void {
    const sectionId = this.route.snapshot.paramMap.get('id');
    if (sectionId) {
      this.journalists$ = this.contactService.getContactsBySection(sectionId);
    }
  }
}
