let custoFabrica = Number(prompt("Digite o custo de fábrica do carro:"));

let distribuidor = custoFabrica * 0.28;
let imposto = custoFabrica * 0.45;
let custoFinal = custoFabrica + distribuidor + imposto;

console.log("Custo de fábrica: R$ " + custoFabrica.toFixed(2));
console.log("Valor do distribuidor: R$ " + distribuidor.toFixed(2));
console.log("Valor dos impostos: R$ " + imposto.toFixed(2));
console.log("Custo final do carro: R$ " + custoFinal.toFixed(2));