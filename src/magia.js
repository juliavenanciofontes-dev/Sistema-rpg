//Henrique da Silva Nascimento
function conjurarMagia(manaAtual, custoMana) {
    if (manaAtual < custoMana) {
        throw new Error("Mana insuficiente");   
    }

    return manaAtual - custoMana;
}

function dividirDano(danoMagia, quantidadeAlvos){
    if(quantidadeAlvos === 0){
        throw new Error("Não é possível dividir o dano por zero alvos");
    }

    return danoMagia / quantidadeAlvos;
}

module.exports = {
    conjurarMagia,
    dividirDano
}