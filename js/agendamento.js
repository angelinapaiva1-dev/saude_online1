const nomeUsuario =
    localStorage.getItem("nomeUsuario");

if(nomeUsuario){

    document.getElementById(
        "nomeUsuario"
    ).textContent = nomeUsuario;

}