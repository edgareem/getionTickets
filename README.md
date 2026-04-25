# Design System — HTML/CSS

Bibliothèque de composants HTML/CSS prête à l'emploi.

## Structure

```
mon-design-system/
├── index.html          → Page de démo de tous les composants
├── css/
│   ├── variables.css   → Tokens (couleurs, typo, espacements...)
│   ├── base.css        → Reset + layout + typographie
│   └── components.css  → Boutons, formulaires, cartes, badges, alertes
└── README.md
```

## Utilisation

### 1. Inclure les fichiers CSS (dans cet ordre)

```html
<link rel="stylesheet" href="css/variables.css" />
<link rel="stylesheet" href="css/base.css" />
<link rel="stylesheet" href="css/components.css" />
```

### 2. Polices (via Google Fonts)

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
```

---

## Composants disponibles

### Boutons
```html
<button class="btn btn-primary">Primaire</button>
<button class="btn btn-secondary">Secondaire</button>
<button class="btn btn-ghost">Ghost</button>
<button class="btn btn-danger">Danger</button>

<!-- Tailles -->
<button class="btn btn-primary btn-sm">Petit</button>
<button class="btn btn-primary btn-lg">Grand</button>
```

### Formulaires
```html
<div class="form-group">
  <label class="label" for="email">Email</label>
  <input class="input" type="email" id="email" placeholder="vous@exemple.fr" />
  <p class="input-hint">Jamais partagé.</p>
</div>

<!-- État succès / erreur -->
<input class="input input-success" type="text" value="Valide" />
<input class="input input-error" type="text" value="Invalide" />
<p class="input-error-msg">Ce champ est requis.</p>
```

### Cartes
```html
<div class="card">
  <div class="card-header">
    <div class="card-icon">★</div>
    <h3 class="card-title">Titre</h3>
  </div>
  <p class="card-body">Contenu de la carte.</p>
  <div class="card-footer">
    <button class="btn btn-primary btn-sm">Action</button>
  </div>
</div>
```

### Badges
```html
<span class="badge badge-default">Default</span>
<span class="badge badge-success">Succès</span>
<span class="badge badge-danger">Erreur</span>
```

### Alertes
```html
<div class="alert alert-success">
  <span class="alert-icon">✓</span>
  <div>Enregistré avec succès.</div>
</div>
```

---

## Personnalisation

Toutes les valeurs sont centralisées dans `css/variables.css`.  
Modifier les variables `:root` pour adapter couleurs, typographie et espacements à votre charte.

```css
:root {
  --color-primary-500: #6366f1; /* ← changer la couleur principale */
  --font-display: 'Playfair Display', serif; /* ← changer la police titres */
}
```

---

## Licence

MIT — libre d'utilisation et modification.
