import { db } from "./firebase.js";

import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    collection,
    getDocs
}
from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const email =
localStorage.getItem("email");

const metasPadrao = [

    {
        nome:"Hidratação",
        descricao:
        "Beba pelo menos 2 litros de água por dia."
    },

    {
        nome:"Atividade Física",
        descricao:
        "Faça pelo menos 30 minutos de exercício físico."
    },

    {
        nome:"Sono",
        descricao:
        "Durma entre 7 e 9 horas por noite."
    },

    {
        nome:"Exposição Solar",
        descricao:
        "Tome de 15 a 20 minutos de sol diariamente."
    },

    {
        nome:"Boa Alimentação",
        descricao:
        "Consuma frutas, verduras e alimentos saudáveis."
    }

];

window.onload = async ()=>{

    if(!email){

        alert(
            "Usuário não encontrado."
        );

        return;

    }

    const nome = localStorage.getItem("nomeUsuario");

    if(nome){

        document.getElementById(
            "nomeUsuario"
        ).textContent = nome;

    }

    if(nome){

        const elemento =
        document.getElementById(
            "nomeUsuario"
        );

        if(elemento){

            elemento.textContent =
            nome;

        }

    }

    await criarMetasPadrao();

    await atualizarSequencia();

    await carregarPainel();

};

async function criarMetasPadrao(){

    for(const meta of metasPadrao){

        const id =
        `${email}_${meta.nome}`;

        const ref =
        doc(
            db,
            "metas",
            id
        );

        const existe =
        await getDoc(ref);

        if(!existe.exists()){

            await setDoc(
                ref,
                {
                    email,
                    nome:meta.nome,
                    descricao:
                    meta.descricao,
                    progresso:0,
                    conquistas:0,
                    ultimoRegistro:""
                }
            );

        }

    }

}

function obterClasseMeta(nome){

    nome =
    nome.toLowerCase();

    if(
        nome.includes("hidratação")
    ){
        return "azul-meta";
    }

    if(
        nome.includes("atividade")
    ){
        return "verde-meta";
    }

    if(
        nome.includes("sono")
    ){
        return "roxo-meta";
    }

    if(
        nome.includes("solar")
    ){
        return "amarelo-meta";
    }

    if(
        nome.includes("alimentação")
    ){
        return "laranja-meta";
    }

    return "azul-meta";

}

function obterIconeMeta(nome){

    nome =
    nome.toLowerCase();

    if(
        nome.includes("hidratação")
    ){
        return "fa-glass-water";
    }

    if(
        nome.includes("atividade")
    ){
        return "fa-person-running";
    }

    if(
        nome.includes("sono")
    ){
        return "fa-bed";
    }

    if(
        nome.includes("solar")
    ){
        return "fa-sun";
    }

    if(
        nome.includes("alimentação")
    ){
        return "fa-apple-whole";
    }

    return "fa-bullseye";

}

function obterDescricaoMeta(dados){

    if(dados.descricao){
        return dados.descricao;
    }

    if(dados.nome === "Hidratação"){
        return "Beba pelo menos 2 litros de água por dia.";
    }

    if(dados.nome === "Atividade Física"){
        return "Faça pelo menos 30 minutos de exercício físico.";
    }

    if(dados.nome === "Sono"){
        return "Durma entre 7 e 9 horas por noite.";
    }

    if(dados.nome === "Exposição Solar"){
        return "Tome de 15 a 20 minutos de sol diariamente.";
    }

    if(dados.nome === "Boa Alimentação"){
        return "Consuma frutas, verduras e alimentos saudáveis.";
    }

    return "Meta personalizada criada por você.";

}

