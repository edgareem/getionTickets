/* ======================================================
   ESPACE CLIENT — Gestion des tickets côté utilisateur
   ====================================================== */

/* ======================================================
   DONNÉES DE DÉMO
   ====================================================== */
const TICKETS = [
  {
    id: 1042,
    titre: 'Connexion impossible depuis Safari iOS',
    statut: 'OUVERT',
    priorite: 'HAUTE',
    categorie: 'APPLICATION',
    date: '24 avr. 2026',
    responsable: 'Marc Dubois',
    description: 'Plusieurs utilisateurs iOS signalent une erreur 403 lors de la tentative de connexion via Safari. Le problème ne se reproduit pas sur Chrome mobile.',
    commentaires: [
      { auteur: 'Marc Dubois',  role: 'RESPONSABLE', date: 'Il y a 2h',    texte: 'Problème confirmé côté serveur. Je regarde le middleware auth.' },
      { auteur: 'Marie Dupont', role: 'CREATEUR',    date: 'Il y a 1h30',  texte: 'Merci ! Est-ce que vous avez une estimation de résolution ?' }
    ],
    historique: [
      { type: 'CREATION',    detail: 'Ticket créé par Marie Dupont',          acteur: 'Marie Dupont', date: '24 avr. 2026, 09:14' },
      { type: 'RESPONSABLE', detail: 'Marc Dubois est devenu responsable',    acteur: 'Marc Dubois',  date: '24 avr. 2026, 10:02' },
      { type: 'ETAT',        detail: 'OUVERT → EN_COURS',                    acteur: 'Marc Dubois',  date: '24 avr. 2026, 10:05' },
      { type: 'COMMENTAIRE', detail: 'Commentaire ajouté par Marc Dubois',   acteur: 'Marc Dubois',  date: '24 avr. 2026, 11:30' }
    ]
  },
  {
    id: 1040,
    titre: 'Mise à jour du tableau de bord',
    statut: 'EN_COURS',
    priorite: 'MOYENNE',
    categorie: 'APPLICATION',
    date: '22 avr. 2026',
    responsable: 'Léa Robert',
    description: 'Refonte partielle des widgets de statistiques sur la page d\'accueil.',
    commentaires: [],
    historique: [
      { type: 'CREATION', detail: 'Ticket créé par Marie Dupont', acteur: 'Marie Dupont', date: '22 avr. 2026' }
    ]
  },
  {
    id: 1038,
    titre: 'Intégration Slack notifications',
    statut: 'OUVERT',
    priorite: 'BASSE',
    categorie: 'APPLICATION',
    date: '20 avr. 2026',
    responsable: null,
    description: 'Envoi de notifications Slack lors des changements de statut de ticket.',
    commentaires: [],
    historique: [
      { type: 'CREATION', detail: 'Ticket créé par Marie Dupont', acteur: 'Marie Dupont', date: '20 avr. 2026' }
    ]
  },
  {
    id: 1035,
    titre: 'Problème impression des factures',
    statut: 'RESOLU',
    priorite: 'HAUTE',
    categorie: 'IMPRESSION',
    date: '15 avr. 2026',
    responsable: 'Thomas Bernard',
    description: 'Les factures s\'imprimaient sans le logo de l\'entreprise.',
    commentaires: [],
    historique: [
      { type: 'CREATION', detail: 'Ticket créé par Marie Dupont', acteur: 'Marie Dupont',   date: '15 avr. 2026' },
      { type: 'ETAT',     detail: 'EN_COURS → RESOLU',            acteur: 'Thomas Bernard', date: '17 avr. 2026' }
    ]
  }
];

/* État de l'application */
let filtreActuel = 'TOUS';
let ticketOuvert = null;          // ticket affiché dans le détail
let commentairesActuels = [];     // commentaires du ticket courant

/* ======================================================
   NAVIGATION ENTRE SECTIONS
   ====================================================== */
