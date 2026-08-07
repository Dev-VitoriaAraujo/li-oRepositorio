let codigo = Number(prompt("Digite o código do empregado:"));

let anoNascimento = Number(prompt("Digite o ano de nascimento:"));

let anoEntrada = Number(prompt("Digite o ano de ingresso na empresa:"));

let idade = 2026 - anoNascimento;

let tempoTrabalho = 2026 - anoEntrada;

console.log("Idade: " + idade);
console.log("Tempo de trabalho: " + tempoTrabalho);

if (idade >= 65 || tempoTrabalho >= 30 || (idade >= 60 && tempoTrabalho >= 25)) {
    console.log("Requerer aposentadoria");
} else {
    console.log("Não requerer");
}