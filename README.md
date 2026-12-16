<div align="center">

# 🏙️ PlayBCN

### Connectem Barcelona a través de l'esport

🎓 **Projecte Final · Programació d'Aplicacions a Internet (PAI)**
Curs 2026–2027 · Grau de Gestió de Ciutats Intel·ligents i Sostenibles · UAB

</div>

---

## 📌 1. Descripció del projecte

**PlayBCN** és un projecte de desenvolupament d'un **catàleg web dels espais esportius públics de Barcelona**. L'objectiu és visibilitzar, localitzar i facilitar la gestió d'aquestes instal·lacions, connectant la ciutadania, les entitats esportives i els responsables dels equipaments.

La web mostra cada espai esportiu en una **targeta** amb la seva fotografia, el seu nom i una breu descripció. Els espais es poden trobar filtrant per tipologia, districte, disponibilitat o estat de manteniment, i **cada tipologia té un color propi** que permet reconèixer-la d'un cop d'ull.

En fer clic a una targeta s'obre la **fitxa de l'espai**, on es pot consultar la disponibilitat (data i franja horària), veure més fotografies, llegir els avisos i comunicar una incidència.

El mateix projecte es desenvolupa en **dues versions amb la mateixa temàtica**: una amb **WordPress.com** (Part 3) i una altra creada des de zero amb **HTML, CSS i JavaScript** (Part 4). A més, el projecte inclou un formulari amb validacions (Part 1) i una anàlisi de dades obertes d'accidents de Barcelona (Part 2).

