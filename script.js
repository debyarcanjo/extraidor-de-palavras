const botaoMostraPalavras = document.querySelector('#botao-palavrachave');

botaoMostraPalavras.addEventListener('click',mostraPalavrasChaves);

function mostraPalavrasChaves (){
    const texto = document.querySelector('#entrada-de-texto').value;
    const campoResutado = document.querySelector('resultado-palavrachave');
    const palavras = texto.split(" ");

    campoResutado.textContent = palavras.join(", ");
}