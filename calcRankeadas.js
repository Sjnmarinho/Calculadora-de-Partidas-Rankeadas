function calcularNivel(vitorias, derrotas) {
    // Calcula o saldo de vitórias
    let saldoVitorias = vitorias - derrotas;
    let nivel;

    // Determina o nível com base no número de vitórias
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    // Retorna o resultado
    return { saldoVitorias, nivel };
}

// Exemplo de uso da função
let resultado = calcularNivel(75, 25);
console.log(`O Herói tem de saldo de ${resultado.saldoVitorias} está no nível de ${resultado.nivel}`);

// Testando com diferentes valores
console.log("\n--- Testes com diferentes valores ---");

let testes = [
    { vitorias: 5, derrotas: 5 },
    { vitorias: 15, derrotas: 10 },
    { vitorias: 35, derrotas: 20 },
    { vitorias: 65, derrotas: 30 },
    { vitorias: 85, derrotas: 35 },
    { vitorias: 95, derrotas: 40 },
    { vitorias: 120, derrotas: 45 }
];

for (let i = 0; i < testes.length; i++) {
    let test = testes[i];
    let resultadoTeste = calcularNivel(test.vitorias, test.derrotas);
    console.log(`Vitórias: ${test.vitorias}, Derrotas: ${test.derrotas} -> O Herói tem saldo de ${resultadoTeste.saldoVitorias} e está no nível ${resultadoTeste.nivel}`);
}