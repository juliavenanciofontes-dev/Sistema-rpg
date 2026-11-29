//Henrique da Silva Nascimento
const {
    conjurarMagia,
    dividirDano
} = require("../src/magia");

describe("Módulo de Magia", () => {

    test("deve consumir Mana ao conjurar magia", () => {
        expect(conjurarMagia(50, 20)).toBe(30);
    });

    test("deve lançar erro com Mana insuficiente", () => {
        expect(() => {
            conjurarMagia(10, 20);
        }).toThrow("Mana insuficiente");
    });

    test("deve lançar erro ao dividir dano por zero alvos", () => {
        expect(() => {
            dividirDano(100, 0);
        }).toThrow("Não é possível dividir por zero alvos");
    });

});
