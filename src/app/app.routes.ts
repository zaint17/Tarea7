import { Routes } from '@angular/router';
import { Layout } from './layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'my-task', loadComponent: () => import('./features/my-task/my-task').then(m => m.MyTaskComponent) },
      { path: 'documents', loadComponent: () => import('./features/documents/documents').then(m => m.Documents) },
      { path: 'mealplanner', loadComponent: () => import('./features/mealplanner/mealplanner').then(m => m.Mealplanner) },
      { path: 'receipts', loadComponent: () => import('./features/receipts/receipts').then(m => m.Receipts) },
      { path: 'chats', loadComponent: () => import('./features/chats/chats').then(m => m.Chats) },
      { path: '', redirectTo: 'my-task', pathMatch: 'full' }
    ]
  }
];