function showSection(nom, btnClique) {
  // Masquer toutes les sections
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  // Afficher la section demandée
  document.getElementById('sec-' + nom).classList.add('active');

  // Mettre à jour la nav sidebar
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  if (btnClique) btnClique.classList.add('active');

  // Réinitialiser le formulaire si on va sur "nouveau"
  if (nom === 'nouveau') resetFormTicket();
}

/* ======================================================
   RENDU DU TABLEAU DE TICKETS
   ====================================================== */
function statusBadge(statut) {
  const labels = { OUVERT: 'Ouvert', EN_COURS: 'En cours', RESOLU: 'Résolu' };
  const cls    = statut.toLowerCase();
  return `<span class="badge badge-${cls}">
    <span class="badge-dot badge-dot-${cls}"></span>
    ${labels[statut] || statut}
  </span>`;
}

function prioBadge(p) {
  const labels = { HAUTE: '↑ Haute', MOYENNE: '– Moyenne', BASSE: '↓ Basse' };
  return `<span class="badge badge-${p.toLowerCase()}">${labels[p]}</span>`;
}

function renderTickets() {
  const tbody = document.getElementById('tickets-tbody');
  const liste = filtreActuel === 'TOUS'
    ? TICKETS
    : TICKETS.filter(t => t.statut === filtreActuel);

  if (liste.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6">
      <div class="empty-state">
        <div class="empty-icon">◫</div>
        <div class="empty-title">Aucun ticket</div>
        <div class="empty-desc">Aucun ticket dans cette catégorie.</div>
      </div></td></tr>`;
    return;
  }

  tbody.innerHTML = liste.map(t => `
    <tr class="clickable" onclick="ouvrirDetail(${t.id})">
      <td><span class="mono text-xs text-muted">#${t.id}</span></td>
      <td style="font-weight:500">${t.titre}</td>
      <td>${statusBadge(t.statut)}</td>
      <td>${prioBadge(t.priorite)}</td>
      <td><span class="badge badge-default">${t.categorie}</span></td>
      <td><span class="mono text-xs text-muted">${t.date}</span></td>
    </tr>
  `).join('');
}

function filterTickets(valeur, btn) {
  filtreActuel = valeur;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTickets();
}

/* ======================================================
   DÉTAIL D'UN TICKET
   ====================================================== */
function ouvrirDetail(id) {
  // Trouver le ticket
  ticketOuvert = TICKETS.find(t => t.id === id);
  if (!ticketOuvert) return;

  // Copier les commentaires pour pouvoir en ajouter
  commentairesActuels = [...ticketOuvert.commentaires];

  // Remplir les champs
  document.getElementById('detail-id').textContent    = 'Ticket #' + ticketOuvert.id;
  document.getElementById('detail-titre').textContent = ticketOuvert.titre;
  document.getElementById('detail-desc').textContent  = ticketOuvert.description;
  document.getElementById('detail-statut-badge').innerHTML = statusBadge(ticketOuvert.statut);

  // Métadonnées
  document.getElementById('detail-meta').innerHTML = `
    <div class="meta-item"><div class="meta-label">Statut</div>${statusBadge(ticketOuvert.statut)}</div>
    <div class="meta-item"><div class="meta-label">Priorité</div>${prioBadge(ticketOuvert.priorite)}</div>
    <div class="meta-item"><div class="meta-label">Catégorie</div><span class="badge badge-default">${ticketOuvert.categorie}</span></div>
    <div class="meta-item"><div class="meta-label">Responsable</div>
      <span style="font-size:13px;color:${ticketOuvert.responsable ? 'var(--n-700)' : 'var(--n-400)'}">
        ${ticketOuvert.responsable || 'Non assigné'}
      </span>
    </div>
    <div class="meta-item"><div class="meta-label">Créé le</div>
      <span class="mono text-xs text-muted">${ticketOuvert.date}</span>
    </div>
  `;

  // Afficher les commentaires
  renderCommentaires();
  renderHistorique();

  // Remettre l'onglet "Commentaires" actif
  switchTab('commentaires', document.querySelector('.tab-btn'));

  // Naviguer vers le détail
  showSection('detail', null);
}

/* ======================================================
   COMMENTAIRES
   ====================================================== */
function renderCommentaires() {
  const el = document.getElementById('comment-list');
  if (commentairesActuels.length === 0) {
    el.innerHTML = `<div class="empty-state" style="padding:32px 0">
      <div class="empty-icon">◎</div>
      <div class="empty-title">Aucun commentaire</div>
    </div>`;
    return;
  }
  el.innerHTML = commentairesActuels.map(c => `
    <div class="comment">
      <div class="comment-meta">
        <div class="comment-avatar">${c.auteur.charAt(0)}</div>
        <span class="comment-author">${c.auteur}</span>
        <span class="comment-time">${c.date}</span>
        <span class="comment-role">${c.role}</span>
      </div>
      <p class="comment-text">${c.texte}</p>
    </div>
  `).join('');
}

function ajouterCommentaire() {
  const input = document.getElementById('comment-input');
  const texte = input.value.trim();
  if (!texte) return;

  // Ajouter le commentaire
  commentairesActuels.push({
    auteur: 'Marie Dupont',
    role: 'CREATEUR',
    date: "À l'instant",
    texte: texte
  });
  input.value = '';
  renderCommentaires();
}

/* ======================================================
   HISTORIQUE
   ====================================================== */
function renderHistorique() {
  const el = document.getElementById('history-list');
  const hist = ticketOuvert.historique || [];
  if (hist.length === 0) {
    el.innerHTML = '<div class="empty-state" style="padding:32px 0"><div class="empty-icon">◎</div><div class="empty-title">Aucune entrée</div></div>';
    return;
  }
  const htypeClass = {
    CREATION: 'htype-creation', ETAT: 'htype-etat',
    COMMENTAIRE: 'htype-commentaire', RESPONSABLE: 'htype-responsable',
    AJOUT_OBSERVATEUR: 'htype-observateur', RETRAIT_OBSERVATEUR: 'htype-observateur',
    PRIORITE: 'htype-priorite'
  };
  el.innerHTML = hist.map(h => `
    <div class="history-row">
      <span class="history-type ${htypeClass[h.type] || 'htype-creation'}">${h.type}</span>
      <div>
        <div class="history-detail">${h.detail}</div>
        <div class="history-meta">${h.acteur} · ${h.date}</div>
      </div>
    </div>
  `).join('');
}

/* ======================================================
   ONGLETS
   ====================================================== */
function switchTab(nom, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + nom).classList.add('active');
  // Activer le bon bouton
  document.querySelectorAll('.tab-btn').forEach(b => {
    if (b.getAttribute('onclick') && b.getAttribute('onclick').includes("'" + nom + "'"))
      b.classList.add('active');
  });
}

/* ======================================================
   FORMULAIRE NOUVEAU TICKET
   ====================================================== */
function resetFormTicket() {
  document.getElementById('form-ticket').style.display  = 'flex';
  document.getElementById('form-success').style.display = 'none';
  document.getElementById('t-titre').value = '';
  document.getElementById('t-desc').value  = '';
  document.getElementById('t-titre-err').style.display = 'none';
  document.getElementById('t-desc-err').style.display  = 'none';
}

function soumettreTicket() {
  const titre = document.getElementById('t-titre').value.trim();
  const desc  = document.getElementById('t-desc').value.trim();
  let valide  = true;

  document.getElementById('t-titre-err').style.display = titre ? 'none' : 'block';
  document.getElementById('t-desc-err').style.display  = desc  ? 'none' : 'block';
  if (!titre || !desc) return;

  // Succès : masquer le formulaire, afficher la confirmation
  document.getElementById('form-ticket').style.display  = 'none';
  document.getElementById('form-success').style.display = 'block';
}

/* ======================================================
   INITIALISATION
   ====================================================== */
renderTickets();
