//desenvolvido por Yuri Roberto C. de Souza
function verificaNome(nome) {
    const naotemnumero = nome.replace(/\d+/g, '');
    if (naotemnumero !== nome){
        return "Contém números no nome do personagem.";
    } else {
        return nome;
    }
}

function bonusXP(XPobtido) {
    let bonus = 0.2 * XPobtido;
    let XPtotal = XPobtido + bonus;
    return XPtotal;
}

module.exports = {verificaNome, bonusXP};