import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { Etudiant } from '../models/etudiant';

@Component({
  selector: 'app-etudiant-liste',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './etudiant-liste.component.html',
  styleUrl: './etudiant-liste.component.css'
})
export class EtudiantListeComponent implements OnInit {

  private _etudiants: Etudiant[] = [];

  @Input()
  set etudiants(valeur: Etudiant[]) {
    this._etudiants = valeur;
  }
  get etudiants(): Etudiant[] {
    return this._etudiants;
  }

  @Output() etudiantSupprime = new EventEmitter<number>();

  filtreTexte = '';
  filiereChoisie = 'Toutes';
  infobulleTexte = 'Cliquez sur cette ligne pour voir la fiche de cet étudiant';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const filiereParam = params.get('filiere');
      if (filiereParam) {
        this.filiereChoisie = filiereParam;
      }
    });
  }

  get filieresDisponibles(): string[] {
    const noms = this.etudiants.map(etudiant => etudiant.filiere);
    return ['Toutes', ...new Set(noms)];
  }

  get etudiantsFiltres(): Etudiant[] {
    return this.etudiants.filter(etudiant => {
      const correspondNom = (etudiant.nom + ' ' + etudiant.prenom)
        .toLowerCase()
        .includes(this.filtreTexte.toLowerCase());
      const correspondFiliere = this.filiereChoisie === 'Toutes'
        || etudiant.filiere === this.filiereChoisie;
      return correspondNom && correspondFiliere;
    });
  }

  onClicLigne(id: number): void {
    this.router.navigate(['/etudiant', id]);
  }

  onSupprimer(id: number, evenement: Event): void {
    evenement.stopPropagation();
    this.etudiantSupprime.emit(id);
  }
}
