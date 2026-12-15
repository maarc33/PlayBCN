// =====================================================================
// cataleg.js · Catàleg d'espais: filtres, targetes, carrusel i fitxa
// Funciona amb pagines/espais.html i necessita dades.js (TIPOLOGIES i
// ESPAIS) carregat ABANS d'aquest fitxer.
// =====================================================================

// Tot el codi va dins d'una funció que s'executa tot seguida (IIFE).
// Així les variables d'aquest fitxer no xoquen amb les d'altres scripts
// de la mateixa pàgina (per exemple, menu.js també declara "menu").
(function () {
  "use strict"; // el navegador avisa d'errors típics (p. ex. variables sense declarar)

  // ===================================================================
  // 1) CONSTANTS
  // ===================================================================

  // Les fotos de dades.js són "img/Nom.png" i aquesta pàgina és dins de "pagines/",
  // per això cal pujar una carpeta.
  const RUTA_IMATGES = "../";

  // Text que es mostra per a cada estat de manteniment (les claus coincideixen amb dades.js i el CSS)
  const ESTATS = {
    bo: "Bon estat",
    manteniment: "Necessita manteniment",
    incidencia: "Incidència comunicada",
    fora: "Fora de servei"
  };

  // Dies de la setmana. L'ordre d'aquest array és el de Date.getDay(): 0 = diumenge ... 6 = dissabte
  const CODIS_DIA = ["dg", "dl", "dm", "dx", "dj", "dv", "ds"];
  const NOM_DIA = {
    dl: "dilluns", dm: "dimarts", dx: "dimecres", dj: "dijous",
    dv: "divendres", ds: "dissabte", dg: "diumenge"
  };
  // Ordre de les columnes de la taula setmanal (comença en dilluns)
  const DIES_TAULA = ["dl", "dm", "dx", "dj", "dv", "ds", "dg"];

  // Franges horàries: nom per a la taula i expressió per a les frases
  const FRANGES = ["mati", "tarda", "vespre"];
  const NOM_FRANJA = { mati: "Matí", tarda: "Tarda", vespre: "Vespre" };
  const EXPRESSIO_FRANJA = { mati: "al matí", tarda: "a la tarda", vespre: "al vespre" };

  const MISSATGE_INICIAL = "Tria una data i una franja per consultar si l'espai està disponible.";

  // ===================================================================
  // 2) ELEMENTS DEL DOM (els agafem un cop pel seu id)
  // ===================================================================
  const formFiltres = document.getElementById("filtres");
  const cercador = document.getElementById("cercador");
  const selTipologia = document.getElementById("filtre-tipologia");
  const selDistricte = document.getElementById("filtre-districte");
  const selBarri = document.getElementById("filtre-barri");
  const selDia = document.getElementById("filtre-dia");
  const selFranja = document.getElementById("filtre-franja");
  const selManteniment = document.getElementById("filtre-manteniment");
  const botoEsborrar = document.getElementById("esborrar-filtres");
  const botoEsborrarBuit = document.getElementById("esborrar-filtres-buit");

  const llegenda = document.getElementById("llegenda");
  const comptador = document.getElementById("comptador");
  const carrusel = document.getElementById("carrusel");
  const fletxaAnterior = document.getElementById("carrusel-anterior");
  const fletxaSeguent = document.getElementById("carrusel-seguent");
  const senseResultats = document.getElementById("sense-resultats");
  const plantilla = document.getElementById("plantilla-targeta");

  // Elements de la fitxa (finestra modal)
  const fitxa = document.getElementById("fitxa");
  const fitxaFoto = document.getElementById("fitxa-foto");
  const fitxaPeu = document.getElementById("fitxa-peu");
  const fitxaMiniatures = document.getElementById("fitxa-miniatures");
  const fitxaTipologia = document.getElementById("fitxa-tipologia");
  const fitxaTitol = document.getElementById("fitxa-titol");
  const fitxaUbicacio = document.getElementById("fitxa-ubicacio");
  const fitxaEstat = document.getElementById("fitxa-estat");
  const fitxaDescripcio = document.getElementById("fitxa-descripcio");
  const fitxaAcces = document.getElementById("fitxa-acces");
  const fitxaData = document.getElementById("fitxa-data");
  const fitxaFranja = document.getElementById("fitxa-franja");
  const fitxaResultat = document.getElementById("fitxa-resultat");
  const fitxaTaula = document.getElementById("fitxa-taula");
  const fitxaAvisos = document.getElementById("fitxa-avisos");
  const fitxaIncidencia = document.getElementById("fitxa-incidencia");

  // Si dades.js no s'ha carregat (p. ex. l'ordre dels <script> és incorrecte), avisem i parem
  if (typeof ESPAIS === "undefined" || typeof TIPOLOGIES === "undefined") {
    comptador.textContent = "No s'han pogut carregar les dades dels espais (dades.js).";
    return; // surt de la funció: la resta del codi no s'executa
  }

  // Cerca ràpida d'una tipologia a partir de la seva clau: TIPOLOGIA_PER_CLAU["basquet"] → { nom, color... }
  const TIPOLOGIA_PER_CLAU = {};
  TIPOLOGIES.forEach(function (tipologia) {
    TIPOLOGIA_PER_CLAU[tipologia.clau] = tipologia;
  });

  let espaiActual = null; // l'espai que té la fitxa oberta

  // ===================================================================
  // 3) FUNCIONS AUXILIARS
  // ===================================================================

  // Passa a minúscules i treu els accents: "Gràcia" → "gracia". Així la cerca troba "gracia" i "Gràcia".
  function normalitza(text) {
    return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  // Tria text blanc o negre segons quin tingui més contrast amb el color de fons (fórmula WCAG).
  // Així l'etiqueta es llegeix bé tant sobre el groc com sobre el blau fosc.
  function colorTextSobre(hex) {
    const nombres = [1, 3, 5].map(function (pos) {
      const canal = parseInt(hex.substr(pos, 2), 16) / 255;
      return canal <= 0.03928 ? canal / 12.92 : Math.pow((canal + 0.055) / 1.055, 2.4);
    });
    const lluminositat = 0.2126 * nombres[0] + 0.7152 * nombres[1] + 0.0722 * nombres[2];
    const contrastBlanc = 1.05 / (lluminositat + 0.05);
    const contrastNegre = (lluminositat + 0.05) / 0.05;
    return contrastBlanc > contrastNegre ? "#ffffff" : "#000000";
  }

  // Dona a un element els colors de la seva tipologia (el CSS els llegeix amb var(--color-tipologia))
  function aplicaColorTipologia(element, tipologia) {
    element.style.setProperty("--color-tipologia", tipologia.color);
    element.style.setProperty("--text-tipologia", colorTextSobre(tipologia.color));
  }

  // Valors diferents (sense repetits) d'un camp, ordenats alfabèticament en català
  function valorsUnics(camp, llista) {
    const vistos = [];
    llista.forEach(function (espai) {
      if (vistos.indexOf(espai[camp]) === -1) vistos.push(espai[camp]);
    });
    return vistos.sort(function (a, b) { return a.localeCompare(b, "ca"); });
  }

  // Afegeix una opció a un <select>
  function afegeixOpcio(select, valor, text) {
    const opcio = document.createElement("option");
    opcio.value = valor;
    opcio.textContent = text;
    select.appendChild(opcio);
  }

  // Uneix una llista en una frase: ["a", "b", "c"] → "a, b i c"
  function uneix(llista) {
    if (llista.length <= 1) return llista.join("");
    return llista.slice(0, -1).join(", ") + " i " + llista[llista.length - 1];
  }

  // Converteix el valor d'un <input type="date"> ("2026-12-19") en un objecte Date.
  // No fem servir new Date("2026-12-19") perquè el interpreta en UTC i pot canviar de dia.
  function dataDelValor(valor) {
    const parts = valor.split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  // "2026-12-19" → "19/12/2026"
  function formatData(valor) {
    const parts = valor.split("-");
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  // Data d'avui en format "AAAA-MM-DD" (per posar-la com a mínim del selector de data)
  function dataAvui() {
    const ara = new Date();
    const mes = String(ara.getMonth() + 1).padStart(2, "0");
    const dia = String(ara.getDate()).padStart(2, "0");
    return ara.getFullYear() + "-" + mes + "-" + dia;
  }

  // Si l'usuari té activada l'opció de reduir animacions, desplacem sense efecte suau
  function movimentSuau() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  }

  // ===================================================================
  // 4) FILTRES: omplir els <select> i la llegenda
  // ===================================================================

  function omplirTipologies() {
    TIPOLOGIES.forEach(function (tipologia) {
      afegeixOpcio(selTipologia, tipologia.clau, tipologia.nom);
    });
  }

  function omplirDistrictes() {
    valorsUnics("districte", ESPAIS).forEach(function (districte) {
      afegeixOpcio(selDistricte, districte, districte);
    });
  }

  // Els barris que es poden triar depenen del districte escollit
  function omplirBarris() {
    const districte = selDistricte.value;
    const espaisDelDistricte = ESPAIS.filter(function (espai) {
      return districte === "" || espai.districte === districte;
    });
    while (selBarri.options.length > 1) selBarri.remove(1); // deixa només "Tots els barris"
    valorsUnics("barri", espaisDelDistricte).forEach(function (barri) {
      afegeixOpcio(selBarri, barri, barri);
    });
    selBarri.value = "";
  }

  // Una "píndola" per tipologia, amb el seu color. En clicar-la, filtra per aquella tipologia.
  function creaLlegenda() {
    TIPOLOGIES.forEach(function (tipologia) {
      const li = document.createElement("li");
      const boto = document.createElement("button");
      boto.type = "button";
      boto.className = "llegenda-boto";
      boto.dataset.clau = tipologia.clau;
      boto.setAttribute("aria-pressed", "false");

      const mostra = document.createElement("span"); // el quadradet de color
      mostra.className = "llegenda-color";
      mostra.style.backgroundColor = tipologia.color;
      mostra.setAttribute("aria-hidden", "true"); // el color és decoratiu: el nom ja és al text

      boto.append(mostra, tipologia.nom);
      li.appendChild(boto);
      llegenda.appendChild(li);
    });
  }

  // ===================================================================
  // 5) FILTRAR ELS ESPAIS
  // ===================================================================

  // L'espai està disponible el dia i la franja indicats? (qualsevol dels dos pot estar buit)
  function teDisponibilitat(espai, dia, franja) {
    if (espai.manteniment === "fora") return false; // fora de servei: mai disponible
    const diesAComprovar = dia ? [dia] : Object.keys(espai.disponibilitat);
    return diesAComprovar.some(function (codi) {
      const franges = espai.disponibilitat[codi] || [];
      return franja ? franges.indexOf(franja) !== -1 : franges.length > 0;
    });
  }

  // Un espai només es mostra si compleix TOTS els filtres que l'usuari ha triat
  function compleixFiltres(espai, text, tipologia, districte, barri, dia, franja, manteniment) {
    if (text !== "" && normalitza(espai.nom).indexOf(text) === -1) return false;
    if (tipologia !== "" && espai.tipologia !== tipologia) return false;
    if (districte !== "" && espai.districte !== districte) return false;
    if (barri !== "" && espai.barri !== barri) return false;
    if (manteniment !== "" && espai.manteniment !== manteniment) return false;
    if ((dia !== "" || franja !== "") && !teDisponibilitat(espai, dia, franja)) return false;
    return true;
  }

  // Llegeix els filtres, calcula quins espais surten i els dibuixa
  function aplicaFiltres() {
    const text = normalitza(cercador.value.trim());
    const resultat = ESPAIS.filter(function (espai) {
      return compleixFiltres(espai, text, selTipologia.value, selDistricte.value,
        selBarri.value, selDia.value, selFranja.value, selManteniment.value);
    });

    // La llegenda marca la tipologia que està filtrant (si n'hi ha)
    llegenda.querySelectorAll(".llegenda-boto").forEach(function (boto) {
      boto.setAttribute("aria-pressed", boto.dataset.clau === selTipologia.value);
    });

    mostraTargetes(resultat);
  }

  function esborraFiltres() {
    formFiltres.reset();  // torna tots els camps al valor inicial
    omplirBarris();       // i la llista de barris, a tots
    aplicaFiltres();
    cercador.focus();     // el botó que s'ha clicat pot desaparèixer: portem el focus al cercador
  }

  // ===================================================================
  // 6) TARGETES I CARRUSEL
  // ===================================================================

  // Crea la targeta d'un espai clonant la <template> de l'HTML
  function creaTargeta(espai) {
    const tipologia = TIPOLOGIA_PER_CLAU[espai.tipologia];
    const targeta = plantilla.content.cloneNode(true).querySelector(".targeta");

    targeta.dataset.id = espai.id;                 // guardem l'id per saber quina fitxa obrir
    aplicaColorTipologia(targeta, tipologia);

    const foto = targeta.querySelector(".targeta-foto");
    foto.src = RUTA_IMATGES + espai.fotos[0];
    foto.alt = ""; // el nom de l'espai ja surt a continuació com a text: un alt amb el mateix nom es llegiria dues vegades

    targeta.querySelector(".etiqueta-tipologia").textContent = tipologia.nom;
    targeta.querySelector(".targeta-nom").textContent = espai.nom;
    targeta.querySelector(".targeta-lloc").textContent = espai.districte + " · " + espai.barri;

    const estat = targeta.querySelector(".estat");
    estat.textContent = ESTATS[espai.manteniment] || espai.manteniment;
    estat.classList.add("estat-" + espai.manteniment);

    return targeta;
  }

  // Dibuixa les targetes del carrusel, el comptador i el missatge de "cap resultat"
  function mostraTargetes(llista) {
    const fragment = document.createDocumentFragment(); // les afegim aquí i les posem al DOM d'un sol cop
    llista.forEach(function (espai) {
      fragment.appendChild(creaTargeta(espai));
    });
    carrusel.replaceChildren(fragment);
    carrusel.scrollLeft = 0;

    if (llista.length === 0) {
      comptador.textContent = "Cap espai trobat";
    } else if (llista.length === 1) {
      comptador.textContent = "1 espai trobat";
    } else {
      comptador.textContent = llista.length + " espais trobats";
    }

    const buit = llista.length === 0;
    senseResultats.hidden = !buit;
    carrusel.parentElement.hidden = buit; // amaga el carrusel i les fletxes si no hi ha res

    actualitzaFletxes();
  }

  // Desplaça el carrusel gairebé una "pàgina" cap a l'esquerra (-1) o la dreta (1)
  function desplacaCarrusel(sentit) {
    carrusel.scrollBy({ left: sentit * carrusel.clientWidth * 0.9, behavior: movimentSuau() });
  }

  // Marca les fletxes com a inactives quan som a un extrem.
  // Fem servir aria-disabled (i no disabled) perquè el botó no perdi el focus del teclat.
  function actualitzaFletxes() {
    const maxim = carrusel.scrollWidth - carrusel.clientWidth;
    fletxaAnterior.setAttribute("aria-disabled", carrusel.scrollLeft <= 1);
    fletxaSeguent.setAttribute("aria-disabled", carrusel.scrollLeft >= maxim - 1);
  }

  // ===================================================================
  // 7) FITXA DE L'ESPAI
  // ===================================================================

  // Mostra la foto número "index" a la galeria i marca la miniatura activa
  function mostraFoto(index) {
    const fotos = espaiActual.fotos;
    fitxaFoto.src = RUTA_IMATGES + fotos[index];
    fitxaFoto.alt = "Fotografia de " + espaiActual.nom;
    fitxaPeu.textContent = "Foto " + (index + 1) + " de " + fotos.length;
    fitxaMiniatures.querySelectorAll("button").forEach(function (boto, i) {
      boto.setAttribute("aria-current", i === index);
    });
  }

  // Crea una miniatura per cada foto (només si n'hi ha més d'una)
  function creaMiniatures(espai) {
    fitxaMiniatures.replaceChildren();
    fitxaMiniatures.hidden = espai.fotos.length < 2;
    if (espai.fotos.length < 2) return;

    espai.fotos.forEach(function (ruta, index) {
      const li = document.createElement("li");
      const boto = document.createElement("button");
      boto.type = "button";
      boto.className = "miniatura";
      boto.setAttribute("aria-label", "Mostra la foto " + (index + 1));
      boto.addEventListener("click", function () { mostraFoto(index); });

      const imatge = document.createElement("img");
      imatge.src = RUTA_IMATGES + ruta;
      imatge.alt = "";
      imatge.loading = "lazy";

      boto.appendChild(imatge);
      li.appendChild(boto);
      fitxaMiniatures.appendChild(li);
    });
  }

  // Omple la taula setmanal: una fila per franja i una columna per dia
  function creaTaulaDisponibilitat(espai) {
    fitxaTaula.replaceChildren();
    FRANGES.forEach(function (franja) {
      const fila = document.createElement("tr");

      const capcalera = document.createElement("th");
      capcalera.scope = "row";
      capcalera.textContent = NOM_FRANJA[franja];
      fila.appendChild(capcalera);

      DIES_TAULA.forEach(function (codi) {
        const franges = espai.disponibilitat[codi] || [];
        const disponible = espai.manteniment !== "fora" && franges.indexOf(franja) !== -1;
        const cela = document.createElement("td");
        cela.className = disponible ? "si" : "no";

        const simbol = document.createElement("span"); // ✓ o ✕ (visual)
        simbol.setAttribute("aria-hidden", "true");
        simbol.textContent = disponible ? "✓" : "✕";

        const text = document.createElement("span");   // text per als lectors de pantalla
        text.className = "visualment-ocult";
        text.textContent = disponible ? "Disponible" : "No disponible";

        cela.append(simbol, text);
        fila.appendChild(cela);
      });

      fitxaTaula.appendChild(fila);
    });
  }

  function creaAvisos(espai) {
    fitxaAvisos.replaceChildren();
    const avisos = espai.avisos || [];
    if (avisos.length === 0) {
      const li = document.createElement("li");
      li.className = "sense-avisos";
      li.textContent = "Aquest espai no té avisos.";
      fitxaAvisos.appendChild(li);
      return;
    }
    avisos.forEach(function (aviso) {
      const li = document.createElement("li");
      li.textContent = aviso.trim();
      fitxaAvisos.appendChild(li);
    });
  }

  // Obre la fitxa de l'espai amb l'id indicat
  function obreFitxa(id) {
    const espai = ESPAIS.find(function (e) { return e.id === id; });
    if (!espai) return;
    espaiActual = espai;

    const tipologia = TIPOLOGIA_PER_CLAU[espai.tipologia];
    aplicaColorTipologia(fitxa, tipologia);

    fitxaTipologia.textContent = tipologia.nom;
    fitxaTitol.textContent = espai.nom;
    fitxaUbicacio.textContent = espai.adreca + " · " + espai.barri + " (" + espai.districte + ")";
    fitxaEstat.className = "estat estat-" + espai.manteniment;
    fitxaEstat.textContent = ESTATS[espai.manteniment] || espai.manteniment;
    fitxaDescripcio.textContent = espai.descripcio;
    fitxaAcces.textContent = espai.acces;

    creaMiniatures(espai);
    mostraFoto(0);

    // La consulta de disponibilitat torna a començar de zero
    fitxaData.value = "";
    fitxaData.min = dataAvui();
    fitxaFranja.value = "";
    fitxaResultat.className = "resultat-disponibilitat";
    fitxaResultat.textContent = MISSATGE_INICIAL;
    creaTaulaDisponibilitat(espai);

    creaAvisos(espai);

    // El formulari de contacte podrà preseleccionar l'espai amb aquest paràmetre
    fitxaIncidencia.href = "contacte.html?espai=" + encodeURIComponent(espai.id);

    fitxa.showModal(); // obre la finestra modal (bloqueja la resta de la pàgina)
    fitxa.scrollTop = 0;
  }

  // Respon "està disponible?" segons la data i la franja triades a la fitxa
  function consultaDisponibilitat() {
    if (!espaiActual) return;
    const valorData = fitxaData.value;
    const franja = fitxaFranja.value;
    let text;
    let classe = "";

    if (valorData === "") {
      text = MISSATGE_INICIAL;
    } else {
      const codiDia = CODIS_DIA[dataDelValor(valorData).getDay()];
      const quan = "el " + NOM_DIA[codiDia] + " " + formatData(valorData);
      const franges = espaiActual.disponibilitat[codiDia] || [];

      if (espaiActual.manteniment === "fora") {
        text = "L'espai està temporalment fora de servei " + quan + ".";
        classe = "no";
      } else if (franja === "") {
        // Només hi ha data: diem quines franges té lliures aquell dia
        if (franges.length === 0) {
          text = "L'espai no està disponible " + quan + ".";
          classe = "no";
        } else {
          const expressions = FRANGES.filter(function (f) { return franges.indexOf(f) !== -1; })
            .map(function (f) { return EXPRESSIO_FRANJA[f]; });
          text = "L'espai està disponible " + quan + ": " + uneix(expressions) + ".";
          classe = "si";
        }
      } else if (franges.indexOf(franja) !== -1) {
        text = "L'espai està disponible " + quan + " " + EXPRESSIO_FRANJA[franja] + ".";
        classe = "si";
      } else {
        text = "L'espai no està disponible " + quan + " " + EXPRESSIO_FRANJA[franja] + ".";
        classe = "no";
      }
    }

    fitxaResultat.className = "resultat-disponibilitat " + classe;
    fitxaResultat.textContent = text;
  }

  // ===================================================================
  // 8) ESDEVENIMENTS
  // ===================================================================

  // El formulari de filtres no s'ha d'enviar mai (no hi ha servidor)
  formFiltres.addEventListener("submit", function (event) {
    event.preventDefault();
  });

  cercador.addEventListener("input", aplicaFiltres); // filtra mentre s'escriu

  [selTipologia, selBarri, selDia, selFranja, selManteniment].forEach(function (select) {
    select.addEventListener("change", aplicaFiltres);
  });

  selDistricte.addEventListener("change", function () {
    omplirBarris(); // primer actualitzem els barris del districte nou...
    aplicaFiltres(); // ...i després filtrem
  });

  botoEsborrar.addEventListener("click", esborraFiltres);
  botoEsborrarBuit.addEventListener("click", esborraFiltres);

  // Clic a una "píndola" de la llegenda: filtra per aquella tipologia (un segon clic treu el filtre)
  llegenda.addEventListener("click", function (event) {
    const boto = event.target.closest(".llegenda-boto");
    if (!boto) return;
    selTipologia.value = selTipologia.value === boto.dataset.clau ? "" : boto.dataset.clau;
    aplicaFiltres();
  });

  // Delegació d'esdeveniments: un sol "click" al carrusel serveix per a totes les targetes,
  // també per a les que es creen més tard en filtrar.
  carrusel.addEventListener("click", function (event) {
    const boto = event.target.closest(".targeta-boto");
    if (!boto) return;
    obreFitxa(boto.closest(".targeta").dataset.id);
  });

  fletxaAnterior.addEventListener("click", function () { desplacaCarrusel(-1); });
  fletxaSeguent.addEventListener("click", function () { desplacaCarrusel(1); });
  carrusel.addEventListener("scroll", actualitzaFletxes);
  window.addEventListener("resize", actualitzaFletxes);

  fitxaData.addEventListener("change", consultaDisponibilitat);
  fitxaFranja.addEventListener("change", consultaDisponibilitat);

  // La fitxa es tanca amb qualsevol element amb data-tanca o clicant fora de la finestra (al fons fosc).
  // La tecla Escape ja la tanca el propi <dialog>.
  fitxa.addEventListener("click", function (event) {
    // Un clic al fons fosc arriba amb el propi <dialog> com a target. Comprovem també les
    // coordenades perquè un clic a la barra de desplaçament tampoc no ha de tancar-la.
    const limits = fitxa.getBoundingClientRect();
    const alFons = event.target === fitxa && (
      event.clientX < limits.left || event.clientX > limits.right ||
      event.clientY < limits.top || event.clientY > limits.bottom);
    if (alFons || event.target.closest("[data-tanca]")) {
      fitxa.close();
    }
  });

  // ===================================================================
  // 9) INICI
  // ===================================================================
  omplirTipologies();
  omplirDistrictes();
  omplirBarris();
  creaLlegenda();
  aplicaFiltres(); // al principi no hi ha cap filtre: es mostren tots els espais
})();