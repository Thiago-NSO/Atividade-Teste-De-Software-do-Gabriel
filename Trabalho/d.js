const prompt = require("prompt-sync")();

let n = parseInt(prompt("Digite o valor de n: "));
let k = parseInt(prompt("Digite o valor de k: "));

function fatorial(num) {
    let res = 1;
    for (let i = 2; i <= num; i++) {
        res *= i;
    }
    return res;
}

if (k > n) {
    console.log("Erro: k não pode ser maior que n.");
} else {
    let combinacao = fatorial(n) / (fatorial(k) * fatorial(n - k));
    console.log(`C(${n},${k}) = ${combinacao}`);
}

