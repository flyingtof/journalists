import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { Collaboration } from '../domain/Collaboration';
import { ContactCollaborations } from '../domain/ContactCollaborations';
import { MediaCollaborations } from '../domain/MediaCollaborations';

export interface CreateCollaborationDto {
  contactId: string;
  mediaId: string;
  sectionIds: string[];
  email: string | null | undefined;
}

@Injectable({
  providedIn: 'root'
})
export class CollaborationService {
  private readonly apiUrl = environment.apiUrl;
  private readonly http = inject(HttpClient);

  getContactCollaborations(contactId: string): Observable<ContactCollaborations> {
    return this.http.get<ContactCollaborations>(this.getContactCollaborationsUrl(contactId));
  }

  getCollaboration(contactId: string, mediaId: string): Observable<Collaboration> {
    return this.http.get<Collaboration>(this.getContactCollaborationUrl(contactId, mediaId));
  }

  getMediaCollaborations(mediaId: string): Observable<MediaCollaborations> {
    return this.http.get<MediaCollaborations>(this.getMediaCollaborationsUrl(mediaId));
  }

  createCollaboration(dto: CreateCollaborationDto): Observable<void> {
    return this.http.post<HttpResponse<any>>(this.getContactCollaborationUrl(dto.contactId, dto.mediaId), {
      sectionIds: dto.sectionIds,
      email: dto.email
    }).pipe(
      map((response) => {
        console.log("Create collaboration raw response:", response);
        return response;
      }),
      map((response) => {
        console.log("Create collaboration response:", response);
        if (!response) {
          console.log("Empty response from server");
          return;
        }
        if (response.status === 201) {
          return;
        } else {
          throw new Error(`Failed to create collaboration, status code: ${response.status}`, {cause: response.statusText});
        }
      })
    );
  }


  updateCollaboration(collaboration: {
    contactId: string;
    mediaId: string;
    sectionIds: string[];
    email: string | undefined | null
  }) {
    return this.http.put<HttpResponse<any>>(this.getContactCollaborationUrl(collaboration.contactId, collaboration.mediaId), collaboration)
      .pipe(
        map((response) => {
            console.log("Update collaboration response:", response);
            if (!response) {
              console.log("Empty response from server");
              return;
            }
            switch (response.status) {
              case 200 | 204: {
                return;
              }
              case 404: {
                throw new Error('L\'association entre ce contact et ce media n\'existe pas (ou plus)');
              }
              case 400: {
                throw new Error('Bad request');
              }
              case 409: {
                throw new Error('Le contact est déjà associé à ce media');
              }
              case 500: {
                throw new Error('Server error');
              }
              default: {
                throw new Error(`Unexpected error, status code: ${response.status}`);
              }
            }
          }
        )
      );
  }

  deleteCollaboration(contactId: string, mediaId: string) {
    return this.http.delete<HttpResponse<any>>(this.getContactCollaborationUrl(contactId, mediaId))
      .pipe(
        map((response) => {
          console.log("Delete collaboration response:", response);
          if (!response) {
            console.log("Empty response from server");
            return;
          }
          switch (response.status) {
            case 200 | 204: {
              return;
            }
            case 404: {
              throw new Error('L\'association entre ce contact et ce media n\'existe pas (ou plus)');
            }
            case 400: {
              throw new Error('Bad request');
            }
            case 500: {
              throw new Error('Server error');
            }
            default: {
              throw new Error(`Unexpected error, status code: ${response.status}`);
            }
          }
        })
      );
  }

  private getContactCollaborationUrl(contactId: string, mediaId: string) {
    return `${this.getContactCollaborationsUrl(contactId)}/media/${mediaId}`;
  }

  private getContactCollaborationsUrl(contactId: string) {
    return `${this.apiUrl}/contacts/${contactId}/collaborations`;
  }

  private getMediaCollaborationsUrl(mediaId: string) {
    return `${this.apiUrl}/medias/${mediaId}/collaborations`;
  }

}

