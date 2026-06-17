import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs
}
from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

function mostrarAlerta(mensagem){

    const alerta =
        document.getElementById("alerta");

    const texto =
        document.getElementById("textoAlerta");

    texto.textContent = mensagem;

    alerta.classList.add("mostrar");

    setTimeout(() => {

        alerta.classList.remove("mostrar");

    }, 2500);

}

document.addEventListener(
    "DOMContentLoaded",
    async function(){

        const nome =
            localStorage.getItem("nomeUsuario") || "";

        const cpf =
            localStorage.getItem("cpfUsuario") || "";

        const endereco =
            localStorage.getItem("enderecoUsuario") || "";

        const profissional =
            localStorage.getItem("profissionalConsulta") || "";

        document.getElementById("nome").value = nome;
        document.getElementById("cpf").value = cpf;
        document.getElementById("endereco").value = endereco;
        document.getElementById("nomeUsuario").textContent = nome;

        const selectAno =
            document.getElementById("ano");

        const selectMes =
            document.getElementById("mes");

        const selectDia =
            document.getElementById("dia");

        const selectHorario =
            document.getElementById("horario");

        const selectAtendimento =
            document.getElementById("atendimento");

        const atendimentos = {

            "Ricardo":[
                "Consulta de rotina (check-up)",
                "Atendimento para gripe, febre ou dor de garganta",
                "Avaliação de pressão alta ou diabetes",
                "Solicitação e análise de exames",
                "Outros atendimentos"
            ],

            "Thays":[
                "Exame preventivo (Papanicolau)",
                "Consulta sobre métodos contraceptivos",
                "Acompanhamento menstrual",
                "Pré-natal",
                "Outros atendimentos"
            ],

            "Chaguinha":[
                "Reabilitação pós-lesão",
                "Tratamento de dores nas costas",
                "Recuperação pós-cirúrgica",
                "Correção postural",
                "Outros atendimentos"
            ],

            "Odalice":[
                "Limpeza dentária",
                "Tratamento de cáries",
                "Avaliação ortodôntica (aparelho)",
                "Extração dentária",
                "Outros atendimentos"
            ],

            "Vitória":[
                "Curativos",
                "Aplicação de vacinas",
                "Aferição de pressão arterial",
                "Orientação sobre cuidados de saúde",
                "Outros atendimentos"
            ],

            "Marcela":[
                "Terapia para dificuldades na fala",
                "Avaliação da linguagem infantil",
                "Tratamento de alterações na voz",
                "Reabilitação da comunicação",
                "Outros atendimentos"
            ]

        };

        if(
            profissional &&
            atendimentos[profissional]
        ){

            atendimentos[profissional]
            .forEach(atendimento=>{

                const option =
                    document.createElement("option");

                option.value =
                    atendimento;

                option.textContent =
                    atendimento;

                selectAtendimento.appendChild(
                    option
                );

            });

        }

        const anoAtual =
            new Date().getFullYear();

        for(
            let ano = anoAtual;
            ano <= 2035;
            ano++
        ){

            const option =
                document.createElement("option");

            option.value = ano;
            option.textContent = ano;

            selectAno.appendChild(option);

        }

        const meses = [

            "Janeiro",
            "Fevereiro",
            "Março",
            "Abril",
            "Maio",
            "Junho",
            "Julho",
            "Agosto",
            "Setembro",
            "Outubro",
            "Novembro",
            "Dezembro"

        ];

        function atualizarMeses(){

            selectMes.innerHTML =
            '<option value="">ESCOLHA O MÊS</option>';

            const hoje = new Date();

            meses.forEach(
                (mes, indice)=>{

                    const option =
                        document.createElement("option");

                    option.value = indice;
                    option.textContent = mes;

                    if(
                        Number(selectAno.value) === hoje.getFullYear() &&
                        indice < hoje.getMonth()
                    ){

                        option.disabled = true;

                        option.textContent +=
                        " (Indisponível)";
                    }

                    selectMes.appendChild(option);

                }
            );

        }

        selectAno.value = anoAtual;

        atualizarMeses();

        function gerarDias(){

            selectDia.innerHTML =
            '<option value="">ESCOLHA O DIA</option>';

            const ano =
                Number(selectAno.value);

            const mes =
                Number(selectMes.value);

            if(
                selectAno.value === "" ||
                selectMes.value === ""
            ){
                return;
            }

            const hoje = new Date();

            const diasNoMes =
                new Date(
                    ano,
                    mes + 1,
                    0
                ).getDate();

            for(
                let dia = 1;
                dia <= diasNoMes;
                dia++
            ){

                const data =
                    new Date(
                        ano,
                        mes,
                        dia
                    );

                const option =
                    document.createElement("option");

                option.value = dia;
                option.textContent = dia;

                if(
                    data.getDay() === 0 ||
                    data.getDay() === 6
                ){

                    option.disabled = true;

                    option.textContent +=
                    " (Fechado)";
                }

                if(
                    data <
                    new Date(
                        hoje.getFullYear(),
                        hoje.getMonth(),
                        hoje.getDate()
                    )
                ){

                    option.disabled = true;

                    option.textContent +=
                    " (Passou)";
                }

                selectDia.appendChild(option);

            }

        }

        selectAno.addEventListener(
            "change",
            function(){

                atualizarMeses();

                selectDia.innerHTML =
                '<option value="">ESCOLHA O DIA</option>';

            }
        );

        selectMes.addEventListener(
            "change",
            gerarDias
        );

        const horarios = [

            "07:00","07:30",
            "08:00","08:30",
            "09:00","09:30",
            "10:00","10:30",
            "11:00",
            "13:00","13:30",
            "14:00","14:30",
            "15:00","15:30",
            "16:00","16:30",
            "17:00"

        ];

        async function atualizarHorarios(){

            selectHorario.innerHTML =
            '<option value="">ESCOLHA O HORÁRIO</option>';

            const snapshot =
                await getDocs(
                    collection(
                        db,
                        "agendamentos"
                    )
                );

            horarios.forEach(
                horario=>{

                    const option =
                        document.createElement("option");

                    option.value = horario;
                    option.textContent = horario;

                    snapshot.forEach(
                        documento=>{

                            const dados =
                                documento.data();

                            if(

                                dados.ano ==
                                selectAno.value &&

                                dados.mes ==
                                selectMes.value &&

                                dados.dia ==
                                selectDia.value &&

                                dados.horario ==
                                horario

                            ){

                                option.disabled =
                                    true;

                                option.textContent +=
                                    " (Ocupado)";
                            }

                        }
                    );

                    selectHorario.appendChild(
                        option
                    );

                }
            );

        }

        selectDia.addEventListener(
            "change",
            atualizarHorarios
        );

        document
        .getElementById("btnAgendar")
        .addEventListener(
            "click",
            async function(){

                if(

                    !selectAno.value ||
                    !selectMes.value ||
                    !selectDia.value ||
                    !selectHorario.value ||
                    !selectAtendimento.value

                ){

                    mostrarAlerta("Preencha todos os campos.");

                    return;

                }

                try{

                    await addDoc(

                        collection(
                            db,
                            "agendamentos"
                        ),

                        {

                            email:
                            localStorage.getItem(
                                "email"
                            ),

                            nome:
                            nome,

                            cpf:
                            cpf,

                            endereco:
                            endereco,

                            profissional:
                            profissional,

                            atendimento:
                            selectAtendimento.value,

                            ano:
                            selectAno.value,

                            mes:
                            selectMes.value,

                            dia:
                            selectDia.value,

                            horario:
                            selectHorario.value

                        }

                    );

                    localStorage.setItem(
                        "nomeConsulta",
                        nome
                    );

                    localStorage.setItem(
                        "cpfConsulta",
                        cpf
                    );

                    localStorage.setItem(
                        "profissionalConsulta",
                        profissional
                    );

                    localStorage.setItem(
                        "atendimentoSelecionado",
                        selectAtendimento.value
                    );

                    localStorage.setItem(
                        "dataConsulta",
                        `${String(selectDia.value).padStart(2,"0")}/${String(Number(selectMes.value)+1).padStart(2,"0")}/${selectAno.value}`
                    );

                    localStorage.setItem(
                        "horarioConsulta",
                        selectHorario.value
                    );

                    window.location.href =
                        "confirmacao.html";
                        atualizarHorarios();

                }   catch(erro){

                    console.error(
                        erro
                    );

                    mostrarAlerta("Erro ao agendar consulta.");
                }

            }
        );

    }
);