let nomes = [];
let alturas = [];
let resposta = "sim";

while (resposta.toLowerCase() == "sim") {
    nomes.push(prompt("Nome:"));
    alturas.push(Number(prompt("Altura:")));

    resposta = prompt("Deseja cadastrar outra pessoa? (sim/não)");
}

let maior = alturas[0];
let menor = alturas[0];
let nomeMaior = nomes[0];
let nomeMenor = nomes[0];

for (let i = 1; i < alturas.length; i++) {
    if (alturas[i] > maior) {
        maior = alturas[i];
        nomeMaior = nomes[i];
    }

    if (alturas[i] < menor) {
        menor = alturas[i];
        nomeMenor = nomes[i];
    }
}

alert(
    "Maior altura: " + maior + "m\n" +
    "Pessoa: " + nomeMaior + "\n\n" +
    "Menor altura: " + menor + "m\n" +
    "Pessoa: " + nomeMenor
);