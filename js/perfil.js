import { db } from "./firebase.js";

import {
    collection,
    getDocs
}
from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const emailUsuario =
    localStorage.getItem("email") || "";

const nomeUsuario =
    localStorage.getItem("nomeUsuario") || "";

document.getElementById(
    "nomeUsuario"
).textContent = nomeUsuario;

document.getElementById(
    "email"
).textContent = emailUsuario;

document.getElementById(
    "nome"
).textContent = nomeUsuario;

document.getElementById(
    "endereco"
).textContent =
    localStorage.getItem(
        "enderecoUsuario"
    ) || "";

document.getElementById(
    "cpf"
).textContent =
    localStorage.getItem(
        "cpfUsuario"
    ) || "";

async function carregarConsultas(){

    const snapshot =
        await getDocs(
            collection(
                db,
                "agendamentos"
            )
        );

    let consultas = [];

    snapshot.forEach(doc=>{

        const dados =
            doc.data();

        if(
            dados.email ===
            emailUsuario
        ){

            consultas.push(
                dados
            );

        }

    });

    document.getElementById(
        "textoQuantidade"
    ).textContent =

        "Quantidade de consultas: " +

        consultas.length;

    if(
        consultas.length === 0
    ){

        document.getElementById(
            "textoProxima"
        ).textContent =

            "Próxima consulta: Nenhuma";

        return;
    }

    const agora = new Date();

    const consultasFuturas =

        consultas.filter(
            consulta=>{

                const dataConsulta =
                    new Date(
                        consulta.ano,
                        consulta.mes,
                        consulta.dia,
                        consulta.horario.split(":")[0],
                        consulta.horario.split(":")[1]
                    );

                return dataConsulta >= agora;

            }
        );

    consultasFuturas.sort(
        (a,b)=>{

            const dataA =
                new Date(
                    a.ano,
                    a.mes,
                    a.dia,
                    a.horario.split(":")[0],
                    a.horario.split(":")[1]
                );

            const dataB =
                new Date(
                    b.ano,
                    b.mes,
                    b.dia,
                    b.horario.split(":")[0],
                    b.horario.split(":")[1]
                );

            return dataA - dataB;

        }
    );

    if(
        consultasFuturas.length > 0
    ){

        const proxima =
            consultasFuturas[0];

        const dataFormatada =

            String(
                proxima.dia
            ).padStart(2,"0")

            + "/" +

            String(
                Number(
                    proxima.mes
                ) + 1
            ).padStart(2,"0")

            + "/" +

            proxima.ano;

        document.getElementById(
            "textoProxima"
        ).textContent =

            "Próxima consulta: " +

            dataFormatada;

        document.getElementById(
            "conteudoProxima"
        ).innerHTML =

            "<strong>Profissional</strong><br>" +
            proxima.profissional +

            "<br><br>" +

            "<strong>Atendimento</strong><br>" +
            proxima.atendimento +

            "<br><br>" +

            "<strong>Data</strong><br>" +
            dataFormatada +

            "<br><br>" +

            "<strong>Horário</strong><br>" +
            proxima.horario;

    }

    let listaDatas = "";

    consultas.forEach(
        consulta=>{

            listaDatas +=

                String(
                    consulta.dia
                ).padStart(2,"0")

                + "/" +

                String(
                    Number(
                        consulta.mes
                    ) + 1
                ).padStart(2,"0")

                + "/" +

                consulta.ano +

                "<br>";

        }
    );

    document.getElementById(
        "conteudoQuantidade"
    ).innerHTML =

        "<strong>Total</strong><br>" +

        consultas.length +

        " consulta(s)<br><br>" +

        "<strong>Datas</strong><br>" +

        listaDatas;
}

carregarConsultas();

document
.getElementById("abrirProxima")
.addEventListener(
    "click",
    function(){

        const conteudo =
            document.getElementById(
                "conteudoProxima"
            );

        conteudo.style.display =

            conteudo.style.display ===
            "block"

            ? "none"

            : "block";
    }
);

document
.getElementById("abrirQuantidade")
.addEventListener(
    "click",
    function(){

        const conteudo =
            document.getElementById(
                "conteudoQuantidade"
            );

        conteudo.style.display =

            conteudo.style.display ===
            "block"

            ? "none"

            : "block";
    }
);