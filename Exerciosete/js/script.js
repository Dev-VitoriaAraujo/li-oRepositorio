let valor1 = Number(prompt("Digite o primeiro valor:"));

let valor2 = Number(prompt("Digite o segundo valor:"));

let valor3 = Number(prompt("Digite o terceiro valor:"));

let menor;

if (valor1 < valor2 && valor1 < valor3) {
    menor = valor1;
} else if (valor2 < valor1 && valor2 < valor3) {
    menor = valor2;
} else {
    menor = valor3;
}

let soma = valor1 + valor2 + valor3 - menor;

console.log("A soma dos dois maiores valores é: " + soma);