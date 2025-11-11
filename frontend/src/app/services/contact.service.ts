import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { map, Observable } from 'rxjs';
import { Contact } from '../domain/Contact';

export interface GetContactsQuery {
  pageSize: number;
  pageIndex: number;
  sortField: string;
  sortDirection: string;
  sectionIds: string[] | null;
}

export interface GetContactsResponse {
  items: Contact[];
  totalCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private readonly apiUrl = environment.apiUrl
  private readonly http = inject(HttpClient)

  getContacts(contactsQuery: GetContactsQuery): Observable<GetContactsResponse> {
    const resourceUrl = `${this.apiUrl}/contacts`;
    const params = {
      ...contactsQuery,
      sectionIds: contactsQuery.sectionIds ?? []
    }
    return this.http.get<GetContactsResponse>(resourceUrl, {params})
      .pipe(
        map(response => {
          console.log("Raw response from API:", response);
          return response
        })
      );
  }

  createContact(contact: Partial<{
    name: string | null;
    email: string | null;
  }>): Observable<void> {
    const resourceUrl = `${this.apiUrl}/contacts`;
    const contactPayload = {
      id: crypto.randomUUID(),
      name: contact.name!,
      email: contact.email!
    };
    return this.http.post<void>(resourceUrl, contactPayload);
  }

  getContact(contactId: string): Observable<Contact> {
    const resourceUrl = `${this.apiUrl}/contacts/${contactId}`;
    return this.http.get<Contact>(resourceUrl);
  }

  getContactsBySection(sectionId: string): Observable<Contact[]> {
    const resourceUrl = `${this.apiUrl}/sections/${sectionId}/contacts`;
    return this.http.get<Contact[]>(resourceUrl);
  }
}
