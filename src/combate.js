// Desenvolvido por: Julia Venâncio Fontes

function calcularDano(hp, dano) {
    return Math.max(0, hp - dano);
}

function calcularCura(hp, cura, hpMax) {
    return Math.min(hpMax, hp + cura);
}

module.exports = {
    calcularDano,
    calcularCura
};