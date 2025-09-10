const prompt = require("prompt-sync")();

let notas = [];
for (let i = 1; i <= 4; i++) {
    notas.push(parseFloat(prompt(`Digite a nota ${i}: `)));
}

let media = notas.reduce((acc, n) => acc + n, 0) / 4;

if (media >= 7) {
    console.log(`Média = ${media.toFixed(2)}. Aluno aprovado!`);
} else if (media >= 4) {
    console.log(`Média = ${media.toFixed(2)}. Aluno em final!`);
} else {
    console.log(`Média = ${media.toFixed(2)}. Aluno reprovado!`);
}