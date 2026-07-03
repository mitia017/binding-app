# Gestion des Étudiants — Application Angular

Ce projet est une application web développée avec Angular permettant la consultation, la création et la gestion d'un tableau d'étudiants. L'application met en pratique le système de routage d'Angular sans recours à un service, assurant la transmission des données de manière ascendante et descendante directement à travers le routeur.

## Fonctionnalités et Architecture des Routes

L'application est découpée en composants autonomes (Standalone Components) reliés par le module de routage global :

*   /liste : Affiche l'ensemble des élèves enregistrés avec des barres de filtrage par nom et par filière. Le clic sur une ligne redirige automatiquement l'utilisateur vers sa fiche.
*   /ajouter : Formulaire de saisie contrôlé permettant d'intégrer un nouvel élève à la liste générale. Redirige vers /liste après la validation.
*   /etudiant/:id : Page de consultation individuelle récupérant dynamiquement l'identifiant de l'élève depuis l'URL.
*   ** : Page de gestion d'erreur (404) affichée lorsque l'adresse demandée n'existe pas.

## Compétences du Cours Validées

Conformément aux instructions demandées, chaque vue de l'application met en application les briques fondamentales du framework :

1.  **Interpolation** : Affichage dynamique des variables du modèle de données (ex: {{ etudiant.nom }}, {{ idDepuisUrl }}).
2.  **Property Binding** : Assignation de propriétés HTML à partir du code TypeScript (ex: gestion des infobulles [title], blocage des boutons [disabled]).
3.  **Event Binding** : Interception et traitement des actions de l'utilisateur (ex: clics sur les boutons de suppression (click), validation de formulaire (ngSubmit)).
4.  **Directives Structurelles** : Altération et génération du DOM à la volée via les liaisons conditionnelles *ngIf et les boucles de rendu *ngFor.
5.  **ngClass** : Déclenchement de classes CSS thématiques selon l'état de l'application (coloration distinctive des statuts "Actif" et "Inactif").
6.  **Bonus (Filtre par Query Parameter)** : Prise en charge optionnelle des paramètres d'adresse (ex: /liste?filiere=Informatique) pour pré-filtrer l'affichage.

## Installation et Lancement du Projet

Pour exécuter ce projet localement sur votre poste de travail :

1.  Assurez-vous de posséder Node.js et l'Angular CLI installés sur votre machine.
2.  Ouvrez un terminal à la racine du dossier contenant le code.
3.  Exécutez la commande suivante pour restaurer toutes les dépendances nécessaires :
    ```bash
    npm install
    ```
4.  Démarrez le serveur de développement local avec la commande suivante :
    ```bash
    ng serve
    ```
5.  Ouvrez votre navigateur internet et accédez à l'adresse URL locale :
    ```text
    http://localhost:4200
    ```
