const {verificaNome, bonusXP} = require("../src/nome_xp.js");

describe("Teste de validação de nome", () => {
    test("Deve enviar a mensagem correta dependendo se há números no nome do personagem", () => {
        expect(verificaNome("EoYuriSZ")).toMatch("EoYuriSZ");
    });
})

describe("Teste de validação de nome", () => {
    test("Deve enviar a mensagem correta dependendo se há números no nome do personagem", () => {
        expect(verificaNome("M4ri4")).not.toMatch("M4ri4");
    });
});

describe("Teste de cálculo de XP", () => {
    test("Deve calcular o XP total corretamente", () => {
        expect(bonusXP(1)).toBeCloseTo(1.2);
    });
});