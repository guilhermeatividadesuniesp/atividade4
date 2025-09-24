let timeDeFutebol = ["Guilherme", "Gláucio", "Juca", "Babigol", "Zeca"];

console.log(timeDeFutebol[2]);

timeDeFutebol.push("Schuazenildson");
timeDeFutebol.unshift("Zezinho");

timeDeFutebol.pop();

let vaiDobrar = [2, 4, 6, 8];
let dobrados = vaiDobrar.map(vaiDobrar => vaiDobrar * 2);

let numeros = [1, 3, 5, 7, 9];
let maioresQueCinco = numeros.filter(numeros => numeros < 5);