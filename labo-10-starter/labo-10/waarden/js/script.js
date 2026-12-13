// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.

// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)
const voornaam = "milan";
const naam = "verhellen";
let woonplaats = "brasschaat";

console.log(`hallo ik ben ${voornaam} ${naam} en ik woon in ${woonplaats}`)

// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.
const urenindag = 24;
const dij = 365;
const uij = urenindag * dij;
console.log(`er zijn ${uij} uren in een jaar`);

// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.
const mid = (uij * 10) * 60;
console.log(`In een decennium zijn er ${mid} minuten.`);

// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.
let leeftijd = 18;
let oud = (18 * uij) * 3600;
console.log(`Ik ben ongeveer ${oud} minuten oud.`);

// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.
let secoud = 912000000;
let jaar = (secoud / uij) / 3600
console.log(`hij is ${Math.floor(jaar)} jaar oud`);

// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.
const basisInCm = 2;
const hoogteInCm = 3;
const oppervlakte = basisInCm * hoogteInCm;
const omtrek = (basisInCm + hoogteInCm) * 2;
console.log(`oppervlakte: ${oppervlakte}`)
console.log(`omtrek: ${omtrek}`)

// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro
const kof = 3.2;
console.log(kof * 3)
console.log((kof *3).toFixed(2))

// 2.8 Een string heeft eigenschappen en methods.
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
//     Toon het aantal tekens van zin.
//     Toon alleen het stuk "French artist" (slice).
//     Toon de zin met "famous" vervangen door "known".
//     Toon de zin in hoofdletters.
//     Toon of het woord "dance" in de zin staat.

console.log(zin.length);
console.log(zin.slice(18, 31));
console.log(zin.replace("famous","known"));
console.log(zin.toUpperCase());
console.log(zin.includes("dance"));