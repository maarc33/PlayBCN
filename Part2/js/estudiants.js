
/*
  Treballa amb la variable global obj, que conté un array d'objectes amb els
  accidents carregats.
*/

// EXERCICI 2.1
// Mostrar el nombre total d'accidents.

function exercici01() {

  const resultats = document.getElementById("resultats");

  // Comprovem que hi hagi dades carregades.
  if (obj.length === 0) {
    resultats.textContent = "Carrega primer el fitxer CSV.";
    return;
  }

  // Calculem el nombre total d'accidents.
  const total = obj.length;

  // Mostrem el resultat.
  resultats.innerHTML = `
    <h3>Nombre total d'accidents</h3>
    <p>L'any 2025 s'han registrat
    <strong>${total}</strong> accidents a Barcelona.</p>
  `;
}


// EXERCICI 2.2
// Determinar quin dia de la setmana concentra més accidents.

function exercici02() {

  const resultats = document.getElementById("resultats");

  // Comprovem que hi hagi dades carregades.
  if (obj.length === 0) {
    resultats.textContent = "Carrega primer el fitxer CSV.";
    return;
  }

  // Creem un objecte per comptar els accidents de cada dia.
  const accidentsDies = {};

  // Recorrem tots els accidents.
  obj.forEach(function(accident) {

    const dia = accident.diaSet;

    if (dia !== "") {

      if (accidentsDies[dia] === undefined) {
        accidentsDies[dia] = 1;
      } else {
        accidentsDies[dia]++;
      }

    }

  });

  // Busquem el dia amb més accidents.
  let diaMesAccidents = "";
  let nombreMesAccidents = 0;

  for (let dia in accidentsDies) {

    if (accidentsDies[dia] > nombreMesAccidents) {
      nombreMesAccidents = accidentsDies[dia];
      diaMesAccidents = dia;
    }

  }

  // Mostrem el resultat.
  resultats.innerHTML = `
    <h3>Dia de la setmana amb més accidents</h3>
    <p>El dia amb més accidents és
    <strong>${diaMesAccidents}</strong>,
    amb un total de
    <strong>${nombreMesAccidents}</strong> accidents.</p>
  `;

}


// CONNECTEM ELS EXERCICIS AMB EL MENÚ.

document.getElementById("exer01").addEventListener("click", function(event) {
  event.preventDefault();
  exercici01();
});

document.getElementById("exer02").addEventListener("click", function(event) {
  event.preventDefault();
  exercici02();
});


// EXERCICIS PENDENTS.

function exercici03() {
  // Pendent de desenvolupar.
}

function exercici04() {
  // Pendent de desenvolupar.
}