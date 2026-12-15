// =====================================================================
// incidents.js · Formulari d'incidències de PlayBCN (pagines/contacte.html)
// Adaptat del formulari de la Part 1: mateixes validacions, sense
// expressions regulars i sense camps de contrasenya.
// Necessita dades.js (ESPAIS i TIPOLOGIES), que es carrega abans.
// =====================================================================


// ========== 1. ELEMENTS DE LA PÀGINA ==========

const formulari = document.getElementById("formulari");     // El formulari sencer
const zonaResum = document.getElementById("resum");         // Zona on sortirà el resum de la incidència
const botoEsborrar = document.getElementById("esborrar");   // Botó Esborrar
const botoEnviar = document.getElementById("enviar");       // Botó Enviar

// Botons que NO s'han de bloquejar quan un camp és incorrecte
const botonsLliures = [botoEsborrar, botoEnviar];
const MIN_DESCRIPCIO = 10; // Nombre mínim de caràcters de la descripció
let campPendent = null;    // Nom del camp que s'ha de corregir abans de continuar (null = cap)


// ========== 2. SELECTOR D'ESPAIS (a partir de dades.js) ==========

const selectEspai = document.getElementById("espai");

// Omple el <select> amb tots els espais, agrupats per tipologia
function ompleSelectorEspais() {
  if (typeof ESPAIS === "undefined" || typeof TIPOLOGIES === "undefined") {
    return; // Si dades.js no s'ha carregat, no fem res (així no dona error)
  }

  const jaAfegits = [];                                     // Ids dels espais que ja tenen grup

  TIPOLOGIES.forEach(function (tipologia) {
    // Espais d'aquesta tipologia, en ordre alfabètic
    const espaisDelGrup = ESPAIS
      .filter(function (espai) { return espai.tipologia === tipologia.clau; })
      .sort(function (a, b) { return a.nom.localeCompare(b.nom, "ca"); });

    if (espaisDelGrup.length === 0) {
      return;                                               // Tipologia sense espais: no creem el grup
    }

    const grup = document.createElement("optgroup");        // Grup visual dins el desplegable
    grup.label = tipologia.nom;

    espaisDelGrup.forEach(function (espai) {
      const opcio = document.createElement("option");
      opcio.value = espai.id;                               // El value és l'id de l'espai
      opcio.textContent = espai.nom;                        // El text visible és el nom
      grup.appendChild(opcio);
      jaAfegits.push(espai.id);
    });

    selectEspai.appendChild(grup);
  });

  // Espais amb una tipologia que no és a TIPOLOGIES: no els volem perdre
  const orfes = ESPAIS.filter(function (espai) {
    return !jaAfegits.includes(espai.id);
  });
  if (orfes.length > 0) {
    const grupAltres = document.createElement("optgroup");
    grupAltres.label = "Altres";
    orfes.forEach(function (espai) {
      const opcio = document.createElement("option");
      opcio.value = espai.id;
      opcio.textContent = espai.nom;
      grupAltres.appendChild(opcio);
    });
    selectEspai.appendChild(grupAltres);
  }
}

// Si venim de la fitxa d'un espai (contacte.html?espai=ID), el deixem preseleccionat
function preseleccionaEspai() {
  const parametres = new URLSearchParams(window.location.search);
  const idEspai = parametres.get("espai");
  if (idEspai === null || idEspai === "") {
    return;
  }
  for (let i = 0; i < selectEspai.options.length; i++) {
    if (selectEspai.options[i].value === idEspai) {         // Només si l'id existeix de debò
      selectEspai.value = idEspai;
      return;
    }
  }
}

// Busca un espai de dades.js pel seu id (retorna l'objecte o null)
function trobaEspai(id) {
  if (typeof ESPAIS === "undefined") {
    return null;
  }
  for (let i = 0; i < ESPAIS.length; i++) {
    if (ESPAIS[i].id === id) {
      return ESPAIS[i];
    }
  }
  return null;
}

ompleSelectorEspais();
preseleccionaEspai();


// ========== 3. DEFINICIÓ DELS CAMPS ==========

// Agrupa en un objecte l'input, el seu <span> d'error i la funció que el valida
function creaCamp(id, funcioValida) {
  return {
    element: document.getElementById(id),          // L'input, select, textarea o checkbox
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
  espai: creaCamp("espai", function () {
    return errorEspai(camps.espai.element.value);
  }),
  tipus: creaCamp("tipus", function () {
    return errorTipus(camps.tipus.element.value);
  }),
  descripcio: creaCamp("descripcio", function () {
    return errorDescripcio(camps.descripcio.element.value);
  }),
  privacitat: creaCamp("privacitat", function () {
    return errorPrivacitat(camps.privacitat.element.checked);
  })
};


// ========== 4. FUNCIONS AUXILIARS PER A CARÀCTERS ==========

// Un caràcter és dígit si està entre "0" i "9"
function esDigit(c) {
  return c >= "0" && c <= "9";
}


// ========== 5. FUNCIONS DE VALIDACIÓ ==========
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

// --- Correu: una sola @ i, com a mínim, un punt després de l'@ ---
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

// --- Espai esportiu: cal triar-ne un ---
function errorEspai(valor) {
  if (valor === "") {
    return "Selecciona l'espai esportiu.";
  }
  return "";
}

// --- Tipus d'incidència: cal triar-ne un ---
function errorTipus(valor) {
  if (valor === "") {
    return "Selecciona el tipus d'incidència.";
  }
  return "";
}

// --- Descripció: no pot estar buida i ha de tenir un mínim de caràcters ---
function errorDescripcio(valor) {
  const text = valor.trim();
  if (text === "") {
    return "Descriu breument la incidència.";
  }
  if (text.length < MIN_DESCRIPCIO) {
    return "La descripció és massa curta (mínim " + MIN_DESCRIPCIO + " caràcters).";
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


// ========== 6. MOSTRAR / AMAGAR ERRORS ==========

// Escriu (o esborra) el missatge d'error d'un camp i li posa (o treu) l'aspecte d'invàlid
function mostraError(camp, missatge) {
  camp.error.textContent = missatge;                   // Text sota el camp
  if (missatge === "") {
    camp.element.classList.remove("invalid");          // Treu la vora vermella
    camp.element.removeAttribute("aria-invalid");      // Accessibilitat: ja no és invàlid
  } else {
    camp.element.classList.add("invalid");             // Vora vermella (classe per al CSS)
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


// ========== 7. VALIDACIÓ PROGRESSIVA (esdeveniments) ==========

// S'executa quan l'usuari SURT d'un camp (esdeveniment blur)
function alSortirDelCamp(event, nomCamp) {
  const destiel = event.relatedTarget;                 // L'element que rep el focus (pot ser null)

  // Si va cap a un botó "lliure" (Esborrar, Enviar), no el bloquegem
  if (botonsLliures.includes(destiel)) {
    return;
  }
  // Si va cap a la capçalera (logo o menú), tampoc el bloquegem: així es pot sortir de la pàgina
  if (destiel && destiel.closest(".capcalera")) {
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

  // Els <select> disparen "change"; els inputs i el textarea, "input"
  const esSelect = (nomCamp === "edat" || nomCamp === "espai" || nomCamp === "tipus");
  const tipusEsdeveniment = esSelect ? "change" : "input";
  element.addEventListener(tipusEsdeveniment, function () {
    alCanviarElCamp(nomCamp);
  });
});


// ========== 8. ENVIAR EL FORMULARI ==========

// Construeix el resum de la incidència i el mostra
function mostraResum() {
  const selectEdat = camps.edat.element;
  const textEdat = selectEdat.options[selectEdat.selectedIndex].text;   // El text visible de l'opció triada
  const selectTipus = camps.tipus.element;
  const textTipus = selectTipus.options[selectTipus.selectedIndex].text;

  const espai = trobaEspai(camps.espai.element.value);                  // L'objecte complet de l'espai
  const textEspai = espai ? espai.nom + " (" + espai.barri + ", " + espai.districte + ")"
                          : camps.espai.element.value;

  const dades = [                                      // Parelles [etiqueta, valor]
    ["Nom i cognoms", camps.nom.element.value],
    ["Rang d'edat", textEdat],
    ["Codi postal", camps.cp.element.value],
    ["Correu electrònic", camps.correu.element.value],
    ["Espai esportiu", textEspai],
    ["Tipus d'incidència", textTipus],
    ["Descripció", camps.descripcio.element.value.trim()],
    ["Política de privacitat", "Acceptada"]
  ];

  zonaResum.innerHTML = "";                            // Buida el resum anterior (aquí no hi ha dades de l'usuari)

  const titol = document.createElement("h2");
  titol.textContent = "Incidència registrada correctament";

  const llista = document.createElement("ul");
  dades.forEach(function (parella) {
    const li = document.createElement("li");
    const etiqueta = document.createElement("strong");
    etiqueta.textContent = parella[0] + ": ";
    li.appendChild(etiqueta);
    li.appendChild(document.createTextNode(parella[1])); // createTextNode evita que s'"executi" HTML escrit per l'usuari
    llista.appendChild(li);
  });

  const nota = document.createElement("p");
  nota.textContent = "Versió de demostració: la incidència no s'envia enlloc, només es mostra aquest resum.";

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


// ========== 9. ESBORRAR EL FORMULARI ==========

// Deixa el formulari com si fos nou
function esborraFormulari() {
  formulari.reset();                                   // Buida inputs, torna els selects a la primera opció i desmarca el checkbox

  Object.keys(camps).forEach(function (nomCamp) {
    mostraError(camps[nomCamp], "");                   // Esborra missatges i vores vermelles
  });

  campPendent = null;                                  // Cap camp pendent

  zonaResum.innerHTML = "";                            // Buida i amaga el resum
  zonaResum.hidden = true;
}

botoEsborrar.addEventListener("click", esborraFormulari); // Sense parèntesis: passem la funció, no l'executem