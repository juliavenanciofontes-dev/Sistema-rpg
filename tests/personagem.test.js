const criarPersonagem = require('../src/personagem');

test('Deve criar personagem corretamente', ()  => {
    expect(criarPersonagem.criarPersonagem('Ralsei', 'Mago', 5, 100)).toEqual({
        nome: 'Ralsei',
        classe: 'Mago',
        nivel: 5,
        XP: 100
    });
});

test('Deve retornar o nome corretamente', ()  => {
    expect(criarPersonagem.criarPersonagem('Ralsei', 'Mago', 5, 100).nome).toBe('Ralsei');
});

test('Deve retornar a classe corretamente', ()  => {
    expect(criarPersonagem.criarPersonagem('Ralsei', 'Mago', 5, 100).classe).toBe('Mago');
});

test('Deve retornar o nível corretamente', ()  => {
    expect(criarPersonagem.criarPersonagem('Ralsei', 'Mago', 5, 100).nivel).toBe(5);
});

test('Deve retornar o XP corretamente', ()  => {
    expect(criarPersonagem.criarPersonagem('Ralsei', 'Mago', 5, 100).XP).toBe(100);
});
