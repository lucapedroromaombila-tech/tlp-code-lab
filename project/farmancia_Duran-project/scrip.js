
const secoes = document.querySelectorAll("article section");
const botoes = document.querySelectorAll("nav button");
const formulario = document.getElementById("formulario");
const resposta = document.getElementById("resposta");


function mostrarSecao(nome) {

    secoes.forEach((secao) => {
        secao.style.display = "none";
    });

    const secaoSelecionada = document.getElementById(nome);

    if (secaoSelecionada) {
        secaoSelecionada.style.display = "block";
    }
}


botoes.forEach((botao) => {

    botao.addEventListener("click", () => {

        const nome = botao.textContent.toLowerCase();

        mostrarSecao(nome);

    });

});

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const nome = document.getElementById("nome").value;

    resposta.textContent = `Obrigado, ${nome}! A tua mensagem foi recebida.`;

    formulario.reset();

});


document.getElementById("ano").textContent =new Date().getFullYear();

mostrarSecao("inicio");
