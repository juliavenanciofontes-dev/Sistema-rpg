const {
  inventario,
  adicionarItem,
  removerItem,
  listarItens,
} = require("../src/inventario");
describe("Testes do Inventário", () => {
  beforeEach(() => {
    inventario.length = 0;
  });
  test("Deve adicionar um item ao inventário", () => {
    adicionarItem("Poção de Vida");

    expect(inventario).toContain("Poção de Vida");
  });
  test("Deve adicionar mais de um item", () => {
    adicionarItem("Poção de Vida");
    adicionarItem("Escudo");
    expect(inventario).toEqual(["Poção de Vida", "Escudo"]);
  });
  test("Deve remover um item do inventário", () => {
    adicionarItem("Poção de Vida");
    adicionarItem("Escudo");
    removerItem("Poção de Vida");
    expect(inventario).toEqual(["Escudo"]);
  });
  test("Não deve alterar o inventário ao remover item inexistente", () => {
    adicionarItem("Escudo");

    removerItem("Espada");

    expect(inventario).toEqual(["Escudo"]);
  });
  test("Deve retornar a lista de itens", () => {
    adicionarItem("Espada");

    expect(listarItens()).toEqual(["Espada"]);
  });
});