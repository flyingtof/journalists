import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Contact } from '../domain/Contact';
import { Collaboration } from '../domain/Collaboration';
import {
  getContactsResponse,
  getMockCollaborations,
  mediaMap,
  mockCollaborationsMap,
  mockContactsMap,
  sectionsMap
} from './mock-data';
import { GetContactsQuery } from '../services/contact.service';
import { MediaCollaborations } from '../domain/MediaCollaborations';


@Injectable()
export class MockApiInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, httpHandler: HttpHandler): Observable<HttpEvent<any>> {

    // GET /sections/:id/contacts
    const sectionIdMatch = req.url.match(/\/sections\/([^\/]+)/);
    if (req.method === 'GET' && sectionIdMatch && req.url.endsWith('/contacts')) {
      const sectionId = sectionIdMatch[1];
      const contactsInSection = Array.from(mockContactsMap.values()).filter(contact => {
        const collaborations = mockCollaborationsMap.get(contact.id) || [];
        return collaborations.some(collab =>
          collab.sections.some(section => section.id === sectionId)
        );
      }).sort((a, b) => a.name.localeCompare(b.name));
      return of(new HttpResponse({status: 200, body: contactsInSection}));
    }

    // GET /contacts
    if (req.url.endsWith('/contacts') && req.method === 'GET') {
      console.log("MockApiInterceptor handling GET /contacts with url:", req.url);
      const query: GetContactsQuery = {
        pageSize: parseInt(req.params.get('pageSize')!, 10),
        pageIndex: parseInt(req.params.get('pageIndex')!, 10),
        sortField: req.params.get('sortField')!,
        sortDirection: req.params.get('sortDirection')!,
        sectionIds: req.params.getAll('sectionIds')
      }
      return getContactsResponse(query);
    }
    // POST /contacts
    if (req.url.endsWith('/contacts') && req.method === 'POST') {
      const newContact = req.body as Contact;
      mockContactsMap.set(newContact.id, newContact);
      return of(new HttpResponse({status: 201}));
    }
    // GET /contacts/:id
    const contactIdMatch = req.url.match(/\/contacts\/([^\/]+)$/);
    if (contactIdMatch && req.method === 'GET'){
      const contactId = contactIdMatch[1];
      const contact = mockContactsMap.get(contactId);
      if (!contact) {
        return of(new HttpResponse({status: 404}));
      }
      return of(new HttpResponse({status: 200, body: contact}));
    }

    // GET /contacts/:id/collaborations
    const collaborationsMatch = RegExp(/\/contacts\/([^\/]+)\/collaborations$/).exec(req.url);
    if (collaborationsMatch && req.method === 'GET') {
      const contactId = collaborationsMatch[1];
      const contactCollaborations = getMockCollaborations(contactId);
      console.log("mock contactCollaborations", contactCollaborations);
      return of(new HttpResponse({status: 200, body: contactCollaborations}));
    }

    // GET /medias
    if (req.url.endsWith('/medias') && req.method === 'GET') {
      const params = req.params;
      const pageSize = parseInt(params.get('pageSize')!, 10);
      const pageIndex = parseInt(params.get('pageIndex')!, 10);

      let medias = Array.from(mediaMap.values());
      const startIndex = pageIndex * pageSize;
      const pagedMedias = medias.slice(startIndex, startIndex + pageSize);
      return of(new HttpResponse({
        status: 200,
        body: {
          items: pagedMedias,
          totalCount: medias.length
        }
      }));
    }
    // GET /medias/all
    if (req.url.endsWith('/medias/all') && req.method === 'GET') {
      const medias = Array.from(mediaMap.values())
        .map(media => ({id: media.id, name: media.name})).sort((a, b) => {
          return a.name.localeCompare(b.name);
        });
      return of(new HttpResponse({status: 200, body: medias}));
    }

    // GET /sections
    if (req.method === 'GET' && req.url.endsWith('/sections')) {
      return of(new HttpResponse({
        status: 200,
        body: Array.from(sectionsMap.values())
      }));
    }

    // GET /sections/:id
    if (req.method === 'GET' && sectionIdMatch) {
      const sectionId = sectionIdMatch[1];
      const section = sectionsMap.get(sectionId);
      if (section) {
        return of(new HttpResponse({status: 200, body: section}));
      } else {
        return of(new HttpResponse({status: 404}));
      }
    }

    // POST /sections
    if (req.method === 'POST' && req.url.endsWith('/sections')) {
      const newSection = req.body;
      sectionsMap.set(newSection.id, newSection);
      return of(new HttpResponse({status: 201, body: newSection}));
    }

    // PUT /sections/:id
    if (req.method === 'PUT' && sectionIdMatch) {
      const sectionId = sectionIdMatch[1];
      const updatedSection = req.body;
      sectionsMap.set(sectionId, updatedSection);
      return of(new HttpResponse({status: 200, body: updatedSection}));
    }

