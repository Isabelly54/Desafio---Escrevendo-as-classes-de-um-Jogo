# ⚔️ Desafio DIO: Escrevendo as Classes de um Jogo

Projeto desenvolvido como solução para o desafio de lógica de programação e Programação Orientada a Objetos (POO) da [DIO (Digital Innovation One)](https://www.dio.me/).

## 📋 Sobre o Desafio

O objetivo é criar uma classe genérica que represente um herói de uma aventura, contendo as seguintes propriedades e comportamentos:

- **Propriedades:** `nome`, `idade` e `tipo` (`mago`, `guerreiro`, `monge` ou `ninja`).
- **Método `atacar()`:** exibe a mensagem `"O {tipo} atacou usando {ataque}"`, variando o ataque conforme o tipo do herói:

| Tipo | Ataque |
| :--- | :--- |
| Mago | magia |
| Guerreiro | espada |
| Monge | artes marciais |
| Ninja | shuriken |

## 🚀 Melhorias Implementadas

Além dos requisitos básicos do desafio, foram adicionadas:
- **Validação de tipos permitidos:** impede a criação de heróis com classes inválidas, lançando um erro descritivo.
- **Normalização de texto:** aceita entradas com letras maiúsculas ou minúsculas (ex.: `"Ninja"`, `"NINJA"`, `"ninja"`).
- **Implementação dupla:** soluções estruturadas tanto em **JavaScript** quanto em **Python**.

## 🛠️ Tecnologias Utilizadas

- **JavaScript (ES6+)** — Node.js
- **Python 3**

## ▶️ Como Executar

### JavaScript
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado e execute:

```bash
node DESAFIO JAVASCRIPT.js
```

### Python
Certifique-se de ter o [Python 3](https://www.python.org/) instalado e execute:

```bash
python DESAFIO PYTHON.py
```

## 💻 Exemplo de Saída

```text
O ninja atacou usando shuriken
O guerreiro atacou usando espada
```
