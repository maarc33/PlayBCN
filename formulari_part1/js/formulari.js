// ========== 1. ELEMENTS DE LA PÀGINA ==========

const formulari = document.getElementById("formulari");                      // El formulari sencer
const zonaResum = document.getElementById("resum");                          // Zona on sortirà el resum de dades
const botoEsborrar = document.getElementById("esborrar");                    // Botó Esborrar
const botoEnviar = document.getElementById("enviar");                        // Botó Enviar
const botoMostraContrasenya = document.getElementById("mostra-contrasenya"); // Botó Mostra de la contrasenya
const botoMostraConfirmacio = document.getElementById("mostra-confirmacio"); // Botó Mostra de la confirmació

// Botons que NO s'han de bloquejar quan un camp és incorrecte 
const botonsLliures = [botoEsborrar, botoEnviar, botoMostraContrasenya, botoMostraConfirmacio];
const SIGNES_ESPECIALS = "!@#$%&?"; // Signes especials acceptats a la contrasenya
let campPendent = null; // Nom del camp que s'ha de corregir abans de continuar (null = cap)


// ( 2. DEFINICIÓ DELS CAMPS )

// Agrupa en un objecte l'input, el seu <span> d'error i la funció que el valida
function creaCamp(id, funcioValida) {
  return {
    element: document.getElementById(id),         // L'input, select o checkbox
    error: document.getElementById("error-" + id), // El span on s'escriu el missatge d'error
    valida: funcioValida                           // Funció que retorna el missatge d'error ("" si és vàlid)
  };
}

// Un objecte amb tots els camps. L'ordre és el mateix que al formulari.
const camps = {
  nom: creaCamp("nom", function () {
    return errorNom(camps.nom.element.value);
  }),
  edat: creaCamp("edat", function () {
    return errorEdat(camps.edat.element.value);
  }),
  cp: creaCamp("cp", function () {
    return errorCodiPostal(camps.cp.element.value);
  }),
  correu: creaCamp("correu", function () {
    return errorCorreu(camps.correu.element.value);
  }),
  contrasenya: creaCamp("contrasenya", function () {
    return errorContrasenya(camps.contrasenya.element.value);
  }),
  confirmacio: creaCamp("confirmacio", function () {
    return errorConfirmacio(camps.confirmacio.element.value, camps.contrasenya.element.value);
  }),
  privacitat: creaCamp("privacitat", function () {
    return errorPrivacitat(camps.privacitat.element.checked);
  })
};


// ( 3. FUNCIONS AUXILIARS PER A CARÀCTERS )

// Un caràcter és dígit si està entre "0" i "9"
function esDigit(c) {
  return c >= "0" && c <= "9";
}

// És majúscula si no canvia en passar a majúscula però sí en passar a minúscula (així no compta "1" ni "!")
function esMajuscula(c) {
  return c === c.toUpperCase() && c !== c.toLowerCase();
}

// El mateix al revés per a les minúscules
function esMinuscula(c) {
  return c === c.toLowerCase() && c !== c.toUpperCase();
}

// És signe especial si és dins de la llista SIGNES_ESPECIALS
function esSignEspecial(c) {
  return SIGNES_ESPECIALS.includes(c);
}


// ( 4. FUNCIONS DE VALIDACIÓ )
// Totes reben el valor del camp i retornen un text amb l'error, o "" si és correcte.

// --- Nom i cognoms: només cal que no estigui buit (les majúscules les posa posaMajuscules) ---
function errorNom(valor) {
  if (valor.trim() === "") {              // trim() treu els espais de davant i de darrere
    return "Escriu el teu nom i cognoms.";
  }
  return "";
}

// --- Rang d'edat: no es pot deixar "Selecciona una opció" (el seu value és "") ---
function errorEdat(valor) {
  if (valor === "") {
    return "Selecciona un rang d'edat.";
  }
  return "";
}

