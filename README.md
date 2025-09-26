# 🎯 Jogo de Adivinhação de Números

Um jogo simples e interativo de adivinhação de números desenvolvido em JavaScript que roda no terminal.

## 📋 Descrição

Este é um jogo onde o computador gera um número aleatório entre 1 e 100, e o jogador deve tentar adivinhar qual é esse número. O jogo fornece dicas para ajudar o jogador a chegar à resposta correta, indicando se o número tentado é maior ou menor que o número secreto.

## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado no seu sistema

### Executando o jogo
```bash
node guessnumber.js
```

## 🎮 Como Jogar

1. Execute o arquivo `guessnumber.js` no terminal
2. Digite um número entre 1 e 100 quando solicitado
3. O jogo irá te dar dicas:
   - Se o número for menor que o secreto: "O numero tentado é menor do que o numero secreto! Tente um maior!"
   - Se o número for maior que o secreto: "O numero tentado é maior do que o numero secreto! Tente um menor!"
4. Continue tentando até acertar o número secreto
5. Quando acertar, o jogo mostrará quantas tentativas você precisou

## 🔧 Funcionalidades

- ✅ Geração de número aleatório entre 1 e 100
- ✅ Interface interativa no terminal usando readline
- ✅ Contador de tentativas
- ✅ Sistema de dicas (maior/menor)
- ✅ Mensagem de parabéns ao acertar
- ✅ Validação de entrada (conversão para inteiro)

## 📁 Estrutura do Projeto

```
guess-number/
├── guessnumber.js    # Arquivo principal do jogo
└── README.md         # Este arquivo de documentação
```

## 💻 Código

### Principais Componentes

- **Geração do número secreto**: `Math.floor(Math.random() * 100) + 1`
- **Interface readline**: Para interação com o usuário no terminal
- **Função recursiva `quests()`**: Gerencia o loop principal do jogo
- **Contador de tentativas**: Variável `trys` que incrementa a cada tentativa

### Funcionalidades Comentadas

O código contém uma função comentada `playagain()` que parece ser um esboço para uma funcionalidade de reiniciar o jogo, mas não está implementada.

## 🎯 Exemplo de Execução

```
Adivinhe o numero entre 1 a 100: 50
O numero tentado é maior do que o numero secreto! Tente um menor!
Adivinhe o numero entre 1 a 100: 25
O numero tentado é menor do que o numero secreto! Tente um maior!
Adivinhe o numero entre 1 a 100: 37
Meus parabéns, você acertou o numero secreto 37 em 3 tentativas!
```

## 🔮 Possíveis Melhorias

- Implementar a funcionalidade de jogar novamente
- Adicionar validação para entradas inválidas (não numéricas)

## 📝 Notas Técnicas

- Utiliza o módulo `readline` nativo do Node.js
- O jogo roda de forma síncrona com recursão
- Não há tratamento de erros para entradas inválidas
- O jogo termina automaticamente após acertar o número

## 👨‍💻 Desenvolvido por

Projeto de estudo em JavaScript para prática de programação interativa no terminal.
