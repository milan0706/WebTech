// js/script.js - oefening 4: lussen

// 4.1 Toon de getallen van 1 tot en met 100, elk op een eigen regel.
for (let index = 0; index <= 100; index++) {
    console.log(index);
    
}

// 4.2 Toon alle veelvouden van 5 tot en met 100: 5, 10, 15, ...
for (let index = 0; index <= 100; index+= 5) {
    console.log(index); 
}

// 4.3 De som van alle getallen onder 10 die een veelvoud zijn van 3 of van 5, is 23
//     (3 + 5 + 6 + 9). Bereken dezelfde som voor alle getallen onder 1000.
//     Toon: De som is ...
let totaal =0;
for (let index = 0; index < 1000; index++) {
    if (index % 3 === 0 || index % 5 === 0) {
      totaal += index  
    } 
}
console.log(`de som is ${totaal}`)

// 4.4 FizzBuzz. Loop van 1 tot en met 100. Een veelvoud van 3 toont "Fizz",
//     een veelvoud van 5 toont "Buzz", een veelvoud van 3 en van 5 toont "FizzBuzz",
//     elk ander getal toont zichzelf.
for (let index = 1; index < 101; index++) {
    if (index % 3 === 0 && index % 5 === 0) {
        console.log("FizzBuzz")
    }
    else if (index % 3 === 0) {
        console.log("Fizz")
    }
    else if (index % 5 === 0) {
        console.log("Buzz")
    }
    else{
        console.log(index)
    }
}

// 4.5 Je hebt 50 euro. Een koffie kost 3.2 euro. Koop koffies zolang je saldo
//     volstaat (while). Toon: ... koffies, nog ... euro over

const kof = 3.2;
let aantalkof = 0;
let geld = 50;

while (geld >= kof) {
    geld -= kof
    aantalkof += 1
    console.log(`${aantalkof} koffies, nog ${geld.toFixed(2)} euro over`)
}