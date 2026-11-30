const abrir = document.getElementById("abrir");
const fechar = document.getElementById("fechar");
const janela = document.getElementById("janela");
const enviar = document.getElementById("enviar");
const mensagem = document.getElementById("mensagem");
const conversa = document.getElementById("conversa");


abrir.addEventListener("click", function () {
    janela.style.display = "block";

});

fechar.addEventListener("click", function () {
    janela.style.display = "none";
});


enviar.addEventListener("click", function () {

    const textoOriginal = mensagem.value.trim();
    const texto = textoOriginal.toLowerCase()

    if (texto === "") {
        return;
    }

    conversa.innerHTML += `<p><strong>Tu:</strong> ${texto}</p>`;

    mensagem.value = "";

    if(texto =='ola'){
        conversa.innerHTML += ` <p>oi tudo bem duran</p>`;
    }
    else if((texto=='ola bom dia' || texto=='ola boa tarde' || texto == 'ola boa noite') || (texto=='bom dia' || texto=='boa tarde' || texto == 'boa noite')){
        conversa.innerHTML += `<p>ola boa tarde em que posso o ajudar?</p>`
    }
    

});
