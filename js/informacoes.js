import { db } from "./firebase.js";

import {
    doc,
    setDoc
}
from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const cpfInput =
    document.getElementById("cpf");

cpfInput.addEventListener(
    "input",
    function(){

        let valor =
            this.value.replace(/\D/g, "");

        valor = valor.replace(
            /(\d{3})(\d)/,
            "$1.$2"
        );

        valor = valor.replace(
            /(\d{3})(\d)/,
            "$1.$2"
        );

        valor = valor.replace(
            /(\d{3})(\d{1,2})$/,
            "$1-$2"
        );

        this.value = valor;

    }
);

window.onload = function(){

    document.getElementById("nome").value =
        localStorage.getItem("nomeUsuario") || "";

    document.getElementById("endereco").value =
        localStorage.getItem("enderecoUsuario") || "";

    document.getElementById("cpf").value =
        localStorage.getItem("cpfUsuario") || "";

};

document
.getElementById("formInformacoes")
.addEventListener(
    "submit",
    async function(event){

        event.preventDefault();

        const nome =
            document.getElementById("nome").value;

        const endereco =
            document.getElementById("endereco").value;

        const cpf =
            document.getElementById("cpf").value;

        const cpfLimpo =
            cpf.replace(/\D/g, "");

        if(cpfLimpo.length !== 11){

            alert(
                "CPF deve conter 11 dígitos."
            );

            return;

        }

        const email =
            localStorage.getItem("email");

        if(!email){

            alert(
                "Email não encontrado. Faça o cadastro novamente."
            );

            return;

        }

        try{

            await setDoc(
                doc(db, "usuarios", email),
                {
                    nome: nome,
                    endereco: endereco,
                    cpf: cpf
                },
                {
                    merge: true
                }
            );

            localStorage.setItem(
                "nomeUsuario",
                nome
            );

            localStorage.setItem(
                "enderecoUsuario",
                endereco
            );

            localStorage.setItem(
                "cpfUsuario",
                cpf
            );

            alert(
                "Informações salvas com sucesso!"
            );

            window.location.href =
                "painel.html";

        }catch(erro){

            console.error(erro);

            alert(
                "Erro ao salvar informações: " +
                erro.message
            );

        }

    }
);