/* ======================================================
   ESPACE TECHNICIEN — Prise en charge et suivi des tickets
   ====================================================== */

/* ======================================================
   DONNÉES DE DÉMO
   ====================================================== */
const MOI = 'Marc Dubois';

const TICKETS = [
  {
    id: 1042, titre: 'Connexion impossible depuis Safari iOS',
    statut: 'OUVERT', priorite: 'HAUTE', categorie: 'APPLICATION',
    date: '24 avr. 2026', entreprise: 'TechCorp SA', responsable: null,
    description: 'Plusieurs utilisateurs iOS signalent une erreur 403 lors de la tentative de connexion via Safari.',
    participants: [{ nom: 'Marie Dupont', role: 'CREATEUR' }],
    observateurs: [],
    commentaires: [],
    historique: [
      { type: 'CREATION', detail: 'Ticket créé par Marie Dupont', acteur: 'Marie Dupont', date: '24 avr. 2026, 09:14' }
    ]
  },
  {
    id: 1041, titre: "Erreur 500 lors de l'export PDF",
    statut: 'EN_COURS', priorite: 'HAUTE', categorie: 'APPLICATION',
    date: '23 avr. 2026', entreprise: 'InfoSys', responsable: 'Marc Dubois',
    description: "L'export PDF plante sur les rapports de plus de 50 lignes.",
    participants: [{ nom: 'Paul Martin', role: 'CREATEUR' }, { nom: 'Marc Dubois', role: 'RESPONSABLE' }],
    observateurs: ['Léa Robert'],
    commentaires: [
      { auteur: 'Léa Robert', role: 'OBSERVATEUR', date: 'Il y a 45 min', texte: 'Patch déployé en staging — en attente de validation.' }
    ],
    historique: [
      { type: 'CREATION',    detail: 'Ticket créé par Paul Martin',       acteur: 'Paul Martin',  date: '23 avr. 2026' },
      { type: 'RESPONSABLE', detail: 'Marc Dubois est devenu responsable', acteur: 'Marc Dubois',  date: '23 avr. 2026' },
      { type: 'ETAT',        detail: 'OUVERT → EN_COURS',                 acteur: 'Marc Dubois',  date: '23 avr. 2026' }
    ]
  },
  {
    id: 1040, titre: 'Mise à jour du tableau de bord',
    statut: 'EN_COURS', priorite: 'MOYENNE', categorie: 'APPLICATION',
    date: '22 avr. 2026', entreprise: 'TechCorp SA', responsable: 'Léa Robert',
    description: 'Refonte des widgets de statistiques.',
    participants: [{ nom: 'Marie Dupont', role: 'CREATEUR' }, { nom: 'Léa Robert', role: 'RESPONSABLE' }],
    observateurs: [],
    commentaires: [],
    historique: [{ type: 'CREATION', detail: 'Ticket créé', acteur: 'Marie Dupont', date: '22 avr. 2026' }]
  },
  {
    id: 1039, titre: "Problème d'affichage sur mobile",
    statut: 'RESOLU', priorite: 'MOYENNE', categorie: 'APPLICATION',
    date: '21 avr. 2026', entreprise: 'DevCo', responsable: 'Thomas Bernard',
    description: 'Menu hamburger non fonctionnel sur Android Chrome 124.',
    participants: [{ nom: 'Alice Chen', role: 'CREATEUR' }, { nom: 'Thomas Bernard', role: 'RESPONSABLE' }],
    observateurs: [],
    commentaires: [],
    historique: [
      { type: 'CREATION', detail: 'Ticket créé', acteur: 'Alice Chen',     date: '21 avr. 2026' },
      { type: 'ETAT',     detail: 'EN_COURS → RESOLU', acteur: 'Thomas Bernard', date: '23 avr. 2026' }
    ]
  },
  {
    id: 1038, titre: 'Intégration Slack notifications',
    statut: 'OUVERT', priorite: 'BASSE', categorie: 'APPLICATION',
    date: '20 avr. 2026', entreprise: 'TechCorp SA', responsable: null,
    description: 'Envoi de notifications Slack lors des changements de statut.',
    participants: [{ nom: 'Marie Dupont', role: 'CREATEUR' }],
    observateurs: [],
    commentaires: [],
    historique: [{ type: 'CREATION', detail: 'Ticket créé', acteur: 'Marie Dupont', date: '20 avr. 2026' }]
  }
];

const TECHNICIENS_DISPO = ['Marc Dubois', 'Léa Robert', 'Thomas Bernard', 'Sophie Laurent', 'Alex Petit'];

