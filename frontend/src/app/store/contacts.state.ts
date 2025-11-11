import { createAction, createReducer, on, props, Store } from '@ngrx/store';
import { AppState } from './app.state';
import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { take } from 'rxjs';

type SortDirection = '' | 'asc' | 'desc';

// State
export interface ListContactsPaginationState {
  pageIndex: number;
  pageSize: number;
  sortField: string;
  sortDirection: SortDirection;
}

export interface CurrentContactState {
  name: string;
}

// Actions
export const setPagination = createAction('[Pagination] Set Pagination', props<ListContactsPaginationState>());
export const setCurrentContact = createAction('[User] Set Current User', props<CurrentContactState>());


// Reducer
export const listContactInitialState: ListContactsPaginationState = {
  pageIndex: 0,
  pageSize: 10,
  sortField: '',
  sortDirection: ''
};
export const listContactsPaginationReducer = createReducer(
  listContactInitialState,
  on(setPagination, (state, {pageIndex, pageSize, sortField, sortDirection}) => ({
    ...state,
    pageIndex,
    pageSize,
    sortField,
    sortDirection
  })),
);
export const currentContactInitialState = {name: ''};
export const currentContactReducer = createReducer(
  currentContactInitialState,
  on(setCurrentContact, (state, {name}) => ({
    ...state,
    name
  })),
);

// Selectors
export const selectListContactsPagination = (state: AppState) => state.listContactsPagination;
export const selectCurrentContact = (state: AppState) => {
  console.log("Selecting currentContact from state:", state);
  return state.currentContact;
};


// Resolvers (if needed)
export const currentContactResolver: ResolveFn<CurrentContactState> = (_route: ActivatedRouteSnapshot, _state: RouterStateSnapshot) =>{
   const store = inject<Store<AppState>>(Store);
   return store.select(selectCurrentContact).pipe(take(1));
}
