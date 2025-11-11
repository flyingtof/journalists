import { Section } from './Section';

export interface Collaboration {
  mediaId: string;
  contactId: string;
  mediaName: string;
  mediaType: string;
  contactName: string;
  sections: Section[];
  email: string | null | undefined;
}
