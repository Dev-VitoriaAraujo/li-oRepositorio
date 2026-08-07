let horaInicio = Number(prompt("Digite a hora de início do jogo:"));

let horaFim = Number(prompt("Digite a hora de fim do jogo:"));

let duracao;

if (horaFim > horaInicio) {
    duracao = horaFim - horaInicio;
} else {
    duracao = (24 - horaInicio) + horaFim;
}

console.log("A duração do jogo foi de " + duracao + " horas");