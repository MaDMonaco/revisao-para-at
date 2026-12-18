# 🧮 Site de Revisão — Múltiplos, Intervalo e Divisores

Página web desenvolvida em **HTML, CSS e JavaScript** para revisão de conteúdo (AT): reúne três ferramentas de cálculo em uma única tela.

## ✨ Funcionalidades

### 1. Contagem de Múltiplos
Informe um número `M` e um valor máximo `N`. O site percorre de 1 até `N`, identifica os múltiplos de `M` e exibe:
- a quantidade de múltiplos encontrados;
- a lista dos múltiplos.

### 2. Intervalo com salto personalizado
Informe o **início** (`I`), o **fim** (`F`) e o **passo** (`P`). O site exibe a sequência numérica de `I` até `F` saltando de `P` em `P`.

### 3. Divisores de um número
Informe um número `D` e o site lista todos os seus divisores (de 1 até `D`).

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript (Vanilla JS) — funções `Multiplos()`, `Intervalo()` e `Divisores()` chamadas por `onclick`

## 📁 Estrutura

```text
index.html       # Seções de múltiplos, intervalo e divisores
CSS/
└── style.css    # Estilos das seções (cores distintas por bloco)
JS/
└── script.js    # Lógica das três ferramentas de cálculo
```

## ▶️ Como executar

Não há dependências nem build. Abra o arquivo `index.html` em qualquer navegador:

```text
Clique duas vezes em index.html
```

## 📝 Observações

- Projeto acadêmico de revisão, mantido como entregue originalmente.
- As funções utilizam variáveis globais implícitas e `innerHTML` para exibir os resultados.
