# GestionTickets — Système de gestion de tickets support

Application web (front-end uniquement) de gestion de tickets de support technique.
Trois rôles distincts — **client**, **technicien**, **administrateur** — chacun avec son interface et ses propres permissions.

Réalisée en HTML / CSS / JavaScript vanilla, sans framework ni dépendance back-end. Idéale comme support pédagogique ou comme maquette fonctionnelle prête à être branchée à une API.

---

## Fonctionnalités par rôle

### Espace Client (`client.html`)
- Tableau de bord avec compteurs par statut (Ouverts / En cours / Résolus)
- Liste filtrable de ses propres tickets (Tous, Ouvert, En cours, Résolu)
- Création d'un nouveau ticket (titre, priorité, catégorie, description)
- Vue détaillée d'un ticket avec onglets **Commentaires** et **Historique**
- Ajout de commentaires sur ses tickets

### Espace Technicien (`technicien.html`)
- Vue **Tous les tickets** du système et vue **Mes tickets** (responsable ou observateur)
- Filtres par statut sur chaque vue
- Prise en charge d'un ticket non assigné
- Changement d'état (Ouvert → En cours → Résolu)
- Ajout / retrait d'observateurs (autres techniciens)
- Commentaires réservés aux participants (responsable + observateurs)
- Historique complet des actions (création, changement d'état, commentaires, etc.)

### Espace Administrateur (`admin.html`)
- Tableau de bord global (entreprises actives, utilisateurs, techniciens, comptes inactifs)
- Gestion des **entreprises** clientes (création, activation / désactivation)
- Gestion des **utilisateurs clients** (création, activation, réinitialisation MDP)
- Gestion des **techniciens** et de leurs rôles techniques (Support L1, L2, Développeur, Architecte, UI/UX)
- Modales de création avec validation des champs

---

## Structure du projet

```
gestionTickets/
├── index.html          → Page de connexion (point d'entrée)
├── client.html         → Espace utilisateur client
├── technicien.html     → Espace technicien
├── admin.html          → Espace administrateur
├── css/
│   ├── style.css       → Styles globaux (layout, sidebar, tables, formulaires, badges, modales…)
│   └── login.css       → Styles spécifiques à la page de connexion
├── js/
│   ├── login.js        → Logique de connexion + redirection par rôle
│   ├── client.js       → Logique de l'espace client
│   ├── technicien.js   → Logique de l'espace technicien
│   └── admin.js        → Logique de l'espace administrateur
└── README.md
```

---

## Démarrage rapide

Aucune installation nécessaire. Il suffit d'ouvrir `index.html` dans un navigateur, ou de servir le dossier via un serveur web local.

### Avec WAMP / XAMPP
Le projet est conçu pour être servi depuis `wamp64/www/gestionTickets/` :
```
http://localhost/gestionTickets/
```

### Avec un serveur statique léger
```bash
# Python
python -m http.server 8000

# Node (npx)
npx serve .
```

Puis ouvrir <http://localhost:8000>.

---

## Comptes de démo

Sur la page de connexion, trois identifiants permettent d'accéder directement aux différents espaces (mot de passe : n'importe quelle valeur ≥ 4 caractères) :

| Identifiant   | Espace           | Page         |
|---------------|------------------|--------------|
| `client`      | Utilisateur      | client.html  |
| `technicien`  | Technicien       | technicien.html |
| `admin`       | Administrateur   | admin.html   |

Des boutons d'**accès démo rapide** sont également disponibles directement sur la page de connexion.

---

## Modèle de données (en mémoire)

Les données sont stockées en mémoire dans des tableaux JavaScript — elles sont réinitialisées à chaque rechargement de page.

### Ticket
```js
{
  id, titre, statut,            // OUVERT | EN_COURS | RESOLU
  priorite,                     // BASSE | MOYENNE | HAUTE
  categorie,                    // RESEAU | IMPRESSION | FACTURATION | APPLICATION | AUTRE
  date, entreprise,
  responsable,                  // technicien assigné (ou null)
  participants: [{ nom, role }], // CREATEUR / RESPONSABLE
  observateurs: [string],
  description,
  commentaires: [{ auteur, role, date, texte }],
  historique:   [{ type, detail, acteur, date }]
}
```

### Types d'événements de l'historique
`CREATION`, `ETAT`, `COMMENTAIRE`, `RESPONSABLE`, `AJOUT_OBSERVATEUR`, `RETRAIT_OBSERVATEUR`, `PRIORITE`.

---

## Stack technique

- **HTML5** sémantique
- **CSS3** : variables CSS (`--primary-500`, `--n-700`, etc.), Flexbox, Grid
- **JavaScript** vanilla (ES6+) : `template literals`, spread, `Array.map/filter`
- **Polices** : DM Serif Display, DM Sans, DM Mono (via Google Fonts)
- Aucune dépendance, aucun build

---

## Personnalisation

Les variables de design (couleurs, espacements, typographie, ombres, rayons de bordure) sont centralisées en haut de `css/style.css`. Modifier le bloc `:root` permet d'adapter rapidement la charte :

```css
:root {
  --primary-500: #6366f1;     /* couleur principale */
  --font-display: 'DM Serif Display', serif;
  --radius-md: 8px;
  /* ... */
}
```

---

## Pistes d'évolution

- Branchement à une API REST (PHP, Node, Spring Boot…) pour persister les données
- Authentification réelle (JWT, sessions) à la place du login simulé
- Notifications en temps réel (WebSocket / SSE) sur changement de statut
- Export PDF des tickets / rapports
- Recherche plein texte dans les tickets
- Pagination côté serveur sur les grandes listes

---

## Licence

MIT — libre d'utilisation, modification et distribution.