// --- Codi postal: exactament 5 dígits ---
function errorCodiPostal(valor) {
  if (valor === "") {
    return "Escriu el codi postal.";
  }
  for (let i = 0; i < valor.length; i++) {  // Recorrem el text caràcter a caràcter
    if (!esDigit(valor.charAt(i))) {
      return "El codi postal només pot contenir dígits (0-9).";
    }
  }
  if (valor.length !== 5) {
    return "El codi postal ha de tenir exactament 5 dígits.";
  }
  return "";
}

// Correu: una sola @ i, com a mínim, un punt després de l'@ 
function errorCorreu(valor) {
  if (valor === "") {
    return "Escriu el correu electrònic.";
  }
  let nombreArrobes = 0;                    // Comptador d'arrobes
  for (let i = 0; i < valor.length; i++) {
    if (valor.charAt(i) === "@") {
      nombreArrobes++;
    }
  }
  if (nombreArrobes !== 1) {
    return "El correu ha de tenir una sola @.";
  }
  const textDespresArroba = valor.slice(valor.indexOf("@") + 1); // Tot el que hi ha després de l'@
  if (!textDespresArroba.includes(".")) {
    return "Hi ha d'haver com a mínim un punt després de l'@.";
  }
  return "";
}

// --- Contrasenya: 8 caràcters mínim, 1 majúscula, 1 minúscula, 2 dígits i 1 signe especial ---
function errorContrasenya(valor) {
  if (valor === "") {
    return "Escriu una contrasenya.";
  }
  let majuscules = 0, minuscules = 0, digits = 0, especials = 0; // Comptadors de cada tipus
  for (let i = 0; i < valor.length; i++) {
    const c = valor.charAt(i);              // Caràcter actual
    if (esMajuscula(c)) majuscules++;
    else if (esMinuscula(c)) minuscules++;
    else if (esDigit(c)) digits++;
    else if (esSignEspecial(c)) especials++;
  }
  const falta = [];                         // Llista del que encara no es compleix
  if (valor.length < 8) falta.push("mínim 8 caràcters");
  if (majuscules < 1) falta.push("una majúscula");
  if (minuscules < 1) falta.push("una minúscula");
  if (digits < 2) falta.push("dos dígits");
  if (especials < 1) falta.push("un signe especial (" + SIGNES_ESPECIALS + ")");
  if (falta.length > 0) {
    return "Falta: " + falta.join(", ") + ".";
  }
  return "";
}

// --- Confirmació: ha de coincidir amb la contrasenya ---
function errorConfirmacio(valor, contrasenya) {
  if (valor === "") {
    return "Repeteix la contrasenya.";
  }
  if (valor !== contrasenya) {
    return "Les contrasenyes no coincideixen.";
  }
  return "";
}

// --- Privacitat: el checkbox ha d'estar marcat ---
function errorPrivacitat(marcat) {
  if (!marcat) {
    return "Has d'acceptar la política de privacitat per poder enviar.";
  }
  return "";
}


// ( 5. MOSTRAR / AMAGAR ERRORS )

// Escriu (o esborra) el missatge d'error d'un camp i li posa (o treu) l'aspecte d'invàlid
function mostraError(camp, missatge) {
  camp.error.textContent = missatge;                  // Text sota el camp
  if (missatge === "") {
    camp.element.classList.remove("invalid");         // Treu la vora vermella
    camp.element.removeAttribute("aria-invalid");     // Accessibilitat: ja no és invàlid
  } else {
    camp.element.classList.add("invalid");            // Vora vermella (definida al CSS)
    camp.element.setAttribute("aria-invalid", "true"); // Accessibilitat: avisa els lectors de pantalla
  }
}

// Valida un camp pel seu nom, mostra l'error i retorna true/false
function validaCamp(nomCamp) {
  const camp = camps[nomCamp];
  const missatge = camp.valida();   // Executa la validació d'aquest camp
  mostraError(camp, missatge);      // Mostra o esborra l'error
  return missatge === "";           // true si no hi ha error
}

