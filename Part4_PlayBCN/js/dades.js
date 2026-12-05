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
    fotos: ["img/JardinsClotildeCerda.png"],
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
    fotos: ["img/BasquetVallcarca.png"],
    manteniment: "manteniment",
    acces: "Lliure (accés públic fins a les 23 h)",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: TOTS },
    avisos: []
  },
  {
    id: "pista-poliesportiva-antoni-gilabert",
    nom: "Pista Poliesportiva Antoni Gilabert",
    tipologia: "basquet",
    districte: "Nou Barris",
    barri: "Canyelles",
    adreca: "Via Favència, 119 - 121, 08042 Barcelona",
    descripcio: "Sostre, una petita graderia i grafits. Sona bé la combinació? Afegiu dues cistelles de bàsquet i ja ho teniu tot llest per sumar de tres en tres a la pista d'Antoni Gilabert i recordar com el mític Andrés Montes deia el seu: ra-ta-ta-ta tripleeee! Jugarà sobre asfalt i, en cas de plugim, no es mullarà. A més, si a banda d'agradar-los la pilota taronja també té ànima de futbolistes o de tennistes, aquí hi ha camp de futbol i frontó.",
    fotos: ["img/PoliesportivaAntoniGilabert.png"],
    manteniment: "bo",
    acces:"Ús comunitari i d'entitats, amb dinamització esportiva; de dilluns a divendres de 16h a 21h.",
    disponibilitat: { dl:["tarda","vespre"], dm:["tarda","vespre"], dx:["tarda","vespre"], dj:["tarda","vespre"], dv:["tarda","vespre"], ds:[], dg:[] },
    avisos: ["Per confirmar la disponibilitat concreta o fer reserves, cal contactar directament amb la gestió de l'equipament."]
  },
    {
    id: "basquet-valldonzella",
    nom: "Pista de Bàsquet Valldonzella",
    tipologia: "basquet",
    districte: "Ciutat Vella",
    barri: "El Raval",
    adreca: "C/ de Valldonzella, 6, 08001 Barcelona",
    descripcio: "Es respira un ambient de bàsquet que fa una olor d'una hora lluny! A Ciutat Vella també es poden fer cistelles. Al costat de dues universitats, la UB de Geografia i Història i la de Comunicació de Ramon Llull, ha arrelat una pista senzilla però efectiva i amb molt ambient. Una cistella a banda i banda, terra d'asfalt i, sobretot a les tardes, tan magnètica que atrau molts nens i joves.",
    fotos: ["img/PistaBasquetValldonzella.png"],
    manteniment: "bo",
    acces:"D'ús lliure, sense reserva previa i consta oberta les 24h.",
    disponibilitat: { dl:TOTS, dm:TOTS, dx:TOTS, dj:TOTS, dv:TOTS, ds:TOTS, dg:TOTS },
    avisos: []
  },
    {
    id: "maritim-pavello",
    nom: "Centre Municipal Marítim · Pavelló",
    tipologia: "basquet",
    districte: "Ciutat Vella",
    barri: "La Barceloneta",
    adreca: "Passeig Marítim de la Barceloneta, 33, Barcelona",
    descripcio: "Pavelló Marítim cobert i polivalent (uns 640 m²), preparat per a esports d'equip com bàsquet, futbol sala i handbol, i també per a activitats, esdeveniments o tallers. Forma part del Centre Municipal Marítim.",
    fotos: ["img/MunicipalMaritim.png"],
    manteniment: "bo",
    acces: "Titularitat pública i accessible per a persones amb discapacitat física",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: ["mati", "tarda"] },
    avisos: ["Horaris especials en festius o dates assenyalades."]
  },
    {
    id: "municipal-parc-ciutadella",
    nom: "Centre Esportiu Municipal Parc de la Ciutadella · Pavelló",
    tipologia: "basquet",
    districte: "Ciutat Vella",
    barri: "Sant Pere, Santa Caterina i la Ribera",
    adreca: "Passeig de Circumval·lació, 1, 08003 Barcelona",
    descripcio: " Disposa d'un pavelló o pista poliesportiva interior apta per a bàsquet, integrada dins d'un equipament municipal modern que també ofereix piscines, sala de fitness i activitats dirigides.",
    fotos: ["img/CentreMunicipalCiutadelaPavello.png"],
    manteniment: "bo",
    acces: "Compta amb entrada accessible, lavabos adaptats i seients accessibles per a persones amb discapacitat física. Accessible per a persones amb mobilitat reduïda i obre de dilluns a divendres de 7:00 a 23:00, els dissabtes de 8:00 a 20:00 i els diumenges i festius de 8:00 a 15:00. ",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds:["mati", "tarda"], dg:["mati"] },
    avisos: []
  },
    {
    id: "parc-barceloneta",
    nom: "Parc de la Barceloneta",
    tipologia: "basquet",
    districte: "Ciutat Vella",
    barri: "La Barceloneta",
    adreca: "Passeig Marítim de la Barceloneta - Oriol Bohigas, 15 - 21, 08002 Barcelona",
    descripcio: "Renovada fa uns anys gràcies a un acord amb la NBA, la pista de la Barceloneta és un paradís per als amants del bàsquet urbà i és una de les que tenen més pedigrí de la ciutat. Dues cistelles, una davant de l'altra i una estructura de ferro que les envolta i que atorga aires de grandesa a l'escenari. A més, el seu terra amb tocs de blau i el logotip de la lliga de les estrelles a terra ens trasllada a un partit de somni. I tot això, amb la platja a dos pams.",
    fotos: ["img/PistaBasquetBarceloneta.png"],
    manteniment: "bo",
    acces: "Accés lliure i gratuït. Sol ser tranquil entre setmana, tot i que pot tenir més moviment a les tardes o els caps de setmana. Compte amb accessos adaptats, camins pavimentats que recorren els talussos i zones d'esbarjo, i WC Públic. ",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: TOTS },
    avisos: []
  },


  // ================= FUTBOL SALA =================
  {
    id: "maritim-pavello",
    nom: "Centre Municipal Marítim · Pavelló",
    tipologia: "futbol-sala",
    districte: "Ciutat Vella",
    barri: "La Barceloneta",
    adreca: "Passeig Marítim de la Barceloneta, 33, Barcelona",
    descripcio: "Pavelló Marítim cobert i polivalent (uns 640 m²), preparat per a esports d'equip com bàsquet, futbol sala i handbol, i també per a activitats, esdeveniments o tallers. Forma part del Centre Municipal Marítim.",
    fotos: ["img/MunicipalMaritim.png"],
    manteniment: "bo",
    acces: "Titularitat pública i accessible per a persones amb discapacitat física",
    // Dl-dv 7-23 h · ds 8.30-21 h · dg 9-16 h
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: ["mati", "tarda"] },
    avisos: ["Horaris especials en festius o dates assenyalades."]
  },
      {
    id: "municipal-parc-ciutadella",
    nom: "Centre Esportiu Municipal Parc de la Ciutadella · Pavelló",
    tipologia: "futbol-sala",
    districte: "Ciutat Vella",
    barri: "Sant Pere, Santa Caterina i la Ribera",
    adreca: "Passeig de Circumval·lació, 1, 08003 Barcelona",
    descripcio: " El centre disposa de pista poliesportiva i canxes esportives dins d'un edifici modern de fusta i vidre",
    fotos: ["img/CentreMunicipalCiutadelaPavello.png"],
    manteniment: "bo",
    acces: "Compta amb entrada accessible, lavabos adaptats i seients accessibles per a persones amb discapacitat física. Accessible per a persones amb mobilitat reduïda i obre de dilluns a divendres de 7:00 a 23:00, els dissabtes de 8:00 a 20:00 i els diumenges i festius de 8:00 a 15:00. ",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds:["mati", "tarda"], dg:["mati"] },
    avisos: []
  },

  // ================= VOLEIBOL =================
  {
    id: "maritim-pavello",
    nom: "Centre Municipal Marítim · Pavelló",
    tipologia: "voleibol",
    districte: "Ciutat Vella",
    barri: "La Barceloneta",
    adreca: "Passeig Marítim de la Barceloneta, 33, Barcelona",
    descripcio: "Pavelló Marítim cobert i polivalent (uns 640 m²), preparat per a esports d'equip com bàsquet, futbol sala i handbol, i també per a activitats, esdeveniments o tallers. Forma part del Centre Municipal Marítim.",
    fotos: ["img/MunicipalMaritim.png"],
    manteniment: "bo",
    acces: "Titularitat pública i accessible per a persones amb discapacitat física",
    // Dl-dv 7-23 h · ds 8.30-21 h · dg 9-16 h
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: ["mati", "tarda"] },
    avisos: ["Horaris especials en festius o dates assenyalades."]
  },
      {
    id: "municipal-parc-ciutadella",
    nom: "Centre Esportiu Municipal Parc de la Ciutadella · Pavelló",
    tipologia: "voleibol",
    districte: "Ciutat Vella",
    barri: "Sant Pere, Santa Caterina i la Ribera",
    adreca: "Passeig de Circumval·lació, 1, 08003 Barcelona",
    descripcio: " El centre disposa de pista poliesportiva i canxes esportives dins d'un edifici modern de fusta i vidre",
    fotos: ["img/CentreMunicipalCiutadelaPavello.png"],
    manteniment: "bo",
    acces: "Compta amb entrada accessible, lavabos adaptats i seients accessibles per a persones amb discapacitat física. Accessible per a persones amb mobilitat reduïda i obre de dilluns a divendres de 7:00 a 23:00, els dissabtes de 8:00 a 20:00 i els diumenges i festius de 8:00 a 15:00. ",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds:["mati", "tarda"], dg:["mati"] },
    avisos: []
  },
  // ================= POLIESPORTIVES =================
  {
    id: "pista-poliesportiva-antoni-gilabert",
    nom: "Pista Poliesportiva Antoni Gilabert",
    tipologia: "poliesportiva",
    districte: "Nou Barris",
    barri: "Canyelles",
    adreca: "Via Favència, 119 - 121, 08042 Barcelona",
    descripcio: "Sostre, una petita graderia i grafits. Sona bé la combinació? Afegiu dues cistelles de bàsquet i ja ho teniu tot llest per sumar de tres en tres a la pista d'Antoni Gilabert i recordar com el mític Andrés Montes deia el seu: ra-ta-ta-ta tripleeee! Jugarà sobre asfalt i, en cas de plugim, no es mullarà. A més, si a banda d'agradar-los la pilota taronja també té ànima de futbolistes o de tennistes, aquí hi ha camp de futbol i frontó.",
    fotos: ["img/PoliesportivaAntoniGilabert.png"],
    manteniment: "bo",
    acces:"Ús comunitari i d'entitats, amb dinamització esportiva; de dilluns a divendres de 16h a 21h.",
    disponibilitat: { dl:["tarda","vespre"], dm:["tarda","vespre"], dx:["tarda","vespre"], dj:["tarda","vespre"], dv:["tarda","vespre"], ds:[], dg:[] },
    avisos: ["Per confirmar la disponibilitat concreta o fer reserves, cal contactar directament amb la gestió de l'equipament."]
  },

  // ================= FUTBOL 7 I 11 =================

  // ================= VÒLEI PLATJA =================

  // ================= HANDBOL =================
  {
    id: "maritim-pavello",
    nom: "Centre Municipal Marítim · Pavelló",
    tipologia: "handbol",
    districte: "Ciutat Vella",
    barri: "La Barceloneta",
    adreca: "Passeig Marítim de la Barceloneta, 33, Barcelona",
    descripcio: "Pavelló Marítim cobert i polivalent (uns 640 m²), preparat per a esports d'equip com bàsquet, futbol sala i handbol, i també per a activitats, esdeveniments o tallers. Forma part del Centre Municipal Marítim.",
    fotos: ["img/MunicipalMaritim.png"],
    manteniment: "bo",
    acces: "Titularitat pública i accessible per a persones amb discapacitat física",
    // Dl-dv 7-23 h · ds 8.30-21 h · dg 9-16 h
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: ["mati", "tarda"] },
    avisos: ["Horaris especials en festius o dates assenyalades."]
  },
      {
    id: "municipal-parc-ciutadella",
    nom: "Centre Esportiu Municipal Parc de la Ciutadella · Pavelló",
    tipologia: "handbol",
    districte: "Ciutat Vella",
    barri: "Sant Pere, Santa Caterina i la Ribera",
    adreca: "Passeig de Circumval·lació, 1, 08003 Barcelona",
    descripcio: " El centre disposa de pista poliesportiva i canxes esportives dins d'un edifici modern de fusta i vidre",
    fotos: ["img/CentreMunicipalCiutadelaPavello.png"],
    manteniment: "bo",
    acces: "Compta amb entrada accessible, lavabos adaptats i seients accessibles per a persones amb discapacitat física. Accessible per a persones amb mobilitat reduïda i obre de dilluns a divendres de 7:00 a 23:00, els dissabtes de 8:00 a 20:00 i els diumenges i festius de 8:00 a 15:00. ",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds:["mati", "tarda"], dg:["mati"] },
    avisos: []
  },
  // ================= PAVELLONS =================
  {
    id: "maritim-pavello",
    nom: "Centre Municipal Marítim · Pavelló",
    tipologia: "pavello",
    districte: "Ciutat Vella",
    barri: "La Barceloneta",
    adreca: "Passeig Marítim de la Barceloneta, 33, Barcelona",
    descripcio: "Pavelló Marítim cobert i polivalent (uns 640 m²), preparat per a esports d'equip com bàsquet, futbol sala i handbol, i també per a activitats, esdeveniments o tallers. Forma part del Centre Municipal Marítim.",
    fotos: ["img/MunicipalMaritim.png"],
    manteniment: "bo",
    acces: "Titularitat pública i accessible per a persones amb discapacitat física",
    // Dl-dv 7-23 h · ds 8.30-21 h · dg 9-16 h
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds: TOTS, dg: ["mati", "tarda"] },
    avisos: ["Horaris especials en festius o dates assenyalades."]
  },
      {
    id: "municipal-parc-ciutadella",
    nom: "Centre Esportiu Municipal Parc de la Ciutadella · Pavelló",
    tipologia: "pavello",
    districte: "Ciutat Vella",
    barri: "Sant Pere, Santa Caterina i la Ribera",
    adreca: "Passeig de Circumval·lació, 1, 08003 Barcelona",
    descripcio: " El centre disposa de pista poliesportiva i canxes esportives dins d'un edifici modern de fusta i vidre",
    fotos: ["img/CentreMunicipalCiutadelaPavello.png"],
    manteniment: "bo",
    acces: "Compta amb entrada accessible, lavabos adaptats i seients accessibles per a persones amb discapacitat física. Accessible per a persones amb mobilitat reduïda i obre de dilluns a divendres de 7:00 a 23:00, els dissabtes de 8:00 a 20:00 i els diumenges i festius de 8:00 a 15:00. ",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds:["mati", "tarda"], dg:["mati"] },
    avisos: []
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
    fotos: ["img/MunicipalMaritim.png"],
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
  {
    id: "pista-poliesportiva-antoni-gilabert",
    nom: "Pista Poliesportiva Antoni Gilabert",
    tipologia:"fronto",
    districte: "Nou Barris",
    barri: "Canyelles",
    adreca: "Via Favència, 119 - 121, 08042 Barcelona",
    descripcio: "Sostre, una petita graderia i grafits. Sona bé la combinació? Afegiu dues cistelles de bàsquet i ja ho teniu tot llest per sumar de tres en tres a la pista d'Antoni Gilabert i recordar com el mític Andrés Montes deia el seu: ra-ta-ta-ta tripleeee! Jugarà sobre asfalt i, en cas de plugim, no es mullarà. A més, si a banda d'agradar-los la pilota taronja també té ànima de futbolistes o de tennistes, aquí hi ha camp de futbol i frontó.",
    fotos: ["img/PoliesportivaAntoniGilabert.png"],
    manteniment: "bo",
    acces:"Ús comunitari i d'entitats, amb dinamització esportiva; de dilluns a divendres de 16h a 21h.",
    disponibilitat: { dl:["tarda","vespre"], dm:["tarda","vespre"], dx:["tarda","vespre"], dj:["tarda","vespre"], dv:["tarda","vespre"], ds:[], dg:[] },
    avisos: ["Per confirmar la disponibilitat concreta o fer reserves, cal contactar directament amb la gestió de l'equipament."]
  },
  // ================= CAL·LISTÈNIA =================
  // ================= ATLETISME =================
  // ================= SKATEPARKS =================
  // ================= PISCINES DESCOBERTES =================
      {
    id: "municipal-parc-ciutadella",
    nom: "Centre Esportiu Municipal Parc de la Ciutadella · Pavelló",
    tipologia: "piscina-descoberta",
    districte: "Ciutat Vella",
    barri: "Sant Pere, Santa Caterina i la Ribera",
    adreca: "Passeig de Circumval·lació, 1, 08003 Barcelona",
    descripcio: "Disposa d'una piscina descoberta (d'uns 1,10 m de fondària) pensada per refrescar-se a l'aire lliure durant la temporada càlida.  Sol obrir a la primavera i l'estiu",
    fotos: ["img/CentreMunicipalCiutadelaPiscina.png"],
    manteniment: "bo",
    acces: "Compta amb entrada accessible, lavabos adaptats i seients accessibles per a persones amb discapacitat física. Accessible per a persones amb mobilitat reduïda i obre de dilluns a divendres de 7:00 a 23:00, els dissabtes de 8:00 a 20:00 i els diumenges i festius de 8:00 a 15:00. ",
    disponibilitat: { dl: TOTS, dm: TOTS, dx: TOTS, dj: TOTS, dv: TOTS, ds:["mati", "tarda"], dg:["mati"] },
    avisos: []
  },
  // ================= VELA I NÀUTICA =================
  // ================= SALTS I LLANÇAMENTS =================
];