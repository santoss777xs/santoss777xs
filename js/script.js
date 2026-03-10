
function mostrarResposta(elemento) {
    var resposta = elemento.querySelector(".resposta");
    if (resposta.style.display === "block") {
        resposta.style.display = "none";
    } else {
        resposta.style.display = "block";
    }
}
