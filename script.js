let cadastro = falso;

document.getElementById("toggle").onclick = () =>{

    cadastro = !cadastro;

    document.getElementById("titulo").innerText = cadastro ? "Cadastro" : "Login";
    document.querySelector("button").innerText = Cadastro ? "Cadastrar" : "Entrar";
    document.getElementById("mensagens").innerHTML = "";
}

document.getElementById("form").onsubmit = (e) => {

    e.preventDefault();

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    mensagem.innerHTML ="";
    if (email.includes ("@") || !email.include (".")); {
        
    }






}



