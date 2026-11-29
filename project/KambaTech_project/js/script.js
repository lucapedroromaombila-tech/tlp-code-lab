
//PAG CONTACTOS
// function user(){

//     const nome = document.getElementById('nome').value.trim()
//     const email = document.getElementById('email').value.trim()
//     const assunto = document.getElementById('assunto').value.trim()
//     const mensagem = document.getElementById('mensagem').value.trim()

//     const base_dados = []
//     const dados_user = [nome,email,assunto,mensagem]

//     base_dados.push(dados_user)

//     console.log(base_dados)
//     let p =  document.getElementById('p');
//     p.innerHTML ='enviaremos uma resposta para o ' + dados_user[1] + '📥'
//     p.style.color = "red";

// }

document.getElementById("formulario-contacto").addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim()
    const email = document.getElementById('email').value.trim()
    const assunto = document.getElementById('assunto').value.trim()
    const mensagem = document.getElementById('mensagem').value.trim()

    const base_dados = []
    const dados_user = [nome,email,assunto,mensagem]

    base_dados.push(dados_user)

    console.log(base_dados)
    let p =  document.getElementById('p');
    p.innerHTML ='enviaremos uma resposta para o ' + dados_user[1] + '📥'
    p.style.color = "red";


});