/* État */
let filtreStatutTous = 'TOUS';
let filtreStatutMes  = 'TOUS';
let sectionAvant     = 'tickets';
let ticketCourant    = null;
let commentairesCourants = [];

/* ======================================================
   NAVIGATION
   ====================================================== */
function showSection(nom, btnClique) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('sec-' + nom).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  if (btnClique) btnClique.classList.add('active');
  if (nom === 'tickets') renderTableau('tous');
  if (nom === 'mes')     renderTableau('mes');
}

function retourListe() {
  showSection(sectionAvant, document.querySelector('.nav-item'));
}

/* ======================================================
   BADGES
   ====================================================== */
function statusBadge(statut) {
  const labels = { OUVERT: 'Ouvert', EN_COURS: 'En cours', RESOLU: 'Résolu' };
  const cls    = statut.toLowerCase();
  return `<span class="badge badge-${cls}"><span class="badge-dot badge-dot-${cls}"></span>${labels[statut]||statut}</span>`;
}
function prioBadge(p) {
  const labels = { HAUTE: '↑ Haute', MOYENNE: '– Moyenne', BASSE: '↓ Basse' };
  return `<span class="badge badge-${p.toLowerCase()}">${labels[p]}</span>`;
}

/* ======================================================
   TABLEAUX
   ====================================================== */
function renderTableau(lequel) {
  const tbody  = document.getElementById('tbody-' + lequel);
  let liste = lequel === 'mes'
    ? TICKETS.filter(t => t.responsable === MOI || t.observateurs.includes(MOI))
    : [...TICKETS];

  const filtre = lequel === 'mes' ? filtreStatutMes : filtreStatutTous;
  if (filtre !== 'TOUS') liste = liste.filter(t => t.statut === filtre);

  if (liste.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">◫</div><div class="empty-title">Aucun ticket</div></div></td></tr>`;
    return;
  }
  tbody.innerHTML = liste.map(t => {
    const isMine = t.responsable === MOI;
    return `<tr class="clickable ${isMine ? 'highlighted' : ''}" onclick="ouvrirDetail(${t.id}, '${lequel}')">
      <td><span class="mono text-xs text-muted">#${t.id}</span></td>
      <td style="font-weight:500">${t.titre}</td>
      <td>${statusBadge(t.statut)}</td>
      <td>${prioBadge(t.priorite)}</td>
      <td style="font-size:12px;color:${t.responsable ? 'var(--n-700)' : 'var(--n-400)'}">
        ${t.responsable || '—'}
        ${isMine ? '<span class="badge badge-primary" style="margin-left:6px;font-size:9px">moi</span>' : ''}
      </td>
      <td style="font-size:12px;color:var(--n-500)">${t.entreprise}</td>
      <td><span class="mono text-xs text-muted">${t.date}</span></td>
    </tr>`;
  }).join('');
}

function filterStatut(val, btn, lequel) {
  if (lequel === 'mes') filtreStatutMes  = val;
  else                   filtreStatutTous = val;
  document.querySelectorAll(`#filters-${lequel} .filter-btn`).forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTableau(lequel);
}

/* ======================================================
   DÉTAIL
   ====================================================== */
