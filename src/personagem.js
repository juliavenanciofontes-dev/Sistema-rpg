// Feito por: Mateus P. Reis

class Personagem {

    constructor(nome, classe, nivel, XP) {

        this.nome = nome;
        this.classe = classe;
        this.nivel = nivel;
        this.XP = XP;

    }
}


function criarPersonagem(nome, classe, nivel, XP) {

    const personagem = new Personagem(nome, classe, nivel, XP);
    return personagem;
    
}

module.exports = { Personagem, criarPersonagem };