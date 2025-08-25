# Estacionamento - Projeto de Aprendizado TypeScript

Este projeto foi desenvolvido durante a formação **TypeScript Fullstack Developer** na DIO, com o objetivo de praticar os fundamentos de TypeScript, Clean Code e manipulação de DOM.

## Funcionalidades

- Cadastro de veículos (nome e placa)
- Listagem dos veículos estacionados
- Remoção de veículos com cálculo do tempo de permanência
- Persistência dos dados no `localStorage`
- Código organizado em módulos seguindo princípios de Clean Code

## Estrutura de Pastas

```
src/
  ├── app.ts
  ├── dom/
  │     └── patioDom.ts
  ├── models/
  │     └── Veiculo.ts
  ├── services/
  │     └── patioService.ts
  └── utils/
        └── calcTempo.ts
```

## Como executar

1. Instale as dependências:
   ```
   npm install
   ```
2. Execute o projeto:
   ```
   npm start
   ```
3. Abra o navegador e acesse o arquivo `index.html` para utilizar o sistema de estacionamento.

## Aprendizados

- Utilização de **TypeScript** para tipagem estática e segurança
- Separação de responsabilidades e modularização do código
- Manipulação do DOM com JavaScript/TypeScript
- Persistência de dados no navegador usando `localStorage`
- Aplicação dos princípios de **Clean Code**

---

Projeto para