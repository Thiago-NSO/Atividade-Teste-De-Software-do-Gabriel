const prompt = require("prompt-sync")();

const n = parseInt(prompt("Digite um número: "));
let lista = [];

for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
        lista.push(i);
    }
}

console.log("Divisores de", n, ":", lista.join(", "));
