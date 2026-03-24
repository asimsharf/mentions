import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'mentions',
    loadComponent: () =>
      import('./mentions-list/mentions-list.component').then(
        (m) => m.MentionsListComponent
      ),
  },
  { path: '', pathMatch: 'full', redirectTo: 'mentions' },
];
