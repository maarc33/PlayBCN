const botoMenu = document.getElementById("boto-menu"); // agafem el botó del DOM pel seu id
const menu = document.getElementById("menu");           // agafem el menú pel seu id

// Funció que obre o tanca el menú
function alternaMenu() {
  const obert = menu.classList.toggle("obert");         // toggle: si té la classe la treu, si no la posa; retorna true/false
  botoMenu.setAttribute("aria-expanded", obert);        // avisa els lectors de pantalla de si està obert (true) o tancat (false)
}

// Funció que tanca el menú
function tancaMenu() {
  menu.classList.remove("obert");                       // treu la classe: el menú s'amaga
  botoMenu.setAttribute("aria-expanded", "false");      // actualitza l'estat per a accessibilitat
}

// Comprovem que existeixen (així no dona error si una pàgina no té menú)
if (botoMenu && menu) {
  botoMenu.addEventListener("click", alternaMenu);      // en clicar el botó, obre/tanca el menú

  // En clicar qualsevol enllaç del menú, el tanquem (útil quan l'enllaç és dins la mateixa pàgina)
  menu.querySelectorAll("a").forEach(function (enllac) { // recorre tots els <a> del menú
    enllac.addEventListener("click", tancaMenu);         // a cadascun, en clicar-lo, tanca el menú
  });

  // Amb la tecla Escape, el menú es tanca
  document.addEventListener("keydown", function (event) { // escolta les tecles premudes a tota la pàgina
    if (event.key === "Escape") {                        // si la tecla és Escape...
      tancaMenu();                                       // ...tanca el menú
    }
  });
}