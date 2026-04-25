/* ======================================================
   ESPACE ADMINISTRATEUR — Gestion entreprises / users / techs
   ====================================================== */

/* ======================================================
   DONNÉES DE DÉMO
   ====================================================== */
let entreprises = [
  { id:1, nom:'TechCorp SA',  secteur:'Technologie',   nbUsers:4, actif:true,  email:'contact@techcorp.fr' },
  { id:2, nom:'InfoSys',      secteur:'Informatique',   nbUsers:2, actif:true,  email:'info@infosys.fr' },
  { id:3, nom:'DevCo',        secteur:'Développement',  nbUsers:3, actif:true,  email:'hello@devco.fr' },
  { id:4, nom:'MediaGroup',   secteur:'Médias',          nbUsers:1, actif:false, email:'contact@mediagroup.fr' }
];

let utilisateurs = [
  { id:1, prenom:'Marie',  nom:'Dupont', email:'marie@techcorp.fr',  entreprise:'TechCorp SA', actif:true,  date:'10 janv. 2026' },
  { id:2, prenom:'Paul',   nom:'Martin', email:'paul@infosys.fr',    entreprise:'InfoSys',     actif:true,  date:'15 janv. 2026' },
  { id:3, prenom:'Alice',  nom:'Chen',   email:'alice@devco.fr',     entreprise:'DevCo',       actif:true,  date:'20 janv. 2026' },
  { id:4, prenom:'Robert', nom:'Silva',  email:'r.silva@devco.fr',   entreprise:'DevCo',       actif:false, date:'05 févr. 2026' },
  { id:5, prenom:'Emma',   nom:'Leroy',  email:'e.leroy@techcorp.fr', entreprise:'TechCorp SA', actif:true,  date:'12 mars 2026' }
];

let techniciens = [
  { id:1, prenom:'Marc',   nom:'Dubois',  email:'marc@support.fr',   roles:['SUPPORT_L1','DEVELOPPEUR'], actif:true,  date:'01 janv. 2026' },
  { id:2, prenom:'Léa',    nom:'Robert',  email:'lea@support.fr',    roles:['SUPPORT_L2'],               actif:true,  date:'01 janv. 2026' },
  { id:3, prenom:'Thomas', nom:'Bernard', email:'thomas@support.fr', roles:['SUPPORT_L1'],               actif:true,  date:'15 janv. 2026' },
  { id:4, prenom:'Sophie', nom:'Laurent', email:'sophie@support.fr', roles:['ARCHITECTE','DEVELOPPEUR'], actif:true,  date:'20 janv. 2026' },
  { id:5, prenom:'Alex',   nom:'Petit',   email:'alex@support.fr',   roles:['UI_UX_DESIGNER'],           actif:false, date:'01 mars 2026' }
];

const ROLES_TECH = ['SUPPORT_L1', 'SUPPORT_L2', 'UI_UX_DESIGNER', 'DEVELOPPEUR', 'ARCHITECTE'];
let rolesSelectionnes = [];
let idResetCourant = null;

/* ======================================================
   NAVIGATION
   ====================================================== */
function showSection(nom, btnClique) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('sec-' + nom).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  if (btnClique) btnClique.classList.add('active');

  if (nom === 'dashboard')    renderDashboard();
  if (nom === 'entreprises')  renderEntreprises();
  if (nom === 'utilisateurs') renderUtilisateurs();
  if (nom === 'techniciens')  renderTechniciens();
}

/* ======================================================
   BADGES STATUT
   ====================================================== */
function statutBadge(actif) {
  return actif
    ? `<span class="badge badge-success">Actif</span>`
    : `<span class="badge badge-default">Inactif</span>`;
}

/* ======================================================
   DASHBOARD
   ====================================================== */