function ouvrirDetail(id, depuisSection) {
  ticketCourant = TICKETS.find(t => t.id === id);
  if (!ticketCourant) return;
  sectionAvant  = depuisSection;
  commentairesCourants = [...ticketCourant.commentaires];

  const isResponsable = ticketCourant.responsable === MOI;
  const isParticipant = isResponsable || ticketCourant.observateurs.includes(MOI);

  // Header
  document.getElementById('detail-id').textContent         = 'Ticket #' + ticketCourant.id;
  document.getElementById('detail-entreprise').textContent = ticketCourant.entreprise;
  document.getElementById('detail-titre').textContent      = ticketCourant.titre;
  document.getElementById('detail-desc').textContent       = ticketCourant.description;
  document.getElementById('detail-badges').innerHTML       = statusBadge(ticketCourant.statut) + ' ' + prioBadge(ticketCourant.priorite);

  // Alerte "prendre en charge"
  const alertePrendre = document.getElementById('alerte-prendre');
  alertePrendre.style.display = (!ticketCourant.responsable && ticketCourant.statut !== 'RESOLU') ? 'flex' : 'none';

  // Panel actions responsable
  const panelActions = document.getElementById('panel-actions');
  if (isResponsable && ticketCourant.statut !== 'RESOLU') {
    panelActions.style.display = 'block';
    let btns = '';
    if (ticketCourant.statut === 'OUVERT')   btns += `<button class="btn btn-outline btn-sm" onclick="changerEtat('EN_COURS')">Passer En cours</button>`;
    if (ticketCourant.statut === 'EN_COURS') btns += `<button class="btn btn-success btn-sm" onclick="changerEtat('RESOLU')">Marquer Résolu ✓</button>`;
    btns += `<button class="btn btn-secondary btn-sm" onclick="ouvrirModalObs()">+ Ajouter observateur</button>`;
    document.getElementById('action-btns').innerHTML = btns;
  } else {
    panelActions.style.display = 'none';
  }

  // Méta
  document.getElementById('detail-meta').innerHTML = `
    <div class="meta-item"><div class="meta-label">Statut</div>${statusBadge(ticketCourant.statut)}</div>
    <div class="meta-item"><div class="meta-label">Priorité</div>${prioBadge(ticketCourant.priorite)}</div>
    <div class="meta-item"><div class="meta-label">Catégorie</div><span class="badge badge-default">${ticketCourant.categorie}</span></div>
    <div class="meta-item"><div class="meta-label">Responsable</div>
      <span style="font-size:13px;color:${ticketCourant.responsable ? 'var(--n-700)' : 'var(--n-400)'}">
        ${ticketCourant.responsable || 'Non assigné'}
      </span>
    </div>
    <div class="meta-item"><div class="meta-label">Créé le</div>
      <span class="mono text-xs text-muted">${ticketCourant.date}</span>
    </div>
  `;

  // Participants + observateurs
  renderParticipants(isResponsable);
  renderCommentaires(isParticipant);
  renderHistorique();
  switchTab('comm', document.querySelector('.tab-btn'));

  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('sec-detail').classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
}

/* ======================================================
   PARTICIPANTS & OBSERVATEURS
   ====================================================== */
function renderParticipants(isResponsable) {
  const list = document.getElementById('participants-list');
  const tous = [
    ...ticketCourant.participants,
    ...ticketCourant.observateurs.map(n => ({ nom: n, role: 'OBSERVATEUR' }))
  ];
  list.innerHTML = tous.map(p => `
    <div class="participant-row">
      <div class="participant-avatar">${p.nom.charAt(0)}</div>
      <div>
        <div class="participant-name">${p.nom}</div>
        <div class="participant-role">${p.role}</div>
      </div>
      ${(isResponsable && p.role === 'OBSERVATEUR')
        ? `<button class="participant-remove" onclick="retirerObs('${p.nom}')">✕</button>`
        : ''}
    </div>
  `).join('');
  document.getElementById('btn-add-obs').style.display = isResponsable ? 'inline-flex' : 'none';
}

function retirerObs(nom) {
  ticketCourant.observateurs = ticketCourant.observateurs.filter(o => o !== nom);
  ticketCourant.historique.push({ type: 'RETRAIT_OBSERVATEUR', detail: `${nom} retiré des observateurs`, acteur: MOI, date: "À l'instant" });
  renderParticipants(true);
  renderHistorique();
}

function ouvrirModalObs() {
  const dispo = TECHNICIENS_DISPO.filter(n => n !== MOI && !ticketCourant.observateurs.includes(n)
    && !ticketCourant.participants.some(p => p.nom === n));
  const list = document.getElementById('modal-obs-list');
  if (dispo.length === 0) {
    list.innerHTML = '<p style="color:var(--n-500);font-size:13px">Tous les techniciens sont déjà participants.</p>';
  } else {
    list.innerHTML = dispo.map(nom => `
      <button onclick="ajouterObs('${nom}')"
        style="display:flex;align-items:center;gap:12px;padding:10px 14px;background:var(--n-50);border:1px solid var(--n-300);border-radius:var(--radius-md);cursor:pointer;font-family:var(--font-sans);font-size:13px;text-align:left;width:100%;transition:background 120ms"
        onmouseover="this.style.background='var(--n-100)'" onmouseout="this.style.background='var(--n-50)'">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--primary-100);color:var(--primary-700);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600">
          ${nom.charAt(0)}
        </div>
        ${nom}
      </button>
    `).join('');
  }
  document.getElementById('modal-obs').classList.add('open');
}

function ajouterObs(nom) {
  ticketCourant.observateurs.push(nom);
  ticketCourant.historique.push({ type: 'AJOUT_OBSERVATEUR', detail: `${nom} ajouté comme observateur`, acteur: MOI, date: "À l'instant" });
  fermerModal('modal-obs');
  renderParticipants(true);
  renderHistorique();
}

