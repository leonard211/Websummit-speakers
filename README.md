# Web Summit - Oradores

Listagem de oradores gerada a partir de dados JavaScript, com pesquisa e filtros em tempo real. Projeto da disciplina de Redes - M5 (Desenvolvimento de Páginas Web Dinâmicas).

## Funcionalidades

- Cartões dinâmicos com nome, área temática e empresa
- Pesquisa por nome ou empresa, sem distinguir maiúsculas de minúsculas
- Filtro por área temática, com opções geradas a partir dos dados
- Combinação da pesquisa com o filtro
- Contador de resultados e mensagem quando não há correspondências
- Botão para limpar os filtros

## Tecnologias

HTML, CSS e JavaScript (sem bibliotecas externas).

## Estrutura

```
websummit-speakers/
├── oradores.html
├── css/
│   └── style.css
├── js/
│   └── oradores.js
└── README.md
```

## Como executar

1. Descarregar ou clonar o repositório.
2. Abrir o ficheiro `oradores.html` no navegador.
3. Abrir a consola (F12) para ver os resultados dos métodos `forEach()`, `map()` e `filter()`.

## Testes: resultados esperados

| Pesquisa | Área | Resultados |
|---|---|---|
| (vazia) | Todas as áreas | 6 |
| ANA | Todas as áreas | 1 |
| (vazia) | IA | 2 |
| lab | Todas as áreas | 3 |
| ana | Web | 0 |
| xyz | Todas as áreas | 0 |

Depois de carregar em **Limpar filtros**, voltam a aparecer os 6 oradores.

## Nota

Todos os dados são fictícios.
