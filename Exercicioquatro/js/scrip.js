let quantidadeMacas = Number(prompt("Digite a quantidade de maçãs:"));

let preco;

if (quantidadeMacas < 12) {
    preco = 1.30;
} else {
    preco = 1.00;
}

let total = quantidadeMacas * preco;

console.log("O custo total é: R$ " + total);