function renderDashboard() {
  document.getElementById('stat-entreprises').textContent = entreprises.filter(e => e.actif).length;
  document.getElementById('stat-utilisateurs').textContent = utilisateurs.length;
  document.getElementById('stat-techniciens').textContent  = techniciens.filter(t => t.actif).length;
  document.getElementById('stat-inactifs').textContent     =
    utilisateurs.filter(u => !u.actif).length + techniciens.filter(t => !t.actif).length;

  document.getElementById('dash-entreprises').innerHTML = entreprises.map(e => `
    <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--n-100)">
      <div style="width:32px;height:32px;border-radius:8px;background:var(--primary-50);color:var(--primary-500);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0">${e.nom.charAt(0)}</div>
      <div style="flex:1">
        <div style="font-size:13px;font-weight:500">${e.nom}</div>
        <div style="font-size:11px;color:var(--n-500)">${e.secteur} · ${e.nbUsers} utilisateurs</div>
      </div>
      ${statutBadge(e.actif)}
    </div>
  `).join('');
}

/* ======================================================
   ENTREPRISES
   ====================================================== */
function renderEntreprises() {
  document.getElementById('tbody-entreprises').innerHTML = entreprises.map(e => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:32px;height:32px;border-radius:8px;background:var(--primary-50);color:var(--primary-500);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">${e.nom.charAt(0)}</div>
          <span style="font-weight:600;font-size:13px">${e.nom}</span>
        </div>
      </td>
      <td style="font-size:13px;color:var(--n-700)">${e.secteur}</td>
      <td style="font-size:13px;color:var(--n-700)">${e.nbUsers}</td>
      <td><span class="mono text-xs text-muted">${e.email}</span></td>
      <td>${statutBadge(e.actif)}</td>
      <td>
        <button class="btn btn-ghost btn-sm" onclick="toggleActif('entreprise', ${e.id})">
          ${e.actif ? 'Désactiver' : 'Activer'}
        </button>
      </td>
    </tr>
  `).join('');
}

function creerEntreprise() {
  const nom = document.getElementById('e-nom').value.trim();
  if (!nom) { document.getElementById('e-err').style.display = 'block'; return; }
  entreprises.push({
    id: Date.now(),
    nom,
    secteur: document.getElementById('e-secteur').value.trim() || '—',
    email:   document.getElementById('e-email').value.trim()   || '—',
    nbUsers: 0, actif: true
  });
  fermerModal('modal-entreprise');
  document.getElementById('e-nom').value = '';
  document.getElementById('e-secteur').value = '';
  document.getElementById('e-email').value = '';
  document.getElementById('e-err').style.display = 'none';
  renderEntreprises();
  renderDashboard();
}

/* ======================================================
   UTILISATEURS
   ====================================================== */
function renderUtilisateurs() {
  // Mettre à jour le select entreprises dans le modal
  const sel = document.getElementById('u-entreprise');
  sel.innerHTML = entreprises.filter(e => e.actif).map(e => `<option>${e.nom}</option>`).join('');

  document.getElementById('tbody-utilisateurs').innerHTML = utilisateurs.map(u => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:28px;height:28px;border-radius:50%;background:var(--primary-100);color:var(--primary-700);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600">${u.prenom.charAt(0)}</div>
          <span style="font-weight:500;font-size:13px">${u.prenom} ${u.nom}</span>
        </div>
      </td>
      <td><span class="mono text-xs text-muted">${u.email}</span></td>
      <td style="font-size:13px;color:var(--n-700)">${u.entreprise}</td>
      <td>${statutBadge(u.actif)}</td>
      <td><span class="mono text-xs text-muted">${u.date}</span></td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn btn-ghost btn-sm" onclick="toggleActif('utilisateur', ${u.id})">
            ${u.actif ? 'Désactiver' : 'Activer'}
          </button>
          <button class="btn btn-secondary btn-sm" onclick="ouvrirReset('${u.email}')">Réinit. MDP</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function creerUtilisateur() {
  const prenom = document.getElementById('u-prenom').value.trim();
  const email  = document.getElementById('u-email').value.trim();
  if (!prenom || !email) { document.getElementById('u-err').style.display = 'block'; return; }
  utilisateurs.push({
    id: Date.now(),
    prenom, email,
    nom:        document.getElementById('u-nom').value.trim(),
    entreprise: document.getElementById('u-entreprise').value,
    actif: true, date: '25 avr. 2026'
  });
  fermerModal('modal-utilisateur');
  ['u-prenom','u-nom','u-email'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('u-err').style.display = 'none';
  renderUtilisateurs();
  renderDashboard();
}

/* ======================================================
   TECHNICIENS
   ====================================================== */
function renderTechniciens() {
  // Construire les checkboxes de rôles
  document.getElementById('roles-checkboxes').innerHTML = ROLES_TECH.map(r => `
    <button class="filter-btn" id="role-${r}" onclick="toggleRole('${r}', this)">
      ${r.replace(/_/g, ' ')}
    </button>
  `).join('');
  rolesSelectionnes = [];

  document.getElementById('tbody-techniciens').innerHTML = techniciens.map(t => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:28px;height:28px;border-radius:50%;background:var(--success-light);color:var(--success-text);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600">${t.prenom.charAt(0)}</div>
          <span style="font-weight:500;font-size:13px">${t.prenom} ${t.nom}</span>
        </div>
      </td>
      <td><span class="mono text-xs text-muted">${t.email}</span></td>
      <td>
        <div style="display:flex;gap:4px;flex-wrap:wrap">
          ${t.roles.map(r => `<span class="badge badge-default" style="font-size:10px">${r.replace(/_/g,' ')}</span>`).join('')}
        </div>
      </td>
      <td>${statutBadge(t.actif)}</td>
      <td><span class="mono text-xs text-muted">${t.date}</span></td>
      <td>
        <button class="btn btn-ghost btn-sm" onclick="toggleActif('technicien', ${t.id})">
          ${t.actif ? 'Désactiver' : 'Activer'}
        </button>
      </td>
    </tr>
  `).join('');
}

