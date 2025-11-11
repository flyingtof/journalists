import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Section } from '../domain/Section';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SectionService {

  private readonly http: HttpClient = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl


  getAllSections(): Observable<Section[]> {
    const resourceUrl = `${this.apiUrl}/sections`;
    return this.http.get<Section[]>(resourceUrl);
  }

  createSection(section: Section): Observable<Section> {
    const resourceUrl = `${this.apiUrl}/sections`;
    return this.http.post<Section>(resourceUrl, section);
  }

  updateSection(section: Section): Observable<Section> {
    const resourceUrl = `${this.apiUrl}/sections/${section.id}`;
    return this.http.put<Section>(resourceUrl, section);
  }

  getSectionById(id: string): Observable<Section> {
    const resourceUrl = `${this.apiUrl}/sections/${id}`;
    return this.http.get<Section>(resourceUrl);
  }

}