function fermerModal(id) {
  document.getElementById(id).classList.remove('open');
}

/* ======================================================
   ACTIONS RESPONSABLE
   ====================================================== */
function prendreEnCharge() {
  ticketCourant.responsable = MOI;
  ticketCourant.participants.push({ nom: MOI, role: 'RESPONSABLE' });
  ticketCourant.historique.push({ type: 'RESPONSABLE', detail: `${MOI} est devenu responsable`, acteur: MOI, date: "À l'instant" });
  document.getElementById('alerte-prendre').style.display = 'none';
  // Afficher les actions
  const panelActions = document.getElementById('panel-actions');
  panelActions.style.display = 'block';
  let btns = `<button class="btn btn-outline btn-sm" onclick="changerEtat('EN_COURS')">Passer En cours</button>`;
  btns += `<button class="btn btn-secondary btn-sm" onclick="ouvrirModalObs()">+ Ajouter observateur</button>`;
  document.getElementById('action-btns').innerHTML = btns;
  // Mettre à jour les méta + participants
  document.getElementById('detail-meta').innerHTML = document.getElementById('detail-meta').innerHTML.replace(
    /Non assigné/, MOI
  );
  renderParticipants(true);
  renderHistorique();
  // Commentaires maintenant autorisés
  renderCommentaires(true);
}

function changerEtat(nouvelEtat) {
  const ancienEtat = ticketCourant.statut;
  ticketCourant.statut = nouvelEtat;
  ticketCourant.historique.push({ type: 'ETAT', detail: `${ancienEtat} → ${nouvelEtat}`, acteur: MOI, date: "À l'instant" });

  // Mettre à jour les badges
  document.getElementById('detail-badges').innerHTML = statusBadge(ticketCourant.statut) + ' ' + prioBadge(ticketCourant.priorite);

  // Mettre à jour les boutons d'action
  if (nouvelEtat === 'RESOLU') {
    document.getElementById('panel-actions').style.display = 'none';
  } else if (nouvelEtat === 'EN_COURS') {
    document.getElementById('action-btns').innerHTML =
      `<button class="btn btn-success btn-sm" onclick="changerEtat('RESOLU')">Marquer Résolu ✓</button>
       <button class="btn btn-secondary btn-sm" onclick="ouvrirModalObs()">+ Ajouter observateur</button>`;
  }
  renderHistorique();
}

/* ======================================================
   COMMENTAIRES
   ====================================================== */
function renderCommentaires(peutCommenter) {
  const list = document.getElementById('comment-list');
  if (commentairesCourants.length === 0) {
    list.innerHTML = `<div class="empty-state" style="padding:32px 0"><div class="empty-icon">◎</div><div class="empty-title">Aucun commentaire</div></div>`;
  } else {
    list.innerHTML = commentairesCourants.map(c => `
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
  document.getElementById('comment-form').style.display    = peutCommenter ? 'flex' : 'none';
  document.getElementById('comment-blocked').style.display = peutCommenter ? 'none' : 'flex';
}

function ajouterCommentaire() {
  const input = document.getElementById('comment-input');
  const texte = input.value.trim();
  if (!texte) return;
  const role = ticketCourant.responsable === MOI ? 'RESPONSABLE' : 'OBSERVATEUR';
  commentairesCourants.push({ auteur: MOI, role, date: "À l'instant", texte });
  ticketCourant.historique.push({ type: 'COMMENTAIRE', detail: 'Commentaire ajouté', acteur: MOI, date: "À l'instant" });
  input.value = '';
  renderCommentaires(true);
  renderHistorique();
}

/* ======================================================
   HISTORIQUE
   ====================================================== */
function renderHistorique() {
  const el   = document.getElementById('history-list');
  const hist = ticketCourant.historique || [];
  const htypeClass = {
    CREATION:'htype-creation', ETAT:'htype-etat', COMMENTAIRE:'htype-commentaire',
    RESPONSABLE:'htype-responsable', AJOUT_OBSERVATEUR:'htype-observateur',
    RETRAIT_OBSERVATEUR:'htype-observateur', PRIORITE:'htype-priorite'
  };
  el.innerHTML = hist.map(h => `
    <div class="history-row">
      <span class="history-type ${htypeClass[h.type]||'htype-creation'}">${h.type}</span>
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
  document.querySelectorAll('.tab-btn').forEach(b => {
    if (b.getAttribute('onclick') && b.getAttribute('onclick').includes("'" + nom + "'"))
      b.classList.add('active');
  });
}

/* ======================================================
   INITIALISATION
   ====================================================== */
renderTableau('tous');
