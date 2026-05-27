// Criando funções para o jogo
const numeroAleatorio = Math.floor(Math.random() * 100) + 1;
const maxTentativas = 10;
let tentativasUsadas = 0;

// Criando as constantes para os elementos
const campoChute = document.getElementById('chute');
const botaoEnviar = document.getElementById('enviarChute');
const textoResultado = document.getElementById('resultadoChute');
const textoDicas = document.getElementById('dicas');
const textoTentativas = document.getElementById('tentativasRestantes');

// Exibir o número de tentativas restantes na tela
textoTentativas.textContent = `Você tem ${maxTentativas} restantes`;

// Criando o evento de clique no botão para iniciar o jogo
botaoEnviar.addEventListener('click', function(){

    const palpiteUsuario = parseInt(campoChute.value);

    if (isNaN(palpiteUsuario) || palpiteUsuario < 1 || palpiteUsuario > 100) {
        textoResultado.textContent = "Por favor, digite um número válido de 1 a 100.";
        return;
    }

    tentativasUsadas++;
    const tentativasRestantes = maxTentativas - tentativasUsadas;
    textoTentativas.textContent = `Você ainda tem ${tentativasRestantes} tentativa(s)!`;

    // Se conseguiu acertar o número dentro das 10 tentativas
    if (palpiteUsuario === numeroAleatorio) {
        textoResultado.textContent = `Parabéns! Você acertou o número secreto com ${tentativasUsadas} tentativa(s)`;
        textoDicas.textContent = "";
        finalizarJogo();
    }
    // Se não conseguiu acertar dentro das 10 tentativas
    else if (tentativasUsadas >= maxTentativas) {
        textoResultado.textContent = `Fim de jogo! Você perdeu.`;
        textoDicas.textContent = `O número secreto era ${numeroAleatorio}.`;
        finalizarJogo();
    }
    // Se não conseguiu acertar, mas ainda tem tentativas
    else {
        textoResultado.textContent = "Você errou!";
        if (palpiteUsuario < numeroAleatorio) {
            textoDicas.textContent = `O número secreto é maior que ${palpiteUsuario}.`;
        } else {
            textoDicas.textContent = `O número secreto é menor que ${palpiteUsuario}.`;
        }
    }

    // limpar o campo de texto e colocar o cursor de digitação de volta.
    campoChute.value = "";
    campoChute.focus();
});

function finalizarJogo() {
    campoChute.disabled = true;
    botaoEnviar.disabled = true;
}