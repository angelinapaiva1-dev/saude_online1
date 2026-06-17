import { db } from "./firebase.js";

import {
    doc,
    setDoc
}
from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

window.onload = function(){

    document.getElementById("email").value =
        localStorage.getItem("email") || "";

};

document
.getElementById("formCadastro")
.addEventListener("submit", async function(event){

    event.preventDefault();

    const email =
        document.getElementById("email").value;

    const senha =
        document.getElementById("senha").value;

    const confirmarSenha =
        document.getElementById("confirmarSenha").value;

    if(senha !== confirmarSenha){

        alert("As senhas não coincidem.");
        return;

    }

    const encoder = new TextEncoder();
    const data = encoder.encode(senha);

    const hashBuffer =
        await crypto.subtle.digest(
            "SHA-256",
            data
        );

    const hashArray =
        Array.from(
            new Uint8Array(hashBuffer)
        );

    const senhaHash =
        hashArray
        .map(byte =>
            byte.toString(16)
            .padStart(2, "0")
        )
        .join("");

    try{

        await setDoc(
            doc(db, "usuarios", email),
            {
                email: email,
                senhaHash: senhaHash,
                criadoEm: new Date()
            }
        );

        localStorage.setItem("email", email);
        localStorage.setItem("senhaHash", senhaHash);

        alert("Cadastro realizado com sucesso!");

        window.location.href =
            "informacoes.html";

    }catch(erro){

        console.error(erro);

        alert(
            "Erro ao salvar usuário: " +
            erro.message
        );

    }

});