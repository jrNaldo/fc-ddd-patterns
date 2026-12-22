# DDD: Implementação de Repository e Testes

Implementação do desafio **DDD: Implementação de Repository e Testes**, proposto pela Full Cycle.

O objetivo é aplicar conceitos de **Domain Driven Design (DDD)** e **Test Driven Development (TDD)**, completando a camada de infraestrutura responsável pela persistência dos pedidos de uma aplicação de vendas.

## Objetivo

Implementar o `OrderRepository`, respeitando integralmente o contrato definido pela interface `OrderRepositoryInterface`.

A implementação deve garantir que as operações de persistência e recuperação de pedidos funcionem corretamente, incluindo o gerenciamento dos itens associados a cada pedido.

## Tecnologias utilizadas

- **TypeScript** — linguagem de programação.
- **Node.js** — ambiente de execução.
- **Sequelize** — ORM para comunicação com o banco de dados.
- **SQLite** — banco de dados utilizado nos testes.
- **Jest** — framework de testes automatizados.
- **DDD (Domain Driven Design)** — organização e modelagem do domínio.

## Funcionalidades implementadas

O repositório de pedidos contempla as seguintes operações:

- **Create:** criação e persistência de pedidos e seus respectivos itens.
- **Update:** atualização dos dados do pedido e sincronização dos itens associados, incluindo criação, alteração e remoção.
- **Find:** recuperação de um pedido específico.
- **FindAll:** recuperação dos pedidos cadastrados.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/jrNaldo/fc-ddd-patterns.git
```

Entre na pasta do projeto:

```bash
cd fc-ddd-patterns
```

Instale as dependências:

```bash
npm install
```

## Executando os testes

Para executar todos os testes:

```bash
npm test
```

Para executar os testes do repositório de pedidos:

```bash
npx jest order.repository.spec.ts
```

Os testes utilizam SQLite em memória, permitindo validar as operações de persistência sem a necessidade de configurar um banco de dados externo.

## Estrutura do projeto

O projeto segue a organização proposta pelo template da Full Cycle, separando as responsabilidades em camadas:

- **Domain:** entidades, interfaces de repositórios e regras de negócio.
- **Infrastructure:** implementação dos repositórios e modelos de persistência.
- **Tests:** testes automatizados para validar o comportamento da aplicação.

## Repositório base

Este desafio utiliza obrigatoriamente o projeto template disponibilizado pela Full Cycle:

[devfullcycle/fc-ddd-patterns](https://github.com/devfullcycle/fc-ddd-patterns)

---

Desafio desenvolvido como parte dos estudos de **Domain Driven Design, TypeScript e testes automatizados**.