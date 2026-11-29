// Desenvolvido por: Francisco Abreu de Oliveira
const inventario = [];
function adicionarItem(item) {
    inventario.push(item);
}
function removerItem(item) {
    const indice = inventario.indexOf(item);

    if (indice !== -1) {
        inventario.splice(indice, 1);
    }
}
function listarItens() {
    return inventario;
}
module.exports = {
    inventario,
    adicionarItem,
    removerItem,
    listarItens
};
