const { calcularDano, calcularCura } = require('../src/combate');

test('Deve calcular o dano corretamente', () => {
    expect(calcularDano(100, 30)).toBe(70);
});


test('Deve calcular a cura corretamente', () => {
    expect(calcularCura(60, 20, 100)).toBe(80);
});

test('A vida não pode ficar abaixo de zero', () => {
    expect(calcularDano(20, 50)).toBeGreaterThanOrEqual(0);
});

test('A vida não pode ultrapassar o HP máximo', () => {
    expect(calcularCura(90, 30, 100)).toBeLessThan(101);
});