> 🗺️ Com a **millora de futur** es planteja un mapa 3D de Barcelona amb els espais i els colors per tipologia (vegeu l'[apartat 10](#-10-millores-de-futur)).

## 🎯 2. Objectius principals

- 📣 Visibilitzar i centralitzar la informació dels espais esportius públics de Barcelona.
- 🔎 Facilitar la localització i consulta de les instal·lacions esportives.
- 🗓️ Millorar l'organització i l'aprofitament dels equipaments mitjançant la consulta de disponibilitat.
- 🛠️ Facilitar la comunicació d'incidències i necessitats de manteniment.
- 🤝 Fomentar la participació i la col·laboració entre ciutadania i entitats esportives.
- 🏃 Promoure l'activitat física, els hàbits saludables i l'accés a l'esport.
- 🏟️ Contribuir a la conservació i millora dels equipaments esportius municipals.

## 🖼️ 3. Catàleg d'espais esportius

El **catàleg** és l'element central de PlayBCN.

- 🃏 **Targetes:** cada espai té una targeta amb fotografia, nom, tipologia, districte, estat de manteniment i una breu informació.
- 👆 **Carrusel:** les targetes es poden desplaçar (lliscar) per anar veient els espais, cadascun amb la seva imatge i el seu nom.
- 🎨 **Color per tipologia:** en filtrar per una tipologia, els espais que apareixen es mostren amb el color d'aquella tipologia (per exemple, taronja per a les pistes poliesportives).
- 📋 **Fitxa de l'espai:** en fer clic a una targeta s'obre la fitxa amb la informació completa (vegeu l'[apartat 5](#-5-funcionalitats-de-la-web)).

### 🎨 3.1. Classificació cromàtica de les instal·lacions

Cada tipologia esportiva té un color propi:

| Tipologia | Color identificatiu | Codi HEX (proposta) |
|---|---|---|
| Pistes de bàsquet | 🔵 Blau | `#1E6FD9` |
| Pistes de futbol sala | 🔴 Vermell | `#E03131` |
| Pistes de voleibol | 🟡 Groc | `#FACC15` |
| Pistes poliesportives | 🟠 Taronja | `#F97316` |
| Camps de futbol 7 i 11 | 🟢 Verd | `#2F9E44` |
| Pistes de vòlei platja | 🩵 Turquesa | `#20C5A8` |
| Pistes d'handbol | 🟣 Lila | `#9B7EDE` |
| Pavellons poliesportius | 🔷 Blau fosc | `#1E3A8A` |
| Piscines cobertes | 🩵 Blau cel | `#7CC6F2` |
| Pistes de tennis | 🟩 Verd fosc | `#1F6F3A` |
| Pistes de pàdel | 🩷 Magenta | `#B5179E` |
| Frontons | 🟨 Groc daurat | `#D4A017` |
| Àrees de cal·listènia | 💗 Fúcsia | `#F72585` |
| Pistes i espais d'atletisme | 🟥 Vermell fosc | `#9B1C1C` |
| Piscines descobertes | 🔵 Blau marí | `#0077B6` |
| Espais de vela i activitats nàutiques | 🩵 Cian | `#00B8D9` |
| Zones de salts i llançaments | 🟢 Verd llima | `#A3E635` |

*Nota: la paleta cromàtica és la que fa servir la web (`js/dades.js`). Les tipologies de pistes esportives cobertes, petanca i skateparks (colors `#868E96`, `#8D5524` i `#6D28D9`) s'han deixat fora de moment perquè encara no tenen cap espai al catàleg; es poden afegir tornant-les a posar a `TIPOLOGIES`.*

## 🏟️ 4. Tipologies d'espais esportius incloses

El projecte contempla inicialment les següents 17 tipologies d'espais esportius públics i d'accés lliure:

**⚽ Esports col·lectius i pistes poliesportives**
- Pistes de bàsquet.
- Pistes de futbol sala.
- Pistes de voleibol.
- Pistes poliesportives.
- Camps de futbol 7 i 11.
- Pistes de vòlei platja.
- Pistes d'handbol.

**🏢 Instal·lacions esportives cobertes**
- Pavellons poliesportius.
- Piscines cobertes.

**🎾 Esports individuals i de raqueta**
- Pistes de tennis.
- Pistes de pàdel.
- Frontons.

**🛹 Activitat física i esport urbà**
- Àrees de cal·listènia.
- Pistes i espais d'atletisme.

**🏊 Instal·lacions aquàtiques i especialitzades**
- Piscines descobertes.
- Espais de vela i activitats nàutiques.
- Zones de salts i llançaments.

## 🔎 5. Funcionalitats de la web

> ⚠️ **Dades de demostració.** La web no té servidor ni base de dades. La disponibilitat, l'estat de manteniment i les incidències que es mostren són **dades fictícies** pensades per demostrar el funcionament. Fer-les veraces i actualitzades es planteja com a millora de futur (vegeu l'[apartat 10](#-10-millores-de-futur)).

### 5.1. 🔍 Cercador d'instal·lacions

Permet localitzar ràpidament qualsevol espai esportiu mitjançant el seu nom complet o parcial.

### 5.2. 🎛️ Sistema de filtres

Els usuaris poden personalitzar la cerca amb diferents criteris:

- 🏀 **Tipologia:** tipus d'esport i espai esportiu públic o d'accés lliure.
- 📍 **Ubicació:** districte, zona o barri de Barcelona.
- 🗓️ **Disponibilitat:** dies i franges horàries.
- 🛠️ **Manteniment:** estat de conservació de l'espai.

### 5.3. 📋 Fitxa de cada espai

Cada espai disposa d'una fitxa amb:

- 🖼️ Galeria de fotografies.
- 📝 Descripció, característiques i condicions d'accés i d'ús.
- 🗓️ Disponibilitat: selecció de data i de franja horària.
- 🛠️ Estat de manteniment.
- 📣 Avisos i incidències vinculats a l'espai.
- ➕ Botó per comunicar una incidència.

La possibilitat de formalitzar una reserva real queda com a millora de futur (apartat 10): en aquesta versió només es consulta la disponibilitat.

### 5.4. 🚦 Estat de manteniment

Cada espai mostra el seu estat de conservació:

- 🟢 Bon estat de conservació.
- 🟡 Necessitat de manteniment.
- 🟠 Incidència comunicada.
- 🔴 Instal·lació temporalment fora de servei.

### 5.5. 📣 Avisos i incidències ciutadanes

Un apartat específic permet comunicar incidències relacionades amb els espais:

- Desperfectes en les instal·lacions.
- Material esportiu deteriorat o inexistent.
- Problemes de neteja i conservació.
- Deficiències en la il·luminació o el mobiliari.
- Problemes d'accessibilitat.
- Necessitats de millora o altres observacions.

Els avisos queden vinculats a la instal·lació corresponent. Per a aquest apartat es **reutilitza i adapta el formulari de la Part 1**, amb les seves validacions. La versió original es manté a part, en la seva carpeta, perquè es pugui corregir com a exercici independent.

### 5.6. 👥 Perfils d'usuari

| Perfil | Què pot fer a PlayBCN |
|---|---|
| 🧑‍🤝‍🧑 **Ciutadania** | Consultar espais, localitzar-ne de propers, veure horaris i condicions, comunicar incidències i proposar millores. |
| 🏅 **Entitats esportives** | Identificar espais adequats per a entrenaments i esdeveniments, consultar horaris i comunicar necessitats de manteniment o material. |
| 🏛️ **Responsables dels equipaments** | Consultar incidències i identificar necessitats de manteniment. *L'edició de la informació i el seguiment d'actuacions queden com a millora de futur, ja que requereixen comptes d'usuari i servidor.* |

## 📍 6. Funcionament general

1. L'usuari accedeix a PlayBCN.
2. Explora el catàleg o utilitza el cercador.
3. Aplica els filtres (tipologia, districte, disponibilitat, manteniment).
4. Llisca per les targetes i selecciona l'espai que vol consultar.
5. Accedeix a la seva fitxa informativa i veu més fotografies.
6. Consulta la disponibilitat, les característiques i l'estat de manteniment.
7. Selecciona la data i la franja horària convenient.
8. Si detecta alguna incidència, la comunica des de l'apartat corresponent.

## 🌱 7. Recomanacions i impacte social

El projecte s'emmarca en l'àmbit dels **espais públics i els serveis ciutadans** i fa servir **dades obertes** de la ciutat (Part 2). No vol ser únicament una eina de consulta, sinó també un instrument per fomentar una ciutat més saludable, sostenible i participativa.

- 🏃 **Activitat física:** fomentar la pràctica regular d'esport i els hàbits saludables entre tots els grups d'edat.
- ♿ **Accessibilitat i inclusió:** garantir que els espais siguin tan accessibles com sigui possible, independentment de les capacitats o condicions personals.
- 🤲 **Ús responsable:** promoure el respecte per les instal·lacions, el material i la resta d'usuaris.
- 🔧 **Manteniment preventiu:** afavorir la detecció primerenca de desperfectes per evitar el deteriorament dels equipaments.
- 🗣️ **Participació ciutadana:** implicar la població en la identificació de necessitats i en la proposta de millores.
- 🤝 **Col·laboració:** reforçar la relació entre l'Administració, les entitats esportives i la ciutadania.
- ♻️ **Sostenibilitat:** optimitzar l'aprofitament dels espais existents i promoure'n una gestió eficient.

## 🛠️ 8. Desenvolupament tecnològic

El projecte es divideix en quatre parts:

| Part | Contingut | Tecnologies | Pes |
|---|---|---|---|
| **1** | Formulari web i validacions | HTML, CSS i JavaScript (sense expressions regulars) | 2 punts |
| **2** | Anàlisi de dades obertes d'accidents de Barcelona (CSV 2025) | JavaScript sobre el codi inicial del professorat | 2 punts |
| **3** | Web de PlayBCN amb WordPress.com | WordPress.com (pla i tema gratuïts, sense plugins) | 3 punts |
| **4** | La mateixa web des de zero | HTML, CSS i JavaScript, sense frameworks ni CMS | 3 punts |

Notes sobre la web (parts 3 i 4):

- Les imatges són pròpies o amb llicència lliure, i se n'indica la font.
- A la versió HTML/CSS/JS, els **208 espais** es guarden dins d'un array de JavaScript (`js/dades.js`): les adreces, els barris i les descripcions són reals, mentre que la disponibilitat, l'estat de manteniment i els avisos són orientatius i de demostració. Els filtres, el cercador, la fitxa i el formulari manipulen el DOM amb esdeveniments.
- El disseny és *responsive* (adaptat a pantalles petites) i cuida l'accessibilitat bàsica (etiquetes als formularis, text alternatiu a les imatges i contrast suficient).

## 🚀 9. Estat del projecte

**Última actualització:** 16 de desembre de 2026 (versió funcional preparada per a la defensa).

**Llegenda:** ✅ fet · 🔄 en revisió · ⏳ pendent

| Part | Responsable | Estat | Què funciona | Què queda pendent |
|---|---|---|---|---|
| **1** · Formulari | Marc | ✅ | Formulari complet amb totes les validacions, mostra/amaga contrasenya, esborrar i resum sense contrasenyes | — |
| **2** · Dades obertes | Pol | ✅ | Càrrega del CSV i exercicis 2.1 a 2.5: total d'accidents, dia amb més accidents, llista per districte (amb els sense districte), selector amb `eventListener` i estils propis | Millora menor: l'exercici 2.1 escriu l'any «2025» al text en lloc de llegir-lo de `#any` |
| **3** · WordPress.com | Pau | ✅ | Web publicada amb 4 pàgines, menú amb submenú de categories, dues categories pròpies, tres entrades amb text i imatges i peu de pàgina amb enllaços | Confirmar al panell que el pla i el tema són gratuïts |
| **4** · Web HTML/CSS/JS | Marc | ✅ | 4 pàgines (Inici, El projecte, Espais esportius, Contacte i incidències), menú *responsive*, catàleg de 208 espais amb cercador, filtres, carrusel i fitxa, i formulari d'incidències validat | Comprimir les imatges més pesades i afegir tipologies encara sense espais (vegeu l'apartat 10) |

### ✅ Part 1 · Formulari i validacions

- [x] Nom i cognoms amb la primera lletra de cada paraula en majúscula
- [x] Rang d'edat (cal escollir una opció diferent de «Selecciona una opció»)
- [x] Codi postal: exactament cinc dígits
- [x] Correu: una sola `@` i, com a mínim, un punt després de l'arrova
- [x] Contrasenya (8 caràcters, majúscula, minúscula, dos dígits i signe especial) i confirmació, amb mostra/amaga
- [x] Privacitat obligatòria per poder enviar
- [x] Validació progressiva (en sortir de cada camp) i en enviar, impedint avançar fins corregir
- [x] Esborrar: restableix camps, seleccions i missatges
- [x] Enviar: confirmació i resum de dades sense mostrar les contrasenyes
- [x] Fitxers HTML, CSS i JS separats i comentats, sense expressions regulars
- [x] Adaptat per a l'apartat d'incidències de la Part 4 (la versió original es manté a part)

### ✅ Part 2 · Anàlisi de dades obertes

- [x] Fitxers inicials del professorat incorporats al repositori
- [x] Càrrega del CSV de 2025 (no inclòs al repositori)
- [x] 2.1 Nombre total de registres d'accident
- [x] 2.2 Dia de la setmana que concentra més accidents
- [x] 2.3 Accidents per districte (llista dinàmica, incloent-hi els sense districte, codi `-1`)
- [x] 2.4 Selector de districte amb `eventListener` que mostra el total del districte triat
- [x] 2.5 Estils CSS propis (sis regles a `css/estudiants.css`)

**📦 Origen del codi de partida de la Part 2:** repositori del professorat, https://github.com/MarcEsteve/projecte-final-pai (`index.html` i `js/script.js` sense modificar; els exercicis són a `js/estudiants.js`).

### ✅ Part 3 · WordPress.com

- [x] Lloc creat i publicat: https://playbcn1.wordpress.com/
- [ ] Confirmar al panell que el pla i el tema són gratuïts
- [x] Aspecte visual i títol personalitzats
- [x] Quatre pàgines amb contingut (Inici, El projecte, Espais esportius, Contacte i incidències)
- [x] Dues categories pròpies («Esports gratuïts i col·lectius» i «Esport urbà i individual»)
- [x] Tres entrades amb text i imatges, assignades a categories
- [x] Navegació funcional (menú amb submenú de categories)
- [x] Peu de pàgina amb enllaços reals
- [x] URL pública disponible

### ✅ Part 4 · Web des de zero

- [x] Fitxers organitzats en carpetes (`pagines/`, `css/`, `js/`, `img/`)
- [x] Quatre pàgines navegables, coherents amb la versió de WordPress.com: inici, projecte, catàleg d'espais i contacte i incidències
- [x] Menú funcional que s'obre i es tanca amb JavaScript (`js/menu.js`)
- [x] CSS propi (`css/style.css` i `css/cataleg.css`) i disseny *responsive* (comprovat en pantalla d'ordinador i de mòbil)
- [x] Catàleg amb **208 espais** i **17 tipologies**, cadascuna amb el seu color (`js/dades.js`)
- [x] Cercador per nom (sense accents ni majúscules) i filtres per tipologia, districte, barri (depèn del districte), dia, franja horària i estat de manteniment (`js/cataleg.js`)
- [x] Llegenda de colors clicable i carrusel de targetes desplaçable
- [x] Fitxa de cada espai (`<dialog>`): galeria de fotos, descripció, accés, disponibilitat per data i franja, taula setmanal i avisos
- [x] Formulari d'incidències adaptat de la Part 1, amb selector d'espais i resum final (`js/incidents.js`)
- [x] Preselecció de l'espai des de la fitxa (`contacte.html?espai=...`)
- [x] Enllaços i interaccions sense errors a la consola; s'executa en local sense servidor

**Nota sobre les dades:** les adreces i les descripcions dels espais són reals; l'estat de manteniment, la disponibilitat i els avisos són orientatius i de demostració.

### 📅 Calendari

| Fita | Data | Estat |
|---|---|---|
| Lliurament 1 · Equip i proposta de temàtica | 20/11/2026 | ✅ |
| Lliurament 2 · Versió inicial i evidències de progrés | 04/12/2026 | ✅ |
| Versió funcional preparada per a la defensa (orientatiu) | 16/12/2026, 23.59 h | ✅ |
| Defenses presencials | 17/12 i 18/12/2026 | ⏳ |
| Lliurament final (termini administratiu) | 18/12/2026, 23.59 h | ⏳ |

## 🔮 10. Millores de futur

Aspectes que no s'inclouen en aquesta versió però que es plantegen com a evolució natural de PlayBCN.

**🗺️ Mapa i localització**
- **Mapa 3D interactiu de Barcelona** amb relleu, edificis en tres dimensions i la geometria dels espais esportius, cadascun amb el color de la seva tipologia, i amb exploració per districtes i barris. Requereix una llibreria de mapes i dades geogràfiques externes.
- **Espais propers:** geolocalització de l'usuari per ordenar els espais per distància i calcular rutes a peu, en bici o en transport públic.

**📊 Dades veraces i actualitzades**
- **Disponibilitat, manteniment i avisos reals**, coherents amb les reserves i els avisos de l'**Ajuntament de Barcelona**, de cada espai esportiu i de la ciutadania i les entitats esportives.
- **Dades reals d'equipaments** a partir d'Open Data BCN, per completar les tipologies que encara no tenen espais (pistes cobertes, petanca, skateparks) i mantenir el catàleg al dia.
- **Creuar dades:** combinar el catàleg amb les dades d'accidents (Part 2) per recomanar desplaçaments més segurs fins als espais.

**🔐 Servidor i usuaris**
- **Servidor i base de dades** per guardar les incidències, fer-ne el seguiment i enviar-les als canals municipals.
- **Comptes d'usuari i rols** (ciutadania, entitats i responsables dels equipaments) amb permisos d'edició.
- **Reserves reals** dels espais, segons les condicions de cada equipament.
- **Notificacions** sobre l'estat de les incidències i els canvis de disponibilitat.

**✨ Experiència d'usuari**
- **Espais preferits** i valoracions o fotografies aportades per la ciutadania.
- **Filtre d'accessibilitat** (espais adaptats) i **mode fosc**.
- **Versió multiidioma** (català, castellà i anglès).
- **Calendari d'activitats i torneigs** dels espais.
- **Web instal·lable (PWA)** que funcioni sense connexió.

**🛠️ Tècniques**
- Optimitzar les imatges (format WebP, càrrega diferida) per reduir el pes de la web.
- Separar les dades en un fitxer JSON i fer proves automàtiques.
- Un panell per als gestors, amb estadístiques d'ús i mapa de calor d'incidències.

## 📁 11. Fitxers de cada part i execució

| Part | On és | Com executar-ho |
|---|---|---|
| **1** · Formulari | `formulari_part1/` | Obrir `index.html` |
| **2** · Dades obertes | `Part2/` | Obrir `index.html` amb Live Server, carregar el CSV de 2025 d'Open Data BCN (no s'inclou al repositori) i prémer cada exercici del menú |
| **3** · WordPress.com | Web publicada | Enllaç a l'apartat 12 |
| **4** · Web HTML/CSS/JS | `Part4_PlayBCN/` | Obrir `index.html` amb Live Server (o directament al navegador); no cal servidor |

*Per executar-ho en local, obre la carpeta amb Visual Studio Code i fes servir l'extensió **Live Server**.*

### Estructura de la Part 4

```
Part4_PlayBCN/
├── index.html              Inici: portada i presentació
├── pagines/
│   ├── projecte.html       El projecte: objectius, funcionament, impacte
│   ├── espais.html         Catàleg: filtres, carrusel de targetes i fitxa
│   └── contacte.html       Formulari d'incidències
├── css/
│   ├── style.css           Estils generals (capçalera, menú, botons, formulari, peu)
│   └── cataleg.css         Estils del catàleg (filtres, targetes, carrusel, fitxa)
├── js/
│   ├── menu.js             Menú responsive (obre/tanca amb classe "obert")
│   ├── dades.js            Tipologies (color) i els 208 espais
│   ├── cataleg.js          Cercador, filtres, targetes, carrusel i fitxa
│   └── incidents.js        Validacions i resum del formulari d'incidències
└── img/                    Fotografies dels espais i imatge de portada
```

**Com afegir un espai nou:** copiar un bloc `{ ... }` de `js/dades.js`, enganxar-lo dins de la seva tipologia i canviar-ne els valors (l'`id` ha de ser únic). Targetes, filtres, fitxa i selector del formulari es generen sols.

## 🔗 12. Enllaços

| Recurs | Enllaç |
|---|---|
| 💻 Repositori GitHub | https://github.com/maarc33/PlayBCN |
| 🌐 Web WordPress.com (Part 3) | https://playbcn1.wordpress.com/ |
| 📦 Material inicial del professorat (Part 2) | https://github.com/MarcEsteve/projecte-final-pai |
| 📊 Dades obertes d'accidents (Open Data BCN) | https://opendata-ajuntament.barcelona.cat |

## 👥 13. Autors

Projecte desenvolupat per:

- **Pau Gracia Hortigón**
- **Marc Esteban Álvarez**
- **Pol Riera Llatje**

Tot i repartir-nos la feina, tots els integrants coneixem el funcionament global del projecte i participem a la defensa presencial.

## 🤖 14. Ús d'intel·ligència artificial

Durant el projecte s'ha fet servir **Claude (Anthropic)** com a ajuda de manera rellevant:

- **Part 4:** estructura de la web, CSS, JavaScript del menú, del catàleg i del formulari d'incidències, i revisió i neteja de `js/dades.js` (rutes d'imatges, identificadors únics i tipologies).
- **Part 3:** revisió de la web respecte als requisits de l'enunciat i reordenació del menú de navegació.
- **README i memòria:** redacció dels esborranys, revisats i completats per l'equip.

El codi s'ha anat explicant i revisant perquè tots els integrants el puguem entendre i defensar. El detall és a la memòria final.

---

### 💙 PlayBCN — Connectem Barcelona a través de l'esport.

*Una ciutat més activa comença amb uns espais esportius més accessibles, ben gestionats i compartits per tothom.*