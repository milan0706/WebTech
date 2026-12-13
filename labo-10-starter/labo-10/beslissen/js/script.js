// js/script.js - oefening 3: beslissen
// Test elke opdracht met meer dan één waarde: verander de variabele, bewaar, kijk.

// 3.1 Maak twee variabelen a en b en geef elk een getal.
//     Toon "a is groter dan b", "a is kleiner dan b" of "a is gelijk aan b".
let a = 4;
let b = 4;

if (a === b) {
    console.log("a en b zijn gelijk")   
}
else if (a > b) {
    console.log("a s groter dan b")
}
else{
    console.log("b is groter dan a")
}

// 3.2 Maak een variabele temperatuur. Schrijf een if-ladder met drie takken
//     (onder 5, boven 25, en al de rest) die elk een zin naar keuze tonen.
let temperatuur = 26;
if (temperatuur > 25) {
    console.log("het is warm")   
}
else if (temperatuur < 5) {
    console.log("het is koud")
}
else{
    console.log("het is normaal")
}
// 3.3 Maak een variabele dagVanDeWeek met een waarde van 1 tot 7 (1 is maandag).
//     Zoek met een switch de naam van de dag.
//     Toon: De waarde van dagVanDeWeek is 3, dus vandaag is het woensdag.
let dagvanweek = 7;

switch (dagvanweek) {
    case 1:
        console.log("et is maandag")
        break;
    case 2:
        console.log("het is dinsdag")
        break;   
    case 3:
        console.log("et is W")
        break;
    case 4:
        console.log("het is don")
        break; 
    case 5:
        console.log("et is vrij")
        break;
    case 6:
        console.log("het is zat")
        break;
    case 7:
        console.log("het is zon")
        break;
}

// 3.4 Maak een variabele getal met de waarde 800. Toon drie zinnen:
//     800 is (niet) deelbaar door 3
//     800 is (niet) deelbaar door 5
//     800 is (niet) deelbaar door 3 en door 5
let g = 800;
if (800 % 3 === 0) {
    console.log("het is deelbaar door 3")
}
else{
    console.log("het is niet deelbaar door 3")
}
if (800 % 5 === 0) {
    console.log("het is deelbaar door 5")
}
else{
    console.log("het is niet deelbaar door 5")
}
if (800 % 3 === 0 && 800 % 5 === 0) {
    console.log("het is deelbaar door 3 en 5")
}
else{
    console.log("het is niet deelbaar door 3 en 5")
}


// 3.5 Maak een variabele aantal. Toon "1 koffie" als aantal 1 is, en anders
//     bijvoorbeeld "3 koffies". Gebruik een ternary.

let aantal = 1;

const woord = aantal === 1 ? "koffie" : "koffies";
console.log(`${aantal} ${woord}`)