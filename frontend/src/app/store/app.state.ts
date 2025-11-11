import { CurrentContactState, ListContactsPaginationState } from './contacts.state';

export interface AppState {
  listContactsPagination: ListContactsPaginationState;
  currentContact: CurrentContactState;
}
