const nome = document.getElementById("nome");
const cep = document.getElementById("cep");
const rua = document.getElementById("rua");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");


// Buscar endereço pelo CEP
cep.addEventListener("blur", () => {

    const valorCep = cep.value;

    fetch(`https://viacep.com.br/ws/${valorCep}/json/`)
        .then(resposta => resposta.json())
        .then(dados => {

            rua.value = dados.logradouro;
            bairro.value = dados.bairro;
            cidade.value = dados.localidade;

            salvarDados();
        });
});


// Salvar dados no localStorage
function salvarDados() {

    const usuario = {
        nome: nome.value,
        cep: cep.value,
        rua: rua.value,
        bairro: bairro.value,
        cidade: cidade.value
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));
}


// Evento do formulário
document.getElementById("formulario").addEventListener("submit", (evento) => {

    evento.preventDefault();

    salvarDados();

    alert("Dados salvos com sucesso!");
});


// Restaurar dados ao abrir a página
window.addEventListener("DOMContentLoaded", () => {

    const dadosSalvos = localStorage.getItem("usuario");

    if (dadosSalvos) {

        const usuario = JSON.parse(dadosSalvos);

        nome.value = usuario.nome;
        cep.value = usuario.cep;
        rua.value = usuario.rua;
        bairro.value = usuario.bairro;
        cidade.value = usuario.cidade;
    }
});