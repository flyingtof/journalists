import { Contact } from './Contact';
import { Collaboration } from './Collaboration';

export interface ContactCollaborations {
  contact: Contact;
  collaborations: Collaboration[];
}
