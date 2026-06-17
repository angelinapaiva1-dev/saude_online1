const nome = localStorage.getItem("nomeUsuario");

if(nome){

    document.getElementById("nomeUsuario").textContent = nome;

}