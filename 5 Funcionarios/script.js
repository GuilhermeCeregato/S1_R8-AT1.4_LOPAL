let nomes = ["João", "Maria", "Ana", "Carla", "Pedro"];
let sexos = ["M", "F", "F", "F", "M"];
let salarios = [2000, 6000, 4500, 7000, 8000];

document.write("<h2>Funcionárias que ganham mais de R$ 5.000</h2>");

let encontrou = false;

for (let i = 0; i < 5; i++) {
    if (sexos[i] === "F" && salarios[i] > 5000) {
        document.write(`<p>Nome: ${nomes[i]} | Sexo: ${sexos[i]} | Salário: R$ ${salarios[i].toFixed(2)}</p>`);
        encontrou = true;
    }
}

if (!encontrou) {
    document.write("<p>Nenhuma funcionária encontrada.</p>");
}