/* ======================================================
   GESTION DE LA CONNEXION (page index.html)
   ====================================================== */

// Connexion manuelle (login textuel)
function doLogin() {
  const login = document.getElementById('login-input').value.trim().toLowerCase();
  const pwd   = document.getElementById('pwd-input').value;
  const error = document.getElementById('login-error');

  // Validation minimale
  if (!login || pwd.length < 4) {
    error.style.display = 'flex';
    return;
  }

  // Redirection selon le rôle
  if (login === 'client')     { window.location.href = 'client.html';     return; }
  if (login === 'technicien') { window.location.href = 'technicien.html'; return; }
  if (login === 'admin')      { window.location.href = 'admin.html';      return; }

  // Identifiant inconnu
  error.style.display = 'flex';
}

// Appuyer sur Entrée dans le formulaire
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') doLogin();
});