function toggleRole(r, btn) {
  if (rolesSelectionnes.includes(r)) {
    rolesSelectionnes = rolesSelectionnes.filter(x => x !== r);
    btn.classList.remove('active');
  } else {
    rolesSelectionnes.push(r);
    btn.classList.add('active');
  }
}

function creerTechnicien() {
  const prenom = document.getElementById('tech-prenom').value.trim();
  const email  = document.getElementById('tech-email').value.trim();
  if (!prenom || !email) { document.getElementById('tech-err').style.display = 'block'; return; }
  techniciens.push({
    id: Date.now(),
    prenom, email,
    nom:   document.getElementById('tech-nom').value.trim(),
    roles: [...rolesSelectionnes],
    actif: true, date: '25 avr. 2026'
  });
  fermerModal('modal-technicien');
  ['tech-prenom','tech-nom','tech-email'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('tech-err').style.display = 'none';
  renderTechniciens();
  renderDashboard();
}

/* ======================================================
   ACTIVER / DÉSACTIVER
   ====================================================== */
function toggleActif(type, id) {
  if (type === 'entreprise')  entreprises  = entreprises.map(e  => e.id===id ? {...e,  actif:!e.actif}  : e);
  if (type === 'utilisateur') utilisateurs = utilisateurs.map(u => u.id===id ? {...u,  actif:!u.actif}  : u);
  if (type === 'technicien')  techniciens  = techniciens.map(t  => t.id===id ? {...t,  actif:!t.actif}  : t);
  if (type === 'entreprise')  renderEntreprises();
  if (type === 'utilisateur') renderUtilisateurs();
  if (type === 'technicien')  renderTechniciens();
  renderDashboard();
}

/* ======================================================
   RÉINITIALISATION MOT DE PASSE
   ====================================================== */
function ouvrirReset(email) {
  document.getElementById('reset-email').textContent = email;
  document.getElementById('reset-success').style.display = 'none';
  document.getElementById('reset-footer').style.display  = 'flex';
  ouvrirModal('modal-reset');
}

function confirmerReset() {
  document.getElementById('reset-success').style.display = 'flex';
  document.getElementById('reset-footer').style.display  = 'none';
}

/* ======================================================
   MODALS HELPERS
   ====================================================== */
function ouvrirModal(id) {
  document.getElementById(id).classList.add('open');
}
function fermerModal(id) {
  document.getElementById(id).classList.remove('open');
}
// Fermer en cliquant sur l'overlay
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

/* ======================================================
   INITIALISATION
   ====================================================== */
renderDashboard();
