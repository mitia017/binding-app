import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Etudiant } from './models/etudiant';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  titre = 'Gestion des etudiants';

  etudiants: Etudiant[] = [
    { id: 1, nom: 'Rakoto', prenom: 'Hery', age: 21, filiere: 'Informatique', actif: true },
    { id: 2, nom: 'Rabe', prenom: 'Nirina', age: 23, filiere: 'Gestion', actif: false },
    { id: 3, nom: 'Andria', prenom: 'Tojo', age: 20, filiere: 'Informatique', actif: true }
  ];

  private prochainId = 4;

  onRouteActivee(composantEnfant: any): void {
    if ('etudiants' in composantEnfant) {
      composantEnfant.etudiants = [...this.etudiants];
    }

    if (composantEnfant.etudiantSupprime) {
      composantEnfant.etudiantSupprime.subscribe((idASupprimer: number) => {
        this.supprimerEtudiant(idASupprimer);
        composantEnfant.etudiants = [...this.etudiants];
      });
    }

    if (composantEnfant.etudiantAjoute) {
      composantEnfant.etudiantAjoute.subscribe((nouvelEtudiant: Etudiant) => {
        this.ajouterEtudiant(nouvelEtudiant);
      });
    }
  }

  ajouterEtudiant(nouvelEtudiant: Etudiant): void {
    const etudiantAvecId: Etudiant = { ...nouvelEtudiant, id: this.prochainId };
    this.prochainId++;
    this.etudiants.push(etudiantAvecId);
  }

  supprimerEtudiant(id: number): void {
    this.etudiants = this.etudiants.filter(etudiant => etudiant.id !== id);
  }
}