    // GET /medias/:id
    const mediaIdMatch = req.url.match(/\/medias\/([^\/]+)$/);
    if (req.method === 'GET' && mediaIdMatch) {
      const mediaId = mediaIdMatch[1];
      const media = mediaMap.get(mediaId);
      if (media) {
        return of(new HttpResponse({status: 200, body: media}));
      } else {
        return of(new HttpResponse({status: 404}));
      }
    }

    // POST /medias
    if (req.method === 'POST' && req.url.endsWith('/medias')) {
      const newMedia = req.body;
      mediaMap.set(newMedia.id, newMedia);
      return of(new HttpResponse({status: 201, body: newMedia}));
    }

    // PUT /medias/:id
    if (req.method === 'PUT' && mediaIdMatch) {
      const mediaId = mediaIdMatch[1];
      const updatedMedia = req.body;
      mediaMap.set(mediaId, updatedMedia);
      return of(new HttpResponse({status: 200, body: updatedMedia}));
    }

    // GET, POST, PUT DELETE /contacts/:contactId/collaborations/media/:mediaId
    const contactMediaCollaborationMatch = req.url.match(/\/contacts\/([^\/]+)\/collaborations\/media\/([^\/]+)$/);
    if (contactMediaCollaborationMatch) {
      const contactId = contactMediaCollaborationMatch[1];
      const mediaId = contactMediaCollaborationMatch[2];

      // GET
      if (req.method === 'GET') {
        const collaborations = mockCollaborationsMap.get(contactId) || [];
        const collab = collaborations.find(c => c.mediaId === mediaId);
        if (collab) {
          return of(new HttpResponse({status: 200, body: collab}));
        } else {
          return of(new HttpResponse({status: 404}));
        }
      }

      // POST
      if (req.method === 'POST') {
        const response = this.createOrUpdateCollaboration(req, contactId, mediaId, false);
        console.log("MockApiInterceptor POST /contacts/:contactId/collaborations/media/:mediaId response:", response);
        return of(response);
      }

      // PUT
      if (req.method === 'PUT') {
        const response = this.createOrUpdateCollaboration(req, contactId, mediaId, true);
        console.log("MockApiInterceptor PUT /contacts/:contactId/collaborations/media/:mediaId response:", response);
        return of(response);
      }

      // DELETE
      if (req.method === 'DELETE') {
        return this.deleteCollaboration(contactId, mediaId);
      }
    }

    // GET /medias/:id/collaborations
    const mediaCollaborationsMatch = req.url.match(/\/medias\/([^\/]+)\/collaborations$/);
    if (mediaCollaborationsMatch && req.method === 'GET') {
      const mediaId = mediaCollaborationsMatch[1];
      const collaborations = Array.from(mockCollaborationsMap.values())
        .flat()
        .filter(c => c.mediaId === mediaId);
      return of(new HttpResponse<MediaCollaborations>({status: 200, body: {media: mediaMap.get(mediaId)!, collaborations}}));
    }

    // Pass through any requests not handled above
    return httpHandler.handle(req);
  }


  private createOrUpdateCollaboration(req: HttpRequest<any>, contactId: string, mediaId: string, shouldExists: boolean) {
    const dto = req.body as { sectionIds: string[], email: string | null | undefined };
    const contact = mockContactsMap.get(contactId);
    const media = mediaMap.get(mediaId);
    if (!contact || !media) {
      return new HttpResponse({status: 400, statusText: 'Contact ou média introuvable'});
    }
    const collaboration: Collaboration = {
      contactId,
      mediaId,
      mediaName: media.name,
      mediaType: media.type,
      contactName: contact.name,
      sections: dto.sectionIds.map(id => sectionsMap.get(id)!),
      email: dto.email
    };
    const collaborations = mockCollaborationsMap.get(contactId) || [];
    const idx = collaborations.findIndex(c => c.mediaId === mediaId);
    if (shouldExists && idx !== -1) {
      collaborations[idx] = collaboration;
      mockCollaborationsMap.set(contactId, collaborations);
      return new HttpResponse({status: 200});
    } else if (!shouldExists && idx === -1) {
      collaborations.push(collaboration);
      mockCollaborationsMap.set(contactId, collaborations);
      return new HttpResponse({status: 201});
    } else {
      console.log("Conflict in collaboration creation/update");
      const statusText = shouldExists ? 'Collaboration does not exist' : 'Collaboration already exists';
      throw new Error(statusText);
    }
  }

  private deleteCollaboration(contactId: string, mediaId: string) {
    const collaborations = mockCollaborationsMap.get(contactId) || [];
    const idx = collaborations.findIndex(c => c.mediaId === mediaId);
    if (idx !== -1) {
      collaborations.splice(idx, 1);
      mockCollaborationsMap.set(contactId, collaborations);
      return of(new HttpResponse({status: 200}));
    } else {
      return of(new HttpResponse({status: 404}));
    }
  }

}
