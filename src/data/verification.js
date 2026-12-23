const defaultTaskData = {
  tarefas: [
    { id: 1, titulo: "Estudar Node.js", concluida: false },
    { id: 2, titulo: "Revisar JavaScript", concluida: true },
  ],
};

const verificationSuites = {
  validacao: {
    kind: "functions",
    functions: ["validarNome", "validarIdade"],
    cases: [
      { name: "aceita um nome válido", functionName: "validarNome", args: ["Ana"], expected: true },
      { name: "rejeita nome em branco", functionName: "validarNome", args: ["   "], expected: false },
      { name: "rejeita nome que não é texto", functionName: "validarNome", args: [10], expected: false },
      { name: "aceita idade válida", functionName: "validarIdade", args: [20], expected: true },
      { name: "rejeita idade negativa", functionName: "validarIdade", args: [-3], expected: false },
      { name: "rejeita idade decimal", functionName: "validarIdade", args: [20.5], expected: false },
    ],
  },
  produtos: {
    kind: "functions",
    functions: ["listarDisponiveis"],
    cases: [
      {
        name: "retorna apenas produtos com estoque",
        functionName: "listarDisponiveis",
        args: [[
          { nome: "Teclado", preco: 120, estoque: 4 },
          { nome: "Mouse", preco: 80, estoque: 0 },
          { nome: "Monitor", preco: 900, estoque: 2 },
        ]],
        expected: [
          { nome: "Teclado", preco: 120, estoque: 4 },
          { nome: "Monitor", preco: 900, estoque: 2 },
        ],
        expectedArgs: [[
          { nome: "Teclado", preco: 120, estoque: 4 },
          { nome: "Mouse", preco: 80, estoque: 0 },
          { nome: "Monitor", preco: 900, estoque: 2 },
        ]],
      },
      {
        name: "devolve lista vazia sem produtos disponíveis",
        functionName: "listarDisponiveis",
        args: [[{ nome: "Mouse", preco: 80, estoque: 0 }]],
        expected: [],
        expectedArgs: [[{ nome: "Mouse", preco: 80, estoque: 0 }]],
      },
    ],
  },
  "criar-tarefa": {
    kind: "api",
    initialData: defaultTaskData,
    cases: [
      {
        name: "rejeita título ausente",
        method: "POST",
        path: "/tarefas",
        body: {},
        expectedStatus: 400,
        expectedBody: { erro: "O título é obrigatório" },
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
      {
        name: "cria uma tarefa válida",
        method: "POST",
        path: "/tarefas",
        body: { titulo: "Estudar Node.js" },
        expectedStatus: 201,
        expectedBody: {
          id: { __expectType: "finite-number" },
          titulo: "Estudar Node.js",
          concluida: false,
        },
        expectedState: {
          tarefas: [
            ...defaultTaskData.tarefas,
            {
              id: { __expectType: "finite-number" },
              titulo: "Estudar Node.js",
              concluida: false,
            },
          ],
        },
      },
    ],
  },
  "buscar-tarefa": {
    kind: "api",
    initialData: defaultTaskData,
    cases: [
      {
        name: "retorna tarefa encontrada",
        method: "GET",
        path: "/tarefas/1",
        expectedStatus: 200,
        expectedBody: { id: 1, titulo: "Estudar Node.js", concluida: false },
      },
      {
        name: "retorna 404 para ID inexistente",
        method: "GET",
        path: "/tarefas/999",
        expectedStatus: 404,
        expectedBody: { erro: "Tarefa não encontrada" },
      },
    ],
  },
  "concluir-tarefa": {
    kind: "api",
    initialData: defaultTaskData,
    cases: [
      {
        name: "marca tarefa existente como concluída",
        method: "PATCH",
        path: "/tarefas/1/concluir",
        expectedStatus: 200,
        expectedBody: { id: 1, titulo: "Estudar Node.js", concluida: true },
        expectedState: {
          tarefas: [
            { id: 1, titulo: "Estudar Node.js", concluida: true },
            { id: 2, titulo: "Revisar JavaScript", concluida: true },
          ],
        },
      },
      {
        name: "retorna 404 para tarefa inexistente",
        method: "PATCH",
        path: "/tarefas/999/concluir",
        expectedStatus: 404,
        expectedBody: { erro: "Tarefa não encontrada" },
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
    ],
  },
  "filtrar-tarefas": {
    kind: "api",
    initialData: defaultTaskData,
    cases: [
      {
        name: "sem filtro retorna todas as tarefas",
        method: "GET",
        path: "/tarefas",
        expectedStatus: 200,
        expectedBody: [
          { id: 1, titulo: "Estudar Node.js", concluida: false },
          { id: 2, titulo: "Revisar JavaScript", concluida: true },
        ],
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
      {
        name: "filtra tarefas concluídas",
        method: "GET",
        path: "/tarefas",
        query: { concluida: "true" },
        expectedStatus: 200,
        expectedBody: [{ id: 2, titulo: "Revisar JavaScript", concluida: true }],
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
      {
        name: "filtra tarefas pendentes",
        method: "GET",
        path: "/tarefas",
        query: { concluida: "false" },
        expectedStatus: 200,
        expectedBody: [{ id: 1, titulo: "Estudar Node.js", concluida: false }],
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
    ],
  },
  "validar-titulo": {
    kind: "api",
    initialData: defaultTaskData,
    cases: [
      {
        name: "rejeita título ausente",
        method: "POST",
        path: "/tarefas",
        body: {},
        expectedStatus: 400,
        expectedBody: { erro: "O título precisa ser um texto não vazio" },
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
      {
        name: "rejeita título numérico",
        method: "POST",
        path: "/tarefas",
        body: { titulo: 123 },
        expectedStatus: 400,
        expectedBody: { erro: "O título precisa ser um texto não vazio" },
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
      {
        name: "rejeita texto vazio",
        method: "POST",
        path: "/tarefas",
        body: { titulo: "" },
        expectedStatus: 400,
        expectedBody: { erro: "O título precisa ser um texto não vazio" },
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
      {
        name: "rejeita texto com apenas espaços",
        method: "POST",
        path: "/tarefas",
        body: { titulo: "   " },
        expectedStatus: 400,
        expectedBody: { erro: "O título precisa ser um texto não vazio" },
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
      {
        name: "aceita título válido e remove espaços das pontas",
        method: "POST",
        path: "/tarefas",
        body: { titulo: "  Estudar Node.js  " },
        expectedStatus: 201,
        expectedBody: {
          id: { __expectType: "finite-number" },
          titulo: "Estudar Node.js",
          concluida: false,
        },
        expectedState: {
          tarefas: [
            ...defaultTaskData.tarefas,
            {
              id: { __expectType: "finite-number" },
              titulo: "Estudar Node.js",
              concluida: false,
            },
          ],
        },
      },
    ],
  },
  "editar-titulo": {
    kind: "api",
    initialData: defaultTaskData,
    cases: [
      {
        name: "atualiza e normaliza título",
        method: "PATCH",
        path: "/tarefas/1",
        body: { titulo: "  Estudar Express  " },
        expectedStatus: 200,
        expectedBody: {
          id: 1,
          titulo: "Estudar Express",
          concluida: false,
        },
        expectedState: {
          tarefas: [
            { id: 1, titulo: "Estudar Express", concluida: false },
            { id: 2, titulo: "Revisar JavaScript", concluida: true },
          ],
        },
      },
      {
        name: "rejeita título inválido",
        method: "PATCH",
        path: "/tarefas/1",
        body: { titulo: "   " },
        expectedStatus: 400,
        expectedBody: { erro: "Título inválido" },
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
      {
        name: "retorna 404 para ID inexistente",
        method: "PATCH",
        path: "/tarefas/999",
        body: { titulo: "Estudar Express" },
        expectedStatus: 404,
        expectedBody: { erro: "Tarefa não encontrada" },
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
    ],
  },
  "remover-tarefa": {
    kind: "api",
    initialData: defaultTaskData,
    cases: [
      {
        name: "remove tarefa existente sem corpo de resposta",
        method: "DELETE",
        path: "/tarefas/1",
        expectedStatus: 204,
        expectedEmptyBody: true,
        expectedState: {
          tarefas: [{ id: 2, titulo: "Revisar JavaScript", concluida: true }],
        },
      },
      {
        name: "retorna 404 para ID inexistente",
        method: "DELETE",
        path: "/tarefas/999",
        expectedStatus: 404,
        expectedBody: { erro: "Tarefa não encontrada" },
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
    ],
  },
  "resumo-tarefas": {
    kind: "api",
    initialData: defaultTaskData,
    cases: [
      {
        name: "conta tarefas concluídas e pendentes",
        method: "GET",
        path: "/tarefas/resumo",
        expectedStatus: 200,
        expectedBody: { quantidade: 2, concluidas: 1, pendentes: 1 },
      },
    ],
  },
  "validar-filtro": {
    kind: "api",
    initialData: defaultTaskData,
    cases: [
      {
        name: "rejeita valor de filtro inválido",
        method: "GET",
        path: "/tarefas",
        query: { concluida: "talvez" },
        expectedStatus: 400,
        expectedBody: { erro: "Use concluida=true ou concluida=false" },
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
      {
        name: "aceita filtro true",
        method: "GET",
        path: "/tarefas",
        query: { concluida: "true" },
        expectedStatus: 200,
        expectedBody: [{ id: 2, titulo: "Revisar JavaScript", concluida: true }],
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
      {
        name: "aceita filtro false",
        method: "GET",
        path: "/tarefas",
        query: { concluida: "false" },
        expectedStatus: 200,
        expectedBody: [{ id: 1, titulo: "Estudar Node.js", concluida: false }],
        expectedState: { tarefas: defaultTaskData.tarefas },
      },
    ],
  },
  "middleware-logger": {
    kind: "api",
    cases: [
      {
        name: "registra método e caminho e chama next()",
        method: "GET",
        path: "/tarefas",
        expectedStatus: 200,
        expectedNext: true,
        expectedLogs: ["GET", "/tarefas"],
      },
    ],
  },
};

for (const spec of addedChallengeSpecs) {
  verificationSuites[spec.id] =
    spec.category === "api"
      ? { kind: "api", cases: spec.cases }
      : {
          kind: "functions",
          functions: spec.functions,
          cases: spec.cases.map((testCase) => ({
            ...testCase,
            functionName: spec.functions[0],
          })),
        };
}

const verificationHelp = {
  validacao:
    "Confira os tipos recebidos, os casos em branco e o valor retornado. Recursos úteis: typeof, trim(), Number.isInteger().",
  produtos:
    "Confira a condição usada para decidir se o produto deve permanecer no resultado. Recurso útil: filter().",
  "criar-tarefa":
    "Confira como o título é lido de req.body, validado e usado para escolher o status HTTP. Recursos úteis: typeof, trim().",
  "buscar-tarefa":
    "Confira o tipo de req.params.id, a busca e o caso em que nada é encontrado. Recursos úteis: Number(), find().",
  "concluir-tarefa":
    "Confira o objeto encontrado, a mudança de estado e o caminho de tarefa inexistente. Recursos úteis: find(), if.",
  "filtrar-tarefas":
    "Valores de req.query chegam como texto. Confira a conversão/comparação e quais itens filter() mantém. Recursos úteis: req.query, filter().",
  "validar-titulo":
    "Os casos inválidos passaram. No caso válido, confira se o título enviado na resposta está normalizado antes de salvar. Recurso útil: trim() de String.",
  "editar-titulo":
    "Confira a busca pelo ID, a validação do novo texto e o valor atualizado. Recursos úteis: find(), typeof, trim().",
  "remover-tarefa":
    "Confira o índice encontrado, a remoção e as respostas para IDs existentes e inexistentes. Recursos úteis: findIndex(), splice().",
  "resumo-tarefas":
    "Confira como o acumulador muda para cada tarefa e como ele é retornado no JSON. Recurso útil: reduce().",
  "validar-filtro":
    "Confira os valores aceitos em req.query e o caminho de erro para qualquer outro texto. Recursos úteis: req.query, comparação estrita.",
  "middleware-logger":
    "Confira os dados da requisição registrados e se o fluxo continua para a rota. Recursos úteis: req.method, req.path, next().",
};

for (const spec of addedChallengeSpecs) {
  verificationHelp[spec.id] =
    "Revise as validações, os limites e a forma como cada caso comum ou inválido é tratado. Consulte os conceitos deste desafio sem pular a etapa de raciocínio.";
}
