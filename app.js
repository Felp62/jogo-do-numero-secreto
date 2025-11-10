let listaDeNumerosSorteados = [];
let numeroLimite = 100;
let numeroSecreto = gerarNumeroAleatorio();
console.log (numeroSecreto)
let tentativas = 1;

function exibirTextos (tag, texto){
    let campo = document.querySelector (tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate: 1.10});
}
function exibirMensagens(){
    exibirTextos ("h1" , "Jogo do número secreto");
    exibirTextos ("p" , "Escolha um número entre 1 e 100");
}
exibirMensagens();

function verificarChute () {
    let chute = document.querySelector ("input").value;
    if (chute == numeroSecreto){
        exibirTextos ("h1", "Parabéns, você acertou!");
        let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
        let numeroTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa} !`;
        exibirTextos ("p", numeroTentativas);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else if (chute < numeroSecreto){
        exibirTextos ("h1", "O seu valor é menor que o número secreto!");
    } else {
        exibirTextos ("h1", "O seu valor é maior que o número secreto!");
    }
    tentativas++;
    limparCampo ();
}

function gerarNumeroAleatorio (){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementos = listaDeNumerosSorteados.length;

    if (quantidadeDeElementos == numeroLimite){
        listaDeNumerosSorteados = {};
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}
function limparCampo (){
    chute = document.querySelector ("input");
    chute.value = "";
}
function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    console.log (numeroSecreto);
    limparCampo();
    exibirMensagens();
    tentativas = 1;
    document.getElementById("reiniciar").setAttribute ("disabled", true);
}