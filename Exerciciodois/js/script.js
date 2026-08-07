let carrosVendidos = Number(prompt("Digite a quantidade de carros vendidos:"));

let valorVendas = Number(prompt("Digite o valor total das vendas:"));

let salarioFixo = Number(prompt("Digite o salário fixo:"));

let comissaoCarro = Number(prompt("Digite a comissão por carro vendido:"));

let salarioFinal = salarioFixo + (carrosVendidos * comissaoCarro) + (valorVendas * 0.05);

console.log("O salário final do vendedor é: R$ " + salarioFinal);