const nome =
    localStorage.getItem(
        "nomeUsuario"
    ) || "";

const cpf =
    localStorage.getItem(
        "cpfUsuario"
    ) || "";

const atendimento =
    localStorage.getItem(
        "atendimentoSelecionado"
    ) || "";

const data =
    localStorage.getItem(
        "dataConsulta"
    ) || "";

const horario =
    localStorage.getItem(
        "horarioConsulta"
    ) || "";

const profissional =
    localStorage.getItem(
        "profissionalConsulta"
    ) || "";

const profissoes = {

    "Ricardo":
        "Ricardo - Médico Geral",

    "Thays":
        "Thays - Ginecologista",

    "Chaguinha":
        "Chaguinha - Fisioterapeuta",

    "Odalice":
        "Odalice - Dentista",

    "Vitória":
        "Vitória - Enfermeira",

    "Marcela":
        "Marcela - Fonoaudióloga"

};

document.getElementById(
    "nomeUsuario"
).textContent = nome;

document.getElementById(
    "paciente"
).value = "Paciente: " + nome;

document.getElementById(
    "cpf"
).value = "CPF: " + cpf;

document.getElementById(
    "atendimento"
).value =
    "Tipo de atendimento: " +
    atendimento;

document.getElementById(
    "data"
).value =
    "Data: " +
    data;

document.getElementById(
    "horario"
).value =
    "Horário: " +
    horario;

document.getElementById(
    "profissional"
).value =
    "Profissional: " +
    profissoes[profissional];