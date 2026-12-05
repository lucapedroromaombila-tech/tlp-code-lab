
console.log("Farmácia Mbila carregada!");

const formulario = document.querySelector("form");
const ano = document.getElementById("ano");

console.log("Página atual:", document.title);

if (formulario) {
    console.log("Formulário encontrado!");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nome = document.getElementById("nome").value;

        alert(`Obrigado, ${nome}! A tua encomenda foi recebida.`);

        console.log("Encomenda enviada por:", nome);

        formulario.reset();
    });
}

if (ano) {
    ano.textContent = new Date().getFullYear();
    console.log("Ano atualizado:", ano.textContent);
}
