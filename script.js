const numeroSecreto = Math.floor(Math.random() * 100) + 1;

const maxTentativas = 10;

let tentativas = 0;

const inputPalpite = document.getElementById("palpite");
const botaoChutar = document.getElementById("botaoChutar");
const mensagem = document.getElementById("mensagem");
const tentativasTexto = document.getElementById("tentativas");

botaoChutar.addEventListener("click", verificarPalpite);

function verificarPalpite() {

    const palpite = parseInt(inputPalpite.value);

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {

        mensagem.textContent =
            "Digite um número válido entre 1 e 100.";

        return;
    }

    tentativas++;

    const restantes = maxTentativas - tentativas;

    if (palpite === numeroSecreto) {

        mensagem.textContent =
            "🎉 Você acertou o número!";

        encerrarJogo();

    } else if (palpite < numeroSecreto) {

        mensagem.textContent =
            "O número secreto é MAIOR.";

    } else {

        mensagem.textContent =
            "O número secreto é MENOR.";
    }

    tentativasTexto.textContent =
        `Tentativas restantes: ${restantes}`;

    if (tentativas >= maxTentativas &&
        palpite !== numeroSecreto) {

        mensagem.textContent =
            `❌ Você perdeu! O número secreto era ${numeroSecreto}`;

        encerrarJogo();
    }

    inputPalpite.value = "";

    inputPalpite.focus();
}

function encerrarJogo() {

    botaoChutar.disabled = true;

    tentativasTexto.textContent =
        "Fim de jogo!";
}