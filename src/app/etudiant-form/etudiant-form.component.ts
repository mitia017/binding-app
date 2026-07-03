import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Etudiant } from '../models/etudiant';

@Component({
  selector: 'app-etudiant-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './etudiant-form.component.html',
  styleUrl: './etudiant-form.component.css'
})
export class EtudiantFormComponent {

  @Output() etudiantAjoute = new EventEmitter<Etudiant>();

  filieres: string[] = ['Informatique', 'Gestion', 'Droit', 'Medecine'];

  nom = '';
  prenom = '';
  age: number | null = null;
  filiere = this.filieres[0];
  actif = true;

  constructor(private router: Router) {}

  get formulaireValide(): boolean {
    return this.nom.trim().length > 0
      && this.prenom.trim().length > 0
      && this.age !== null
      && this.age > 0;
  }

  onValider(): void {
    if (!this.formulaireValide) {
      return;
    }

    const nouvelEtudiant: Etudiant = {
      id: 0,
      nom: this.nom.trim(),
      prenom: this.prenom.trim(),
      age: this.age as number,
      filiere: this.filiere,
      actif: this.actif
    };

    this.etudiantAjoute.emit(nouvelEtudiant);
    this.reinitialiser();
    this.router.navigate(['/liste']);
  }

  reinitialiser(): void {
    this.nom = '';
    this.prenom = '';
    this.age = null;
    this.filiere = this.filieres[0];
    this.actif = true;
  }
}
