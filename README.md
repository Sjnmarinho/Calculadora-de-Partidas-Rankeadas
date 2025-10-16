\# 🎮 Calculadora de Partidas Rankeadas



!\[JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)

!\[GitHub](https://img.shields.io/badge/License-MIT-blue.svg)

!\[Status](https://img.shields.io/badge/Status-Concluído-green.svg)



Uma aplicação simples em JavaScript para calcular o nível de jogadores baseado em suas vitórias e derrotas em partidas rankeadas.



\## 📋 Sobre o Projeto



Este projeto foi desenvolvido como parte do desafio da DIO (Digital Innovation One) para praticar conceitos fundamentais de JavaScript:



\- ✅ Variáveis

\- ✅ Operadores

\- ✅ Estruturas de decisão

\- ✅ Funções

\- ✅ Manipulação do DOM (versão web)



\## 🚀 Funcionalidades



\- Calcula o saldo de rankeadas (vitórias - derrotas)

\- Determina o nível do jogador baseado no número de vitórias

\- Interface web interativa

\- Código limpo e bem documentado



\## 🎯 Níveis do Ranking



| Vitórias | Nível    |

|----------|----------|

| < 10     | Ferro    |

| 11-20    | Bronze   |

| 21-50    | Prata    |

| 51-80    | Ouro     |

| 81-90    | Diamante |

| 91-100   | Lendário |

| ≥ 101    | Imortal  |



\## 💻 Como Usar



\### Versão Web

1\. Abra o arquivo `index.html` em seu navegador

2\. Insira o número de vitórias e derrotas

3\. Clique em "Calcular Nível"

4\. Veja o resultado instantaneamente



\### Versão JavaScript

```javascript

// Importe a função

const resultado = calcularNivel(75, 25);



// Exiba o resultado

console.log(`O Herói tem saldo de ${resultado.saldoVitorias} e está no nível ${resultado.nivel}`);

