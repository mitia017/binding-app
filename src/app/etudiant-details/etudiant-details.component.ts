import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Etudiant } from '../models/etudiant';

@Component({
  selector: 'app-etudiant-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './etudiant-details.component.html',
  styleUrl: './etudiant-details.component.css'
})
export class EtudiantDetailsComponent implements OnInit {

  private _etudiants: Etudiant[] = [];

  @Input()
  set etudiants(valeur: Etudiant[]) {
    this._etudiants = valeur;
    this.trouverEtudiant();
  }
  get etudiants(): Etudiant[] {
    return this._etudiants;
  }

  etudiant: Etudiant | undefined;
  idDepuisUrl!: number;
  classeAlerte = 'cadre-details';
  bulleStatut = 'État d’inscription de l’élève';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.idDepuisUrl = +idParam;
        this.trouverEtudiant();
      }
    });
  }

  trouverEtudiant(): void {
    if (this.etudiants.length > 0 && this.idDepuisUrl) {
      this.etudiant = this.etudiants.find(e => e.id === this.idDepuisUrl);
    }
  }
}
