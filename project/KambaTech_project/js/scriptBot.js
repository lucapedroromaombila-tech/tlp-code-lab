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

    if(texto == 'ola' || texto == 'oi'){
        conversa.innerHTML += `<p>Olá! Tudo bem contigo?</p>`;
    }
    else if(texto == 'bom dia' || texto == 'boa tarde' || texto == 'boa noite'){
        conversa.innerHTML += `<p>Olá! Em que posso ajudar?</p>`;
    }
    else if(texto == 'quem es tu' || texto == 'quem es'){
        conversa.innerHTML += `<p>Sou o KambaBot, o assistente da KambaTech.</p>`;
    }
    else if(texto == 'o que e a kambatech'){
        conversa.innerHTML += `<p>A KambaTech é uma equipa dedicada à assistência informática.</p>`;
    }
    else if(texto == 'onde estao localizados' || texto == 'onde fica a kambatech'){
        conversa.innerHTML += `<p>Estamos localizados em [Zona verde/Benfica], Luanda.</p>`;
    }
    else if(texto == 'preciso de ajuda' || texto == 'ajuda'){
        conversa.innerHTML += `<p>Diz-me o que precisas.</p>`;
    }
    else if(texto == 'obrigado' || texto == 'obrigada'){
        conversa.innerHTML += `<p>De nada!</p>`;
    }
    else{
        conversa.innerHTML += `<p>Não percebi muito bem. Podes explicar melhor?</p>`;
    }

});
