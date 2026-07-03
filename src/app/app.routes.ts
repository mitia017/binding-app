// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { EtudiantListeComponent } from './etudiant-liste/etudiant-liste.component';
import { EtudiantFormComponent } from './etudiant-form/etudiant-form.component';
import { EtudiantDetailsComponent } from './etudiant-details/etudiant-details.component';
import {PageNotFoundComponent} from './page-not-found/page-not-found.component';

export const routes: Routes = [
  { path: '', redirectTo: '/liste', pathMatch: 'full' },
  { path: 'liste', component: EtudiantListeComponent },
  { path: 'ajouter', component: EtudiantFormComponent },
  { path: 'etudiant/:id', component: EtudiantDetailsComponent },
  { path: '**', component: PageNotFoundComponent }
];
