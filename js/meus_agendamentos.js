import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    deleteDoc,
    doc,
    updateDoc
}
from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const lista =
    document.getElementById(
        "listaAgendamentos"
    );

const email =
    localStorage.getItem(
        "email"
    );

let acaoConfirmacao = null;

function abrirModal(
    mensagem,
    callback
){

    document
    .getElementById(
        "mensagemModal"
    )
    .textContent =
    mensagem;

    document
    .getElementById(
        "modalConfirmacao"
    )
    .classList.add(
        "ativo"
    );

    acaoConfirmacao =
    callback;
}

function fecharModal(){

    document
    .getElementById(
        "modalConfirmacao"
    )
    .classList.remove(
        "ativo"
    );
}

document
.getElementById(
    "btnCancelarModal"
)
.onclick =
fecharModal;

document
.getElementById(
    "btnConfirmarModal"
)
.onclick =
function(){

    fecharModal();

    if(acaoConfirmacao){
        acaoConfirmacao();
    }

};

document.getElementById(
    "nomeUsuario"
).textContent =
    localStorage.getItem(
        "nomeUsuario"
    );

async function carregarAgendamentos(){

    lista.innerHTML = "";

    const snapshot =
        await getDocs(
            collection(
                db,
                "agendamentos"
            )
        );

    snapshot.forEach(
        documento=>{

            const dados =
                documento.data();

            if(
                dados.email !== email
            ){
                return;
            }

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "card-consulta";

            card.innerHTML = `

    <h3>CONSULTA AGENDADA</h3>

    <p>
        <b>Profissional:</b>
        ${dados.profissional}
    </p>

    <p>
        <b>Atendimento:</b>
        ${dados.atendimento}
    </p>

    <p>
        <b>Data:</b>
        ${String(dados.dia).padStart(2,"0")}/
        ${String(Number(dados.mes)+1).padStart(2,"0")}/
        ${dados.ano}
    </p>

    <p>
        <b>Horário:</b>
        ${dados.horario}
    </p>

    ${
        dados.status === "Concluída"

        ?

        `

        <p class="consulta-concluida">
            ✓ Você já realizou esta consulta.
        </p>

        `

        :

        `

        <div class="botoes">

            <button
            class="desmarcar"
            data-id="${documento.id}">
                DESMARCAR
            </button>

            <button
            class="concluir"
            data-id="${documento.id}">
                CONCLUÍDO
            </button>

        </div>

          `
    }

`;

            lista.appendChild(
                card
            );

        }
    );

    adicionarEventos();
}

function adicionarEventos(){

    document
    .querySelectorAll(".desmarcar")
    .forEach(botao=>{

        botao.onclick = ()=>{

            abrirModal(

                "Deseja desmarcar esta consulta?",

                async ()=>{

                    await deleteDoc(

                        doc(
                            db,
                            "agendamentos",
                            botao.dataset.id
                        )

                    );

                    abrirModal(

                        "Consulta desmarcada com sucesso! Deseja remarcar?",

                        ()=>{

                            window.location.href =
                            "agendamento.html";

                        }

                    );

                    document
                    .getElementById("btnCancelarModal")
                    .onclick = ()=>{

                        fecharModal();

                        window.location.href =
                        "painel.html";

                    };

                }

            );

        };

    });

    document
    .querySelectorAll(".concluir")
    .forEach(botao=>{

        botao.onclick = ()=>{

            abrirModal(

                "Confirmar que esta consulta foi realizada?",

                async ()=>{

                    await updateDoc(

                        doc(
                            db,
                            "agendamentos",
                            botao.dataset.id
                        ),

                        {
                            status:"Concluída"
                        }

                    );

                    carregarAgendamentos();

                }

            );

        };

    });

}
carregarAgendamentos();