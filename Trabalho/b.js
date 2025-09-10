const prompt = require("prompt-sync")();

let a = parseInt(prompt("Digite o primeiro número: "));
let b = parseInt(prompt("Digite o segundo número: "));

function mdc(x, y) {
    while (y !== 0) {
        let temp = y;
        y = x % y;
        x = temp;
    }
    return x;
}

console.log(`O MDC de ${a} e ${b} é:`, mdc(a, b));