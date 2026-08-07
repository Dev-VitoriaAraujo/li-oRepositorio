let nomes = [];

for (let i = 0; i < 20; i++) {
    nomes.push(prompt("Digite um nome:"));
}

nomes.sort();

console.log("Nomes em ordem alfabética:");

for (let i = 0; i < 20; i++) {
    console.log(nomes[i]);
}

let pesquisa = prompt("Digite um nome para pesquisar:");

let indice = nomes.indexOf(pesquisa);

if (indice != -1) {
    console.log("Nome encontrado na posição: " + indice);
} else {
    console.log("Nome não encontrado");
}