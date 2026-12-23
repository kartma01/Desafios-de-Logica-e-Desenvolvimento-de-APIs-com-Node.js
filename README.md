# Desafios de Lógica e Desenvolvimento de APIs com Node.js

Projeto desenvolvido para praticar lógica de programação e aprimorar conhecimentos em JavaScript, Node.js e Express por meio de desafios práticos e progressivos.

A aplicação reúne **50 desafios**, divididos em três níveis de dificuldade, com editor de código integrado, testes automatizados e acompanhamento de progresso.

## Funcionalidades

- 50 desafios de programação.
- Três níveis de dificuldade: fácil, médio e difícil.
- Exercícios de lógica e desenvolvimento de APIs.
- Exemplos de entrada para funções e rotas.
- Enunciados objetivos e dicas progressivas, sem entregar as soluções.
- Editor de código integrado com Monaco Editor.
- Verificação automática das soluções.
- Sorteio de desafios sem repetição na rodada.
- Salvamento do progresso no navegador.
- Filtros por categoria de desafio.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- Monaco Editor

## Como executar o projeto

O projeto é uma aplicação web estática. Não é necessário instalar Node.js ou Express para utilizar a plataforma.

1. Clone o repositório:

   ```bash
   git clone https://github.com/kartma01/Desafios-de-Logica-e-Desenvolvimento-de-APIs-com-Node.js.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd Desafios-de-Logica-e-Desenvolvimento-de-APIs-com-Node.js
   ```

3. Abra o arquivo `index.html` no navegador ou utilize a extensão Live Server no VS Code.

**Observação:** o Monaco Editor depende de recursos carregados pela internet.

## Sobre os desafios de API

Os exercícios de API utilizam um ambiente simulado no navegador, com Web Worker, para reproduzir conceitos de requisições HTTP e rotas do Express.

Isso permite praticar métodos, parâmetros, requisições, respostas e operações sem precisar iniciar um servidor Node.js real.

O objetivo é oferecer um ambiente de aprendizagem para exercitar a lógica por trás do desenvolvimento de APIs.

## Estrutura do projeto

```text
desafios-logica-node/
├── index.html
├── src/
│   ├── app.js
│   ├── data/
│   │   ├── challenges.js
│   │   └── verification.js
│   └── services/
│       ├── monaco-editor.js
│       └── verification.js
├── styles/
│   └── styles.css
└── README.md
```

### Responsabilidade dos arquivos

- `index.html`: monta a página e carrega os scripts e estilos.
- `src/app.js`: controla a interface, a rodada, o progresso e os eventos.
- `src/data/challenges.js`: contém os desafios e suas informações.
- `src/data/verification.js`: contém os verificadores automáticos.
- `src/services/monaco-editor.js`: integra o Monaco Editor.
- `src/services/verification.js`: executa as verificações em Web Worker.
- `styles/styles.css`: contém os estilos visuais da aplicação.

## Desenvolvimento com apoio de IA

O projeto foi desenvolvido com o auxílio de ferramentas de Inteligência Artificial, utilizadas como apoio na organização do código, revisão, identificação de melhorias e implementação de funcionalidades.

O desenvolvimento também envolveu análise, testes, ajustes e validações.

## Objetivo

Desenvolver o raciocínio lógico, consolidar conhecimentos em programação e ganhar autonomia na criação e no desenvolvimento de APIs com Node.js e Express.

## Progresso

Este é um projeto em evolução. Novos desafios, melhorias e funcionalidades poderão ser adicionados conforme o aprendizado e o desenvolvimento da aplicação.