// Posa en majúscula la primera lletra de cada paraula del nom (i la resta en minúscula)
function posaMajuscules() {
  const paraules = camps.nom.element.value.split(" "); // Separa el text per espais
  const resultat = [];
  for (let i = 0; i < paraules.length; i++) {
    const paraula = paraules[i];
    if (paraula !== "") {                              // Ignora els espais repetits
      resultat.push(paraula.charAt(0).toUpperCase() + paraula.slice(1).toLowerCase());
    }
  }
  camps.nom.element.value = resultat.join(" ");        // Torna a escriure el nom ja corregit
}


// ( 6. VALIDACIÓ PROGRESSIVA (esdeveniments) )

// S'executa quan l'usuari SURT d'un camp (esdeveniment blur)
function alSortirDelCamp(event, nomCamp) {
  // Si va cap a un botó "lliure" (Esborrar, Enviar, Mostra), no el bloquegem
  if (botonsLliures.includes(event.relatedTarget)) {
    return;
  }
  // Si ja hi ha un altre camp pendent de corregir, aquest només ha rebut el focus de passada: l'ignorem
  if (campPendent !== null && campPendent !== nomCamp) {
    return;
  }
  if (nomCamp === "nom") {
    posaMajuscules();                                  // Primer arreglem les majúscules del nom
  }
  const valid = validaCamp(nomCamp);
  if (!valid) {
    campPendent = nomCamp;                             // Aquest camp s'ha de corregir
    setTimeout(function () {                           // Tornem el cursor al camp (amb un petit retard perquè funcioni a tots els navegadors)
      camps[nomCamp].element.focus();
    }, 0);
  } else if (campPendent === nomCamp) {
    campPendent = null;                                // Ja està corregit: es pot continuar
  }
}

// S'executa MENTRE l'usuari escriu o canvia el camp (input / change)
function alCanviarElCamp(nomCamp) {
  const teError = camps[nomCamp].error.textContent !== "";
  if (teError) {                                       // Només tornem a comprovar si ja es veia un error,
    const valid = validaCamp(nomCamp);                 // així l'error desapareix en el moment de corregir-lo
    if (valid && campPendent === nomCamp) {
      campPendent = null;
    }
  }
  // Si es canvia la contrasenya i la confirmació ja té text, tornem a comprovar que coincideixin
  if (nomCamp === "contrasenya" && camps.confirmacio.element.value !== "") {
    validaCamp("confirmacio");
  }
}

// Connectem els esdeveniments a cada camp
Object.keys(camps).forEach(function (nomCamp) {
  const element = camps[nomCamp].element;

  if (nomCamp === "privacitat") {                      // El checkbox es valida en marcar/desmarcar
    element.addEventListener("change", function () {
      validaCamp(nomCamp);
    });
    return;                                            // Dins d'un forEach, return = passar al següent
  }

  element.addEventListener("blur", function (event) {  // En sortir del camp
    alSortirDelCamp(event, nomCamp);
  });

  const tipusEsdeveniment = (nomCamp === "edat") ? "change" : "input"; // El select dispara "change"; els inputs, "input"
  element.addEventListener(tipusEsdeveniment, function () {
    alCanviarElCamp(nomCamp);
  });
});


// ( 7. MOSTRAR / AMAGAR CONTRASENYA )

// Canvia l'input entre password (punts) i text (visible) i actualitza el text del botó
function alternaVisibilitat(input, boto) {
  if (input.type === "password") {
    input.type = "text";                // Es veu el text
    boto.textContent = "Amaga";
  } else {
    input.type = "password";            // Torna a mostrar punts
    boto.textContent = "Mostra";
  }
  input.focus();                        // Deixa el cursor a l'input
}

botoMostraContrasenya.addEventListener("click", function () {
  alternaVisibilitat(camps.contrasenya.element, botoMostraContrasenya);
});

botoMostraConfirmacio.addEventListener("click", function () {
  alternaVisibilitat(camps.confirmacio.element, botoMostraConfirmacio);
});


// ( 8. ENVIAR EL FORMULARI )

// Construeix el resum de dades (SENSE contrasenyes) i el mostra
function mostraResum() {
  const selectEdat = camps.edat.element;
  const textEdat = selectEdat.options[selectEdat.selectedIndex].text; // El text visible de l'opció triada

  const dades = [                                      // Parelles [etiqueta, valor]
    ["Nom i cognoms", camps.nom.element.value],
    ["Rang d'edat", textEdat],
    ["Codi postal", camps.cp.element.value],
    ["Correu electrònic", camps.correu.element.value],
    ["Política de privacitat", "Acceptada"]
  ];

  zonaResum.innerHTML = "";                            // Buida el resum anterior (aquí no hi ha dades de l'usuari)

  const titol = document.createElement("h2");
  titol.textContent = "Formulari enviat correctament";

  const llista = document.createElement("ul");
  dades.forEach(function (parella) {
    const li = document.createElement("li");
    const etiqueta = document.createElement("strong");
    etiqueta.textContent = parella[0] + ": ";
    li.appendChild(etiqueta);
    li.appendChild(document.createTextNode(parella[1])); // createTextNode/textContent eviten que es "executi" HTML escrit per l'usuari
    llista.appendChild(li);
  });

  const nota = document.createElement("p");
  nota.textContent = "Per seguretat, les contrasenyes no es mostren.";

  zonaResum.appendChild(titol);
  zonaResum.appendChild(llista);
  zonaResum.appendChild(nota);
  zonaResum.hidden = false;                            // Mostra la zona (abans estava amagada)
  zonaResum.scrollIntoView({ behavior: "smooth" });    // Baixa fins al resum (útil al mòbil)
}

// S'executa en prémer Enviar (o Enter dins d'un camp)
formulari.addEventListener("submit", function (event) {
  event.preventDefault();                              // Evita que el navegador recarregui la pàgina
  posaMajuscules();                                    // Arreglem les majúscules del nom

  let primerInvalid = null;                            // Primer camp amb error (per posar-hi el cursor)
  Object.keys(camps).forEach(function (nomCamp) {
    const valid = validaCamp(nomCamp);                 // Validem TOTS els camps perquè es vegin tots els errors
    if (!valid && primerInvalid === null) {
      primerInvalid = nomCamp;
    }
  });

  if (primerInvalid !== null) {                        // Hi ha errors: no s'envia
    zonaResum.innerHTML = "";                          // Amaguem qualsevol resum anterior
    zonaResum.hidden = true;
    campPendent = (primerInvalid === "privacitat") ? null : primerInvalid; // El checkbox no bloqueja el focus
    camps[primerInvalid].element.focus();              // Cursor al primer camp incorrecte
    return;
  }

  campPendent = null;
  mostraResum();                                       // Tot correcte: confirmació i resum
});


// ( 9. ESBORRAR EL FORMULARI )

// Deixa el formulari com si fos nou
function esborraFormulari() {
  formulari.reset();                                   // Buida inputs, torna el select a "Selecciona una opció" i desmarca el checkbox

  Object.keys(camps).forEach(function (nomCamp) {
    mostraError(camps[nomCamp], "");                   // Esborra missatges i vores vermelles
  });

  campPendent = null;                                  // Cap camp pendent

  camps.contrasenya.element.type = "password";         // Torna a amagar les contrasenyes
  camps.confirmacio.element.type = "password";
  botoMostraContrasenya.textContent = "Mostra";        // Restableix el text dels botons
  botoMostraConfirmacio.textContent = "Mostra";

  zonaResum.innerHTML = "";                            // Buida i amaga el resum
  zonaResum.hidden = true;
}

botoEsborrar.addEventListener("click", esborraFormulari); // Sense parèntesis: passem la funció, no l'executem