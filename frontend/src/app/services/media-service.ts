import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { Media, MediaThumbnail } from '../domain/Media';

export interface GetMediasResponse {
  items: Media[];
  totalCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class MediaService {
  private readonly apiUrl = environment.apiUrl
  private readonly http = inject(HttpClient)

  getMedias(pageSize: number, pageIndex: number): Observable<GetMediasResponse> {
    return this.http.get<GetMediasResponse>(`${this.apiUrl}/medias`, {
      params: {
        pageSize: pageSize,
        pageIndex: pageIndex
      }
    });
  }
  getAllMedias(): Observable<MediaThumbnail[]> {
    return this.http.get<MediaThumbnail[]>(`${this.apiUrl}/medias/all`);
  }
  getMediaById(id: string): Observable<Media> {
    return this.http.get<Media>(`${this.apiUrl}/medias/${id}`);
  }

  createMedia(media: Media): Observable<Media> {
    return this.http.post<Media>(`${this.apiUrl}/medias`, media);
  }

  updateMedia(media: Media): Observable<Media> {
    return this.http.put<Media>(`${this.apiUrl}/medias/${media.id}`, media);
  }
}
