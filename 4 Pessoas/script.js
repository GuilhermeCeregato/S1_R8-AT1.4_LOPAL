 let idades = [];

for (let i = 0; i < 4; i++) {
idades[i] = Number(prompt(`Digite a idade da pessoa ${i + 1}:`));
}

let maior = idades[0];
let posicao = 0;

for (let i = 1; i < idades.length; i++) {
if (idades[i] > maior) {
maior = idades[i];
posicao = i;
}}

document.write(`<p>Maior idade digitada: ${maior}</p>`);
document.write(`<p>Posição da maior idade: ${posicao + 1}</p>`);