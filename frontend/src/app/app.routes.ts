import { Routes } from '@angular/router';
import { NewContact } from './components/contacts/new-contact/new-contact';
import { ContactCollaborations } from './components/contacts/contact-collaborations/contact-collaborations';
import { ListMedias } from './components/medias/list-medias/list-medias';
import { EditCollaboration } from './components/collaborations/edit-collaboration/edit-collaboration';
import { ListContacts } from './components/contacts/list-contacts/list-contacts';
import { currentContactResolver } from './store/contacts.state';
import { SectionsList } from './components/sections/sections-list/sections-list';
import { EditSection } from './components/sections/edit-section/edit-section';
import { EditMedia } from './components/medias/edit-media/edit-media';
import { MediaCollaborations } from './components/medias/media-collaborations/media-collaborations';
import { SectionJournalists } from './components/sections/section-journalists/section-journalists';

export const routes: Routes = [
  {path: 'contacts', component: ListContacts},
  {path: 'contacts/add', component: NewContact},
  {path: 'contacts/:id/collaborations', component: ContactCollaborations},
  {
    path: 'contacts/:contactId/collaborations/new', component: EditCollaboration, resolve: {
      currentContact: currentContactResolver,
      mode: () => 'new',
    }
  },
  {
    path: 'contacts/:contactId/collaborations/:mediaId/edit', component: EditCollaboration, resolve: {
      currentContact: currentContactResolver,
      mode: () => 'edit'
    }
  },
  {path: 'medias', component: ListMedias},
  {path: 'medias/add', component: EditMedia},
  {path: 'medias/:id/edit', component: EditMedia},
  {path: 'medias/:id/collaborations', component: MediaCollaborations},
  {
    path: 'medias/:mediaId/collaborations/:contactId/edit',
    redirectTo: 'contacts/:contactId/collaborations/:mediaId/edit'
  },
  {path: 'sections', component: SectionsList},
  {path: 'sections/add', component: EditSection},
  {path: 'sections/:id/edit', component: EditSection},
  {path: 'sections/:id/contacts', component: SectionJournalists},
];
