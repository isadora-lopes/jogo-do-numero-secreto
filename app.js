// declaro uma variável pro numero secreto e nomeio ela
// 
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 100');
}

exibirMensagemInicial();



function verificarChute() {
    let chute = parseInt(document.querySelector('input').value); // o parse int converte o chute da pessoa de texto pra número,
    // CRIAÇÃO DO SISTEMA DE QUENTE E FRIO!!!!!!!

    // primeiro uso o math.abs que vai fazer a subtração do valor inserido por ele mesmo. porém, como  resultado poderia dar negativo
    // (por ex. se a pessoa colocar um número menor do número correto), vamos usar o comando math.abs que vai retornar o número positivo (ex: 5 - 20 = 15)

    let diferenca = Math.abs(chute - numeroSecreto);

    // crio a variável de dica, pois se eu declarear dentro do switch, só valerá para cada case

    let dica = "";

    // vou criar o switch a.k.a case
    // uso o break pois se não o javascript encontra um case (ou if) verdadeiro, ele entra nele, e se eu não colocar o break separando, ele vai executar todos os cases que vem depois do case verdadeiro

    switch (true) {
        case (diferenca <= 5):
        dica = "Tá pegando fogo! O número está muito perto! 🔥";
        break;
        case (diferenca <= 15):
        dica = "Tá quente, mas não tanto!";
        break;
        case (diferenca <= 30):
        dica = "Tá morno hein!";
        break;
        default:
        dica = "Tá frio!";
    }
    
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', `O número secreto é menor. ${dica}`);
        } else {
            exibirTextoNaTela('p', `O número secreto é maior. ${dica}`);
        }
        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    return parseInt(Math.random() * 100 + 1);
}

function limparCampo() {
    let chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true)
}







