let listaConvidados = [];

function cadastrar() {
    let nome = document.getElementById("convidado").value;
    if (nome === "") {
        alert("Digite o nome do convidado!");
        return;
    }
    if (listaConvidados.length >= 10) {
        alert("A lista está cheia! Máximo de 10 convidados.");
        return;
    }
    listaConvidados.push(nome);
    document.getElementById("convidado").value = "";
}

function remover() {
    if (listaConvidados.length === 0) {
        alert("A lista está vazia, não há convidados para remover!");
        return;
    }

    let nomeRemover = document.getElementById("convidado").value;
    if (nomeRemover === null) return;
    let indice = listaConvidados.indexOf(nomeRemover);
    if (indice === -1) {
        alert("Nome não encontrado na lista!");
    } else {
        listaConvidados.splice(indice, 1);
        alert("Convidado removido com sucesso!");
    }
}

function exibir() {
    let ol = document.getElementById("lista_convidados");
    ol.innerHTML = "";
    for (let i = 0; i < listaConvidados.length; i++) {
        ol.innerHTML += "<li>" + listaConvidados[i] + "</li>";
    }
}