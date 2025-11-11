import { Contact } from '../domain/Contact';
import { Observable, of } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { GetContactsQuery, GetContactsResponse } from '../services/contact.service';
import { Media } from '../domain/Media';
import { ContactCollaborations } from '../domain/ContactCollaborations';
import { Collaboration } from '../domain/Collaboration';
import { Section } from '../domain/Section';

function generateUniqueNames(count: number): string[] {
  const prenoms = [
    'Jean', 'Marie', 'Paul', 'Sophie', 'Luc', 'Claire', 'Pierre', 'Julie', 'Marc', 'Laura',
    'Antoine', 'Camille', 'Hugo', 'Emma', 'Louis', 'Chloé', 'Nicolas', 'Léa', 'Julien', 'Manon',
    'Alexandre', 'Sarah', 'Thomas', 'Elise', 'Mathieu', 'Anaïs', 'Vincent', 'Nathalie', 'David', 'Isabelle',
    'Olivier', 'Amandine', 'Romain', 'Charlotte', 'Guillaume', 'Marine', 'Benoît', 'Aurélie', 'Maxime', 'Caroline'
  ];
  const noms = [
    'Dupont', 'Curie', 'Martineau', 'Durand', 'Lefebvre', 'Moreau', 'Girard', 'Lambert', 'Roux', 'Faure',
    'Bernardin', 'Gauthier', 'Perrin', 'Blanc', 'Muller', 'Henriau', 'Renaud', 'Collet', 'Barbier', 'Benard',
    'Marchand', 'Picard', 'Leclerc', 'Renard', 'Gros', 'Chevalier', 'Lemoine', 'Robin', 'Masson',
    'Garnier', 'Cheval', 'Texier', 'Morin', 'Guichard', 'Rolland', 'Boucher', 'Vidal', 'Michaud'
  ];
  const combinations: string[] = [];
  for (const prenom of prenoms) {
    for (const nom of noms) {
      combinations.push(`${nom} ${prenom} `);
    }
  }
  return combinations.sort(() => Math.random() - 0.5).slice(0, count);
}

export const mockContactsMap = new Map<string, Contact>(
  generateUniqueNames(100)
    .map((name, i) => ({
      id: (i + 1).toString(),
      name
    })).map(contact => [contact.id, contact])
);
const mockMedias: Media[] = [
  {id: '1', name: 'Le Monde', type: 'Journal'},
  {id: '2', name: 'Le Figaro', type: 'Journal'},
  {id: '3', name: 'Libération', type: 'Journal'},
  {id: '4', name: 'Les Echos', type: 'Journal'},
  {id: '5', name: 'L’Obs', type: 'Magazine'},
  {id: '6', name: 'Le Parisien', type: 'Journal'},
  {id: '7', name: 'France Inter', type: 'Radio'},
  {id: '8', name: 'France Info', type: 'Radio'},
  {id: '9', name: 'Europe 1', type: 'Radio'},
  {id: '10', name: 'RTL', type: 'Radio'},
  {id: '11', name: 'BFM TV', type: 'Télévision'},
  {id: '12', name: 'TF1', type: 'Télévision'},
  {id: '13', name: 'France 2', type: 'Télévision'},
  {id: '14', name: 'France 3', type: 'Télévision'},
  {id: '15', name: 'M6', type: 'Télévision'},
  {id: '16', name: 'RMC', type: 'Radio'},
  {id: '17', name: 'L’Express', type: 'Magazine'},
  {id: '18', name: 'Mediapart', type: 'Pure Player'},
  {id: '19', name: 'Courrier International', type: 'Magazine'},
  {id: '20', name: '20 Minutes', type: 'Journal'}
];
export const mediaMap = new Map<string, Media>(mockMedias.map(media => [media.id, media]));
const mockSections: Section[] = [
  {id: '1', name: 'Mode de vie'},
  {id: '2', name: 'Santé'},
  {id: '3', name: 'Ecologie'},
  {id: '4', name: 'Jardinage'},
  {id: '5', name: 'Animaux'},
  {id: '6', name: 'Cuisine'},
  {id: '7', name: 'Politique'},
  {id: '8', name: 'Economie'},
  {id: '9', name: 'Science'},
]
export const sectionsMap = new Map<string, Section>(mockSections.map(section => [section.id, section]));

function getContactsList(sectionIds: string[] | null) {
  if (sectionIds && sectionIds.length > 0) {
    return Array.from(mockContactsMap.values()).filter(contact => {
      const collaborations = mockCollaborationsMap.get(contact.id) || [];
      return collaborations.some(collab =>
        collab.sections.some(section => sectionIds.includes(section.id))
      );
    });
  }
  return Array.from(mockContactsMap.values());
}

function compareNumbers(sortDirection: string, bValue: any, aValue: any) {
  return sortDirection === 'desc'
    ? (bValue > aValue ? 1 : bValue < aValue ? -1 : 0)
    : (aValue > bValue ? 1 : aValue < bValue ? -1 : 0);
}

function compareStrings(sortDirection: string, bValue: string, aValue: string) {
  return sortDirection === 'desc'
    ? bValue.localeCompare(aValue)
    : aValue.localeCompare(bValue);
}

export function getContactsResponse(query: GetContactsQuery):
  Observable<HttpResponse<GetContactsResponse>> {
  const {pageSize, pageIndex, sortField, sortDirection, sectionIds} = query
  console.log('MockApiInterceptor handling /contacts request with pageSize:',
    pageSize, 'pageIndex:', pageIndex, 'sortField:', sortField, 'sortDirection:', sortDirection);
  const startIndex = pageIndex * pageSize
  let contactsList = getContactsList(sectionIds);

  // Tri
  if (sortField) {
    contactsList = contactsList.slice().sort((a, b) => {
      const aValue = (a as any)[sortField];
      const bValue = (b as any)[sortField];
      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return 1;
      if (bValue == null) return -1;
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return compareStrings(sortDirection, bValue, aValue);
      }
      return compareNumbers(sortDirection, bValue, aValue);
    });
  }

  const pagedContacts = contactsList.slice(startIndex, startIndex + pageSize);
  return of(new HttpResponse({status: 200, body: {items: pagedContacts, totalCount: contactsList.length}}));
}

function generateMockCollaborationsForContacts(): Map<string, Collaboration[]> {
  const collaborationsMap = new Map<string, Collaboration[]>();
  getContactsList([]).forEach(contact => {
    const nbMedias = Math.floor(Math.random() * 6); // 0 à 5 médias
    const selectedMediaIds = mockMedias
      .map(media => media.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, nbMedias);
    const medias = selectedMediaIds.map(id => mediaMap.get(id)!);
    const collaborations: Collaboration[] = medias.map(media => {
      const nbSections = Math.floor(Math.random() * 4) + 1; // 1 à 3 rubriques
      const sections = mockSections.slice(0).sort(() => Math.random() - 0.5).slice(0, nbSections);
      const contactNameMail = contact.name.trim().toLowerCase().replace(/ /g, '.');
      const mediaNameMail = media.name.toLowerCase().replace(/ /g, '-');
      const mail = `${contactNameMail}@${mediaNameMail}.fr`;
      return {
        mediaId: media.id,
        contactId: contact.id,
        mediaName: media.name,
        mediaType: media.type,
        contactName: contact.name,
        sections: sections,
        email: mail
      };
    });
    collaborationsMap.set(contact.id, collaborations);
  });
  return collaborationsMap;
}

export const mockCollaborationsMap: Map<string, Collaboration[]> = generateMockCollaborationsForContacts();

export function getMockCollaborations(contactId: string): ContactCollaborations {
  return {
    contact: mockContactsMap.get(contactId)!,
    collaborations: mockCollaborationsMap.get(contactId) || []
  };
}


/**
 * Paginate the data (client-side). If you're using server-side pagination,
 * this would be replaced by requesting the appropriate data from the server.
 */
/*
  private getPagedData(data: ListContactsTableItem[]): ListContactsTableItem[] {
    if (this.paginator) {
      const startIndex = this.paginator.pageIndex * this.paginator.pageSize;
      return data.splice(startIndex, this.paginator.pageSize);
    } else {
      return data;
    }
  }
*/

/**
 * Sort the data (client-side). If you're using server-side sorting,
 * this would be replaced by requesting the appropriate data from the server.
 */
/*
  private getSortedData(data: ListContactsTableItem[]): ListContactsTableItem[] {
    if (!this.sort || !this.sort.active || this.sort.direction === '') {
      return data;
    }

    return data.sort((a, b) => {
      const isAsc = this.sort?.direction === 'asc';
      switch (this.sort?.active) {
        case 'name': return compare(a.name, b.name, isAsc);
        case 'id': return compare(+a.id, +b.id, isAsc);
        default: return 0;
      }
    });
  }
*/
/** Simple sort comparator for example ID/Name columns (for client-side sorting). */
/*
function compare(a: string | number, b: string | number, isAsc: boolean): number {
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}
*/