async function carregarPainel(){

    const container =
    document.getElementById(
        "gridMetas"
    );

    if(!container){
        return;
    }

    container.innerHTML = "";

    let totalConquistas = 0;

    const snapshot =
    await getDocs(
        collection(
            db,
            "metas"
        )
    );

    snapshot.forEach(docu=>{

        const dados =
        docu.data();

        if(
            dados.email !== email
        ){
            return;
        }

        totalConquistas +=
        dados.conquistas || 0;

        const classe =
        obterClasseMeta(
            dados.nome
        );

        const icone =
        obterIconeMeta(
            dados.nome
        );

        const card =
        document.createElement(
            "div"
        );

        card.className =
        `meta-card ${classe}`;

        card.innerHTML = `

        <h2>
            <i class="fa-solid ${icone}"></i>
            ${dados.nome}
        </h2>

        <p>
            ${obterDescricaoMeta(dados)}
        </p>

        <div class="barra">
            <div
            class="progresso"
            style="
            width:${dados.progresso}%">
            </div>
        </div>

        <span>
            ${dados.progresso}%
        </span>

        <button
        onclick="
        aumentarMeta(
        '${docu.id}'
        )">

        Concluir etapa (+10%)

        </button>

        `;

        container.appendChild(
            card
        );

    });

    document.getElementById(
        "conquistas"
    ).textContent =
    totalConquistas;

    criarCardAdicionarMeta();

}

window.mostrarConquistas =
async function(){

    const lista = [];

    const snapshot =
    await getDocs(
        collection(
            db,
            "metas"
        )
    );

    snapshot.forEach(docu=>{

        const dados =
        docu.data();

        if(
            dados.email !== email
        ){
            return;
        }

        const conquistas =
        dados.conquistas || 0;

        if(
            conquistas > 0
        ){

            let titulo =
            dados.nome;

            if(
                dados.nome ===
                "Hidratação"
            ){
                titulo =
                "💧 Mestre da Hidratação";
            }
            else if(
                dados.nome ===
                "Atividade Física"
            ){
                titulo =
                "🏃 Corpo em Movimento";
            }
            else if(
                dados.nome ===
                "Sono"
            ){
                titulo =
                "😴 Guardião do Sono";
            }
            else if(
                dados.nome ===
                "Exposição Solar"
            ){
                titulo =
                "☀️ Amigo do Sol";
            }
            else if(
                dados.nome ===
                "Boa Alimentação"
            ){
                titulo =
                "🍎 Alimentação de Ouro";
            }

            lista.push(
                `${titulo} (${conquistas}x)`
            );

        }

    });

    if(
        lista.length === 0
    ){

        alert(
            "🏆 Nenhuma conquista ainda!\n\n" +
            "Complete suas metas diariamente para desbloquear conquistas."
        );

        return;

    }

    alert(
        "🏆 SUAS CONQUISTAS\n\n" +
        lista.join("\n")
    );

};

function criarCardAdicionarMeta(){

    const container =
    document.getElementById(
        "gridMetas"
    );

    const card =
    document.createElement(
        "div"
    );

    card.className =
    "meta-card adicionar-meta";

    card.innerHTML = `

    <h2>
        <i class="fa-solid fa-bullseye"></i>
        Nova Meta
    </h2>

    <p>
        Crie uma meta personalizada para acompanhar seus objetivos.
    </p>

    <input
    type="text"
    id="novaMeta"
    placeholder="Nome da meta">

    <input
    type="text"
    id="descricaoMeta"
    placeholder="Descrição da meta">

    <button id="btnAdicionarMeta">
        Adicionar Meta
    </button>

    `;

    container.appendChild(card);

    document
    .getElementById(
        "btnAdicionarMeta"
    )
    ?.addEventListener(
        "click",
        adicionarMeta
    );

}

async function adicionarMeta(){

    const input =
    document.getElementById(
        "novaMeta"
    );

    const nome =
    input.value.trim();

    const descricao =
    document.getElementById(
        "descricaoMeta"
    ).value.trim();

    if(!nome){

        alert(
            "Digite uma meta."
        );

        return;

    }

    const id =
    email +
    "_" +
    Date.now();

    await setDoc(
        doc(
            db,
            "metas",
            id
        ),
        {
            email,
            nome,
            descricao:
            descricao ||
            "Meta personalizada criada por você.",
            progresso:0,
            conquistas:0,
            ultimoRegistro:""
        }
    );

    input.value = "";
    document.getElementById(
    "descricaoMeta"
    ).value = "";

    carregarPainel();

}

window.aumentarMeta =
async function(id){

    const ref =
    doc(
        db,
        "metas",
        id
    );

    const snap =
    await getDoc(ref);

    if(!snap.exists()){
        return;
    }

    const dados =
    snap.data();

    const hoje =
    new Date()
    .toISOString()
    .split("T")[0];

    if(
        dados.ultimoRegistro ===
        hoje
    ){

        alert(
            "Você já registrou esta meta hoje. Volte amanhã."
        );

        return;

    }

    let progresso =
    dados.progresso + 10;

    let conquistas =
    dados.conquistas || 0;

    if(
        progresso >= 100
    ){

        progresso = 0;

        conquistas++;

        alert(
            "Parabéns! Você desbloqueou uma conquista."
        );

    }

    await updateDoc(
        ref,
        {
            progresso,
            conquistas,
            ultimoRegistro:
            hoje
        }
    );

    await registrarDiaAtivo();

    carregarPainel();

};

async function registrarDiaAtivo(){

    const ref =
    doc(
        db,
        "usuarios",
        email
    );

    const snap =
    await getDoc(ref);

    let sequencia = 0;
    let ultimoDia = "";

    if(
        snap.exists()
    ){

        sequencia =
        snap.data().sequencia || 0;

        ultimoDia =
        snap.data().ultimoDia || "";

    }

    const hoje =
    new Date();

    const dataHoje =
    hoje.toISOString()
    .split("T")[0];

    const ontem =
    new Date();

    ontem.setDate(
        hoje.getDate() - 1
    );

    const dataOntem =
    ontem.toISOString()
    .split("T")[0];

    if(
        ultimoDia === ""
    ){

        sequencia = 1;

    }
    else if(
        ultimoDia === dataOntem
    ){

        sequencia++;

    }
    else if(
        ultimoDia !== dataHoje
    ){

        sequencia = 1;

    }

    await setDoc(
        ref,
        {
            sequencia,
            ultimoDia:dataHoje
        },
        {
            merge:true
        }
    );

    document.getElementById(
        "sequencia"
    ).textContent =
    sequencia;

}

async function atualizarSequencia(){

    const ref =
    doc(
        db,
        "usuarios",
        email
    );

    const snap =
    await getDoc(ref);

    if(
        !snap.exists()
    ){

        document.getElementById(
            "sequencia"
        ).textContent = 0;

        return;

    }

    let sequencia =
    snap.data().sequencia || 0;

    const ultimoDia =
    snap.data().ultimoDia || "";

    const hoje =
    new Date();

    const ontem =
    new Date();

    ontem.setDate(
        hoje.getDate() - 1
    );

    const dataHoje =
    hoje.toISOString()
    .split("T")[0];

    const dataOntem =
    ontem.toISOString()
    .split("T")[0];

    if(
        ultimoDia &&
        ultimoDia !== dataHoje &&
        ultimoDia !== dataOntem
    ){

        sequencia = 0;

        await updateDoc(
            ref,
            {
                sequencia:0
            }
        );

    }

    document.getElementById(
        "sequencia"
    ).textContent =
    sequencia;

}

window.mostrarSequencia =
function(){

    const dias =
    Number(
        document.getElementById(
            "sequencia"
        ).textContent
    );

    let mensagem = "";

    if(dias === 0){

        mensagem =
        "Você perdeu sua sequência. Recomece hoje.";

    }
    else if(dias < 7){

        mensagem =
        `Você possui ${dias} dia(s) de sequência. Continue firme.`;

    }
    else if(dias < 30){

        mensagem =
        `Parabéns. Você possui ${dias} dias consecutivos.`;

    }
    else{

        mensagem =
        `Incrível. Você possui ${dias} dias de sequência.`;

    }

    alert(
        mensagem
    );

};