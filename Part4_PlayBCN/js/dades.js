// =====================================================================
// dades.js · Totes les dades de PlayBCN (tipologies i espais)
// Aquest fitxer NOMÉS conté dades. La web (cataleg.js, incidents.js)
// el llegeix i genera sola targetes, filtres, llegenda, fitxa i selector.
// =====================================================================

// ---------- 1) FRANGES HORÀRIES ----------
// Una constant per no haver d'escriure les tres franges cada vegada.
const TOTS = ["mati", "tarda", "vespre"]; // TOTS = matí, tarda i vespre

// ---------- 2) TIPOLOGIES (les 20, cadascuna amb el seu color) ----------
// clau = el que escrius a "tipologia" de cada espai; nom = el que es veu; color = HEX
const TIPOLOGIES = [
  { clau: "basquet",             nom: "Bàsquet",               color: "#1E6FD9" },
  { clau: "futbol-sala",         nom: "Futbol sala",           color: "#E03131" },
  { clau: "voleibol",            nom: "Voleibol",              color: "#FACC15" },
  { clau: "poliesportiva",       nom: "Poliesportives",        color: "#F97316" },
  { clau: "futbol",              nom: "Futbol 7 i 11",         color: "#2F9E44" },
  { clau: "volei-platja",        nom: "Vòlei platja",          color: "#20C5A8" },
  { clau: "handbol",             nom: "Handbol",               color: "#9B7EDE" },
  { clau: "pavello",             nom: "Pavellons",             color: "#1E3A8A" },
  { clau: "pista-coberta",       nom: "Pistes cobertes",       color: "#868E96" },
  { clau: "piscina-coberta",     nom: "Piscines cobertes",     color: "#7CC6F2" },
  { clau: "tennis",              nom: "Tennis",                color: "#1F6F3A" },
  { clau: "padel",               nom: "Pàdel",                 color: "#B5179E" },
  { clau: "petanca",             nom: "Petanca",               color: "#8D5524" },
  { clau: "fronto",              nom: "Frontons",              color: "#D4A017" },
  { clau: "calistenia",          nom: "Cal·listènia",          color: "#F72585" },
  { clau: "atletisme",           nom: "Atletisme",             color: "#9B1C1C" },
  { clau: "skatepark",           nom: "Skateparks",            color: "#6D28D9" },
  { clau: "piscina-descoberta",  nom: "Piscines descobertes",  color: "#0077B6" },
  { clau: "vela",                nom: "Vela i nàutica",        color: "#00B8D9" },
  { clau: "salts",               nom: "Salts i llançaments",   color: "#A3E635" }
];

// ---------- 3) ESPAIS ----------
// COM AFEGIR UN ESPAI: copia un bloc { ... }, enganxa'l sota (amb una coma al bloc anterior)
// i canvia'n els valors. Posa'l dins la secció de la seva tipologia.
//
// Camps:
//   id             text únic, sense espais ni accents (ex.: "parc-central-poblenou")
//   nom            nom de l'espai
//   tipologia      UNA de les claus de TIPOLOGIES de dalt
//   districte      districte de Barcelona
//   barri          barri
//   adreca         adreça completa
//   descripcio     text explicatiu (sense enllaços)
//   fotos          llista de rutes ["img/espais/x-1.jpg", ...] o [] si encara no n'hi ha
//   manteniment    "bo" (verd) | "manteniment" (groc) | "incidencia" (taronja) | "fora" (vermell)
//   acces          text: com s'hi accedeix (lliure, reserva, accessibilitat...)
//   disponibilitat franges lliures per dia: dl, dm, dx, dj, dv, ds, dg
//                  TOTS = matí+tarda+vespre · [] = tancat · ["mati","tarda"] = només aquestes
//   avisos         llista de textos, o [] si no n'hi ha
const ESPAIS = [

  // ================= BÀSQUET =================
  {
    id: "parc-central-poblenou",
    nom: "Parc Central del Poblenou",
    tipologia: "basquet",
    districte: "Sant Martí",
    barri: "Provençals del Poblenou",
    adreca: "Av. Diagonal, 130, 08018 Barcelona",
    descripcio: "Parc de més de cinc hectàrees de verd, ideal per passejar. Les dues pistes de bàsquet s'han fusionat en una, amb més superfície de joc. Són una iniciativa comunitària de Foot Locker, en col·laboració amb l'NBA i artistes locals.",
    fotos: ["img/ParcCentralPoblenouPistaBasquet.png"],
    manteniment: "bo",
    acces: "Lliure",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: TOTS },
    avisos: []
  },
  {
    id: "jardins-clotilde-cerda",
    nom: "Jardins de Clotilde Cerdà",
    tipologia: "basquet",
    districte: "Eixample",
    barri: "El Fort Pienc",
    adreca: "Carrer de la Marina, 197, 08013 Barcelona",
    descripcio: "Espai verd del Fort Pienc, dins la iniciativa de recuperar interiors d'illa de l'Eixample com a espais públics. La pista de bàsquet és molt popular entre els jugadors del barri i sempre té bon ambient.",
    fotos: [],
    manteniment: "manteniment",
    acces: "Lliure",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: TOTS },
    avisos: []
  },
  {
    id: "basquet-vallcarca",
    nom: "Bàsquet Vallcarca",
    tipologia: "basquet",
    districte: "Gràcia",
    barri: "Vallcarca i els Penitents",
    adreca: "Avinguda de Vallcarca, 114, Barcelona",
    descripcio: "Pista senzilla però amb molt d'encant: dues cistelles i oberta fins a les 23 h. Hi ha pocs edificis al voltant i tot el dia hi ha gent fent triples, partits o un 21. L'Associació Vallcarca Street Basketball hi organitza esdeveniments i torneigs.",
    fotos: [],
    manteniment: "manteniment",
    acces: "Lliure (accés públic fins a les 23 h)",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: TOTS },
    avisos: []
  },

  // ================= FUTBOL SALA =================

  // ================= VOLEIBOL =================

  // ================= POLIESPORTIVES =================

  // ================= FUTBOL 7 I 11 =================

  // ================= VÒLEI PLATJA =================

  // ================= HANDBOL =================

  // ================= PAVELLONS =================
  {
    id: "maritim-pavello",
    nom: "Centre Municipal Marítim · Pavelló",
    tipologia: "pavello",
    districte: "Ciutat Vella",
    barri: "La Barceloneta",
    adreca: "Passeig Marítim de la Barceloneta, 33, Barcelona",
    descripcio: "Pavelló Marítim cobert i polivalent (uns 640 m²), preparat per a esports d'equip com bàsquet, futbol sala i handbol, i també per a activitats, esdeveniments o tallers. Forma part del Centre Municipal Marítim.",
    fotos: [],
    manteniment: "bo",
    acces: "Titularitat pública i accessible per a persones amb discapacitat física",
    // Dl-dv 7-23 h · ds 8.30-21 h · dg 9-16 h
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: ["mati", "tarda"] },
    avisos: ["Horaris especials en festius o dates assenyalades."]
  },

  // ================= PISTES COBERTES =================

  // ================= PISCINES COBERTES =================
  {
    id: "maritim-piscina",
    nom: "Centre Municipal Marítim · Piscina",
    tipologia: "piscina-coberta",
    districte: "Ciutat Vella",
    barri: "La Barceloneta",
    adreca: "Passeig Marítim de la Barceloneta, 33, Barcelona",
    descripcio: "Piscina coberta de 20 metres i piscina infantil, amb propostes vinculades a l'aigua de mar i circuit de talassoteràpia i spa.",
    fotos: [],
    manteniment: "bo",
    acces: "Titularitat pública i accessible per a persones amb discapacitat física",
    // Dl-dv 7-23 h · ds 8.30-21 h · dg 9-16 h
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: ["mati", "tarda"] },
    avisos: ["Horaris especials en festius o dates assenyalades."]
  },

  // ================= TENNIS =================
  // ================= PÀDEL =================
  // ================= PETANCA =================
  // ================= FRONTONS =================
  // ================= CAL·LISTÈNIA =================
  // ================= ATLETISME =================
  // ================= SKATEPARKS =================
  // ================= PISCINES DESCOBERTES =================
  // ================= VELA I NÀUTICA =================
  // ================= SALTS I LLANÇAMENTS =================
];