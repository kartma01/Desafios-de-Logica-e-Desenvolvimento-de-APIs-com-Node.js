const challenges = [
  {
    id: "validacao",
    category: "logica",
    level: "Começando",
    difficulty: "facil",
    title: "Validar dados de um usuário",
    subtitle: "Tipos, condições e validação",
    description:
      "Um formulário de cadastro precisa impedir que dados incompletos ou fora do formato esperado avancem para as próximas etapas. Neste exercício, você vai montar duas validações independentes: uma para o nome e outra para a idade.\n\nA função validarNome deve aceitar somente um texto com conteúdo, mesmo quando o valor recebido tem espaços nas pontas. A função validarIdade deve aceitar somente um número inteiro positivo. Os exemplos do editor mostram entradas válidas e inválidas para você conferir o comportamento.",
    statement: "Um formulário precisa validar o nome e a idade antes de salvar os dados de uma pessoa.",
    requirements: "Complete as funções validarNome(nome) e validarIdade(idade).",
    rules: [
      "O nome deve ser um texto com conteúdo depois de remover os espaços das pontas.",
      "A idade deve ser um número inteiro positivo.",
      "Os casos inválidos devem retornar false.",
    ],
    goals: ["typeof", "trim()", "Number.isInteger()", "&&"],
    concepts: [
      {
        name: "typeof",
        explanation: "Com typeof, você descobre o tipo de um valor. Confira se nome é um texto antes de usar métodos de string.",
        example: 'typeof nome === "string"',
      },
      {
        name: "trim()",
        explanation: "trim() tira os espaços das pontas do texto e devolve outra string. Assim, você consegue perceber quando o nome tem só espaços.",
        example: "nome.trim()",
      },
      {
        name: "Number.isInteger()",
        explanation: "Use para conferir se o valor é um número inteiro. Por exemplo, 20 passa, mas 20.5 e o texto \"20\" não.",
        example: "Number.isInteger(idade)",
      },
      {
        name: "&&",
        explanation: "Leia como “e”: o resultado só é true quando as duas condições são verdadeiras.",
        example: "condicaoA && condicaoB",
      },
    ],
    starter: `function validarNome(nome) {
  return typeof nome === ??? && nome.trim().length > ???;
}

function validarIdade(idade) {
  return Number.isInteger(idade) && idade >= ???;
}

console.log(validarNome("Ana")); // true
console.log(validarNome("  "));  // false
console.log(validarIdade(20));   // true
console.log(validarIdade(-3));   // false`,
    extra: "Faça validarNome também rejeitar valores que não sejam strings.",
  },
  {
    id: "produtos",
    category: "logica",
    level: "Começando",
    difficulty: "facil",
    title: "Encontrar produtos disponíveis",
    subtitle: "Arrays e filtros",
    description:
      "Uma loja precisa mostrar aos clientes apenas os produtos que podem ser comprados agora. A lista recebida contém produtos com quantidades de estoque diferentes, inclusive itens sem nenhuma unidade disponível.\n\nComplete listarDisponiveis para devolver uma nova lista contendo somente os produtos com estoque maior que zero. Mantenha os objetos e a ordem original; a lista recebida não deve ser alterada.",
    statement: "Uma loja precisa exibir somente os produtos que têm unidades disponíveis.",
    requirements: "Complete a função listarDisponiveis(lista).",
    rules: [
      "Cada produto com estoque maior que zero deve aparecer no resultado.",
      "Produtos sem estoque devem ficar fora da lista.",
      "A lista original não pode ser modificada.",
    ],
    goals: ["Arrays", "filter()", "Operadores de comparação"],
    concepts: [
      {
        name: "Array de objetos",
        explanation: "Um array guarda vários itens em ordem. Neste exercício, cada item é um objeto com informações como nome, preço e estoque.",
        example: "produtos[0].estoque",
      },
      {
        name: "filter()",
        explanation: "filter() passa por cada item e monta outro array só com os que atendem à condição que você escolheu.",
        example: "lista.filter((produto) => condicao)",
      },
      {
        name: "Função de teste",
        explanation: "A função dentro de filter() recebe um produto por vez. Retorne true para mantê-lo no resultado ou false para deixá-lo de fora.",
        example: "(produto) => produto.estoque > 0",
      },
    ],
    starter: `const produtos = [
  { nome: "Teclado", preco: 120, estoque: 4 },
  { nome: "Mouse", preco: 80, estoque: 0 },
  { nome: "Monitor", preco: 900, estoque: 2 },
];

function listarDisponiveis(lista) {
  return lista.filter((produto) => {
    return produto.estoque ??? 0;
  });
}

console.log(listarDisponiveis(produtos));`,
    extra: "Crie outra função que retorne só os produtos com preço menor que R$ 200.",
  },
  {
    id: "criar-tarefa",
    category: "api",
    level: "API básica",
    difficulty: "medio",
    title: "Criar uma rota para cadastrar tarefas",
    subtitle: "POST, req.body e status HTTP",
    description:
      "Você está implementando o cadastro de tarefas de uma API. O cliente envia um título no corpo de uma requisição POST para /tarefas, e a rota precisa decidir se esse dado pode ser aceito antes de modificar a lista.\n\nComplete a rota para rejeitar um título ausente com status 400. Quando o pedido for válido, crie uma tarefa com identificador, título e estado inicial pendente, guarde-a em tarefas e devolva a tarefa criada com status 201.",
    statement: "A API precisa cadastrar uma nova tarefa a partir dos dados enviados pelo cliente.",
    requirements: "Complete a rota POST /tarefas.",
    rules: [
      "O título recebido deve ter conteúdo.",
      "Título ausente ou inválido deve gerar status 400.",
      "Uma tarefa válida deve ser adicionada à lista e devolvida com status 201.",
      "A nova tarefa deve começar com concluida igual a false.",
    ],
    goals: ["POST /tarefas", "Validação", "res.status().json()"],
    concepts: [
      {
        name: "POST",
        explanation: "POST é usado quando o cliente quer criar algo. No Express, app.post() liga o endereço /tarefas à função que vai cuidar do pedido.",
        example: 'app.post("/tarefas", (req, res) => { /* rota */ })',
      },
      {
        name: "req.body",
        explanation: "Aqui ficam os dados enviados no corpo do pedido, geralmente em JSON. O express.json() permite que o Express leia esse conteúdo.",
        example: "const { titulo } = req.body",
      },
      {
        name: "res.status().json()",
        explanation: "Com essa combinação, você escolhe o status da resposta e envia os dados em JSON. 400 indica entrada inválida; 201 confirma a criação.",
        example: "res.status(201).json(novaTarefa)",
      },
      {
        name: "tarefas.push()",
        explanation: "push() coloca um item no fim do array. Use para acrescentar a nova tarefa à lista antes de responder.",
        example: "tarefas.push(novaTarefa)",
      },
    ],
    starter: `const express = require("express");
const app = express();

app.use(express.json());

const tarefas = [];

app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;

  if (???) {
    return res.status(???).json({
      erro: "O título é obrigatório",
    });
  }

  const novaTarefa = {
    id: Date.now(),
    titulo: ???,
    concluida: ???,
  };

  tarefas.push(novaTarefa);

  return res.status(???).json(novaTarefa);
});`,
    extra: "Rejeite títulos que contenham apenas espaços. Teste enviando um JSON válido e um inválido.",
  },
  {
    id: "buscar-tarefa",
    category: "api",
    level: "API básica",
    difficulty: "medio",
    title: "Buscar uma tarefa pelo ID",
    subtitle: "Parâmetros de rota e busca",
    description:
      "Uma tela de detalhes precisa buscar uma tarefa específica sem baixar a lista inteira. O cliente envia o identificador no caminho, por exemplo /tarefas/1, e a API deve localizar o registro correspondente.\n\nImplemente a rota GET /tarefas/:id. Quando encontrar a tarefa, devolva-a com status 200; quando o ID não corresponder a nenhum item, responda com status 404 e uma mensagem de erro. Lembre-se de que o parâmetro da URL chega como texto.",
    statement: "Uma tela precisa mostrar os dados de uma tarefa escolhida pelo seu ID.",
    requirements: "Complete a rota GET /tarefas/:id.",
    rules: [
      "O ID recebido pela URL deve ser convertido para número.",
      "Uma tarefa encontrada deve ser devolvida com status 200.",
      "Um ID inexistente deve responder com status 404.",
    ],
    goals: ["GET /tarefas/:id", "req.params", "find()"],
    concepts: [
      {
        name: "GET",
        explanation: "GET serve para pedir informações à API, sem criar nem alterar a tarefa.",
        example: 'app.get("/tarefas/:id", (req, res) => { /* rota */ })',
      },
      {
        name: "req.params",
        explanation: "Quando a rota tem :id, o valor que veio naquele trecho da URL fica em req.params.id. Ele chega como texto.",
        example: "req.params.id",
      },
      {
        name: "Number()",
        explanation: "Use Number() para transformar o ID recebido como texto em número e compará-lo com os IDs da lista.",
        example: "Number(req.params.id)",
      },
      {
        name: "find() e 404",
        explanation: "find() procura o primeiro item que atende à condição; se não achar, devolve undefined. O status 404 avisa que a tarefa não foi encontrada.",
        example: "tarefas.find((item) => item.id === id)",
      },
    ],
    starter: `app.get("/tarefas/:id", (req, res) => {
  const id = Number(req.params.id);

  const tarefa = tarefas.find((item) => {
    return item.id === ???;
  });

  if (???) {
    return res.status(???).json({
      erro: "Tarefa não encontrada",
    });
  }

  return res.status(???).json(tarefa);
});`,
    extra: "Explique por que req.params.id precisa ser convertido com Number() neste exemplo.",
  },
  {
    id: "concluir-tarefa",
    category: "api",
    level: "API básica",
    difficulty: "medio",
    title: "Concluir uma tarefa",
    subtitle: "Atualização com PATCH",
    description:
      "Na lista de tarefas, a pessoa pode concluir uma atividade sem substituir os demais dados dela. O pedido PATCH identifica a tarefa pelo ID e solicita a mudança do campo concluida.\n\nImplemente a rota para localizar o item, marcar seu estado como concluído e devolver a tarefa atualizada com status 200. Se o ID não existir, a lista deve permanecer como está e a API deve responder 404.",
    statement: "A API deve marcar uma tarefa existente como concluída.",
    requirements: "Complete a rota PATCH /tarefas/:id/concluir.",
    rules: [
      "A tarefa deve ser localizada pelo ID.",
      "O campo concluida deve receber true.",
      "Uma tarefa encontrada deve ser devolvida com status 200.",
      "Um ID inexistente deve responder com status 404.",
    ],
    goals: ["PATCH", "Atualização de objeto", "Tratamento de erro"],
    concepts: [
      {
        name: "PATCH",
        explanation: "PATCH é usado para mudar parte de algo que já existe. Aqui, você altera somente o estado de conclusão da tarefa.",
        example: 'app.patch("/tarefas/:id/concluir", handler)',
      },
      {
        name: "find()",
        explanation: "find() procura na lista e devolve o próprio objeto que combina com a condição. Se não encontrar, devolve undefined.",
        example: "tarefas.find((item) => item.id === id)",
      },
      {
        name: "Alterar uma propriedade",
        explanation: "Depois de encontrar a tarefa, você pode mudar uma propriedade do objeto atribuindo a ela um novo valor.",
        example: "tarefa.propriedade = novoValor",
      },
      {
        name: "200 e 404",
        explanation: "Use 200 para indicar que a atualização deu certo. Use 404 quando não houver tarefa com aquele ID.",
        example: "res.status(200).json(tarefa)",
      },
    ],
    starter: `app.patch("/tarefas/:id/concluir", (req, res) => {
  const id = Number(req.params.id);

  const tarefa = tarefas.find((item) => item.id === id);

  if (???) {
    return res.status(404).json({
      erro: "Tarefa não encontrada",
    });
  }

  tarefa.concluida = ???;

  return res.status(200).json(tarefa);
});`,
    extra: "Impeça que uma tarefa já concluída seja concluída novamente. Nesse caso, responda com 400.",
  },
  {
    id: "filtrar-tarefas",
    category: "api",
    level: "API intermediária",
    difficulty: "dificil",
    title: "Filtrar tarefas pela situação",
    subtitle: "Query params e conversão de valores",
    description:
      "Uma página de acompanhamento precisa alternar entre todas as tarefas, as concluídas e as que ainda estão pendentes. O cliente escolhe o estado pela query string, como em /tarefas?concluida=true.\n\nComplete GET /tarefas para devolver todos os itens quando o filtro não for enviado. Quando houver concluida, use o valor recebido para retornar somente as tarefas com aquele estado, mantendo o formato de resposta como uma lista.",
    statement: "Uma página precisa listar todas as tarefas ou apenas as que tenham um estado específico.",
    requirements: "Complete o filtro de GET /tarefas usando o parâmetro concluida.",
    rules: [
      "Sem o parâmetro concluida, todas as tarefas devem ser devolvidas.",
      "Com concluida=true, apenas as tarefas concluídas devem aparecer.",
      "Com concluida=false, apenas as tarefas pendentes devem aparecer.",
    ],
    goals: ["req.query", "Booleanos", "filter()"],
    concepts: [
      {
        name: "Query params",
        explanation: "São opções que aparecem depois de ? na URL. O Express as coloca em req.query, e os valores chegam como texto.",
        example: "/tarefas?concluida=true",
      },
      {
        name: "Converter texto em booleano",
        explanation: "Mesmo escrito true na URL, o valor chega como texto. Compare com a string \"true\" para obter o booleano que será usado no filtro.",
        example: 'concluida === "true"',
      },
      {
        name: "filter()",
        explanation: "filter() cria uma lista nova só com as tarefas que passam na condição. Use === para comparar o estado sem conversões automáticas.",
        example: "tarefas.filter((tarefa) => tarefa.concluida === valor)",
      },
    ],
    starter: `app.get("/tarefas", (req, res) => {
  const { concluida } = req.query;

  if (concluida === undefined) {
    return res.status(200).json(tarefas);
  }

  const valorBooleano = concluida === "true";

  const resultado = tarefas.filter((tarefa) => {
    return tarefa.concluida === ???;
  });

  return res.status(200).json(resultado);
});`,
    extra: "Teste os três casos: sem query param, concluida=true e concluida=false.",
  },
  {
    id: "validar-titulo",
    category: "api",
    level: "API intermediária",
    difficulty: "dificil",
    title: "Validar e normalizar o título",
    subtitle: "Dados recebidos pela API",
    description:
      "Um cliente pode enviar um título ausente, um número por engano ou um texto composto apenas por espaços. A API não deve guardar esses valores como se fossem tarefas válidas.\n\nComplete POST /tarefas para aceitar apenas um título que seja texto e tenha conteúdo depois de remover os espaços das pontas. Em caso de entrada inválida, responda 400; se estiver válida, salve a versão sem espaços extras e responda com a tarefa criada usando status 201.",
    statement: "A API deve validar e normalizar o título antes de cadastrar uma tarefa.",
    requirements: "Complete a rota POST /tarefas.",
    rules:
      ["O título deve ser um texto com conteúdo.", "O título ausente, vazio, com apenas espaços ou numérico deve gerar status 400.", "O título válido deve ser salvo sem espaços nas pontas.", "Uma criação válida deve responder com status 201."],
    goals: ["typeof", "trim()", "HTTP 400"],
    concepts: [
      {
        name: "POST",
        explanation: "POST é o método usado para pedir a criação da tarefa. O título enviado pelo cliente fica em req.body.",
        example: 'app.post("/tarefas", handler)',
      },
      {
        name: "typeof",
        explanation: "Use typeof para conferir se titulo é mesmo um texto antes de chamar métodos de string. Ele também pode estar ausente ou ser outro tipo.",
        example: 'typeof titulo === "string"',
      },
      {
        name: "trim()",
        explanation: "trim() tira os espaços das pontas e devolve outra string. Pense em qual versão do título deve ficar guardada na tarefa.",
        example: "titulo.trim()",
      },
      {
        name: "400 e 201",
        explanation: "400 avisa que o título não serve. 201 confirma que a tarefa foi criada.",
        example: "res.status(codigo).json(dados)",
      },
    ],
    starter: `app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;

  if (???) {
    return res.status(400).json({
      erro: "O título precisa ser um texto não vazio",
    });
  }

  const novaTarefa = {
    id: Date.now(),
    titulo: ???,
    concluida: false,
  };

  tarefas.push(novaTarefa);
  return res.status(201).json(novaTarefa);
});`,
    extra: "Teste com título ausente, número, string vazia, só espaços e um título válido com espaços nas pontas.",
  },
  {
    id: "editar-titulo",
    category: "api",
    level: "API intermediária",
    difficulty: "dificil",
    title: "Editar o título de uma tarefa",
    subtitle: "PATCH e validação de entrada",
    description:
      "Uma pessoa percebeu que digitou errado o título de uma tarefa e quer corrigi-lo sem recriar o registro. O pedido PATCH informa o ID no caminho e o novo título no corpo da requisição.\n\nImplemente a atualização respeitando a ordem das validações: se a tarefa não existir, responda 404; se o novo título não for um texto com conteúdo, responda 400. Quando ambos forem válidos, normalize os espaços nas pontas, atualize somente o título e devolva a tarefa com status 200.",
    statement: "A API deve alterar o título de uma tarefa existente.",
    requirements: "Complete a rota PATCH /tarefas/:id.",
    rules:
      ["Confira primeiro se a tarefa existe.", "O novo título deve ser um texto não vazio.", "O título salvo deve ficar sem espaços nas pontas.", "Tarefa inexistente gera 404 e título inválido gera 400."],
    goals: ["PATCH", "req.params", "req.body"],
    concepts: [
      {
        name: "PATCH",
        explanation: "PATCH serve para atualizar parte de algo que já existe. A URL aponta para a tarefa e o corpo traz o novo título.",
        example: 'app.patch("/tarefas/:id", handler)',
      },
      {
        name: "req.params e req.body",
        explanation: "Use req.params para pegar o ID da URL e req.body para ler os dados enviados, como o novo título. Cada um vem de uma parte diferente do pedido.",
        example: "req.params.id  |  req.body.titulo",
      },
      {
        name: "find()",
        explanation: "find() devolve a primeira tarefa que combina com o ID. Se o resultado for undefined, não há tarefa para atualizar.",
        example: "tarefas.find((item) => item.id === id)",
      },
      {
        name: "Validação e trim()",
        explanation: "Antes de atualizar, confira se o título é um texto com conteúdo. trim() remove os espaços das pontas do título que será guardado.",
        example: "typeof titulo  |  titulo.trim()",
      },
      {
        name: "400, 404 e 200",
        explanation: "400 é para o título inválido, 404 para a tarefa que não existe e 200 para a atualização que deu certo.",
        example: "res.status(codigo).json(dados)",
      },
    ],
    starter: `app.patch("/tarefas/:id", (req, res) => {
  const id = Number(req.params.id);
  const tarefa = tarefas.find((item) => item.id === id);
  const { titulo } = req.body;

  if (???) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  if (???) {
    return res.status(400).json({ erro: "Título inválido" });
  }

  tarefa.titulo = ???;
  return res.status(200).json(tarefa);
});`,
    extra: "Garanta que o título atualizado seja salvo sem espaços extras no começo ou no fim.",
  },
  {
    id: "remover-tarefa",
    category: "api",
    level: "API intermediária",
    difficulty: "dificil",
    title: "Remover uma tarefa",
    subtitle: "findIndex(), splice() e HTTP 204",
    description:
      "Uma pessoa quer excluir uma tarefa que não será mais acompanhada. O cliente envia o ID no caminho de uma requisição DELETE, e a API precisa retirar somente o item correspondente da lista.\n\nSe o ID não for encontrado, responda 404 sem mexer nos outros registros. Se a remoção acontecer, confirme com status 204 e sem corpo na resposta.",
    statement: "A API deve remover uma tarefa pelo ID.",
    requirements: "Complete a rota DELETE /tarefas/:id.",
    rules:
      ["Localize a posição da tarefa na lista.", "Remova somente o item correspondente.", "ID inexistente deve responder 404.", "Remoção válida deve responder 204 sem corpo."],
    goals: ["DELETE", "findIndex()", "splice()"],
    concepts: [
      {
        name: "DELETE",
        explanation: "DELETE é o método usado para pedir que um recurso seja removido. No Express, você atende esse pedido com app.delete().",
        example: 'app.delete("/tarefas/:id", handler)',
      },
      {
        name: "findIndex() vs find()",
        explanation: "findIndex() devolve a posição do item na lista, ou -1 se não achar. Já find() devolve o próprio item, ou undefined.",
        example: "tarefas.findIndex((item) => item.id === id) // posição\ntarefas.find((item) => item.id === id) // tarefa",
      },
      {
        name: "splice()",
        explanation: "splice() muda o array original. O primeiro número indica de onde começar e o segundo, quantos itens remover.",
        example: "tarefas.splice(indice, 1)",
      },
      {
        name: "204 e 404",
        explanation: "204 confirma que a tarefa foi removida e não envia conteúdo na resposta. 404 avisa que aquele ID não foi encontrado.",
        example: "res.status(204).end()",
      },
    ],
    starter: `app.delete("/tarefas/:id", (req, res) => {
  const id = Number(req.params.id);

  const indice = tarefas.findIndex((item) => item.id === id);

  if (???) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  tarefas.splice(???, 1);
  return res.status(204).end();
});`,
    extra: "Depois de apagar, tente buscar a mesma tarefa e confirme que a API retorna 404.",
  },
  {
    id: "resumo-tarefas",
    category: "api",
    level: "API intermediária",
    difficulty: "dificil",
    title: "Criar um resumo das tarefas",
    subtitle: "Contagem com reduce()",
    description:
      "O painel da aplicação precisa de um resumo para mostrar o andamento geral das tarefas. A resposta deve informar a quantidade total, quantas estão concluídas e quantas ainda estão pendentes.\n\nComplete GET /tarefas/resumo para percorrer a lista e devolver um único objeto JSON com essas três contagens. As categorias concluídas e pendentes devem somar o total, inclusive quando a lista estiver vazia.",
    statement: "O painel precisa receber uma contagem do estado atual das tarefas.",
    requirements: "Complete a rota GET /tarefas/resumo.",
    rules:
      ["Informe a quantidade total de tarefas.", "Informe quantas tarefas estão concluídas.", "Informe quantas tarefas estão pendentes.", "A soma das conclusões e pendências deve corresponder ao total."],
    goals: ["reduce()", "Acumulador", "res.json()"],
    concepts: [
      {
        name: "reduce()",
        explanation: "reduce() passa por todos os itens e junta o resultado em um só valor. Aqui, esse valor será um objeto com as contagens.",
        example: "tarefas.reduce((acumulador, tarefa) => { /* atualizar */ }, valorInicial)",
      },
      {
        name: "Acumulador",
        explanation: "É onde você guarda as contagens enquanto percorre a lista. Ele começa zerado e muda a cada tarefa analisada.",
        example: "{ quantidade: 0, concluidas: 0, pendentes: 0 }",
      },
      {
        name: "res.json()",
        explanation: "Use res.json() para enviar o resumo como JSON, no formato que o cliente da API espera receber.",
        example: "res.status(200).json(resumo)",
      },
    ],
    starter: `app.get("/tarefas/resumo", (req, res) => {
  const resumo = tarefas.reduce((total, tarefa) => {
    total.quantidade += 1;

    if (tarefa.concluida) {
      total.concluidas += 1;
    } else {
      total.pendentes += 1;
    }

    return total;
  }, {
    quantidade: 0,
    concluidas: 0,
    pendentes: 0,
  });

  return res.status(200).json(???);
});`,
    extra: "Confira o resultado com uma lista vazia e outra com tarefas concluídas e pendentes.",
  },
  {
    id: "validar-filtro",
    category: "api",
    level: "API intermediária",
    difficulty: "dificil",
    title: "Rejeitar filtros inválidos",
    subtitle: "Query params e respostas de erro",
    description:
      "O filtro de tarefas aceita apenas os textos true e false. Se a API transformar qualquer outro valor automaticamente em um estado, o cliente pode receber uma lista incorreta sem perceber o erro.\n\nComplete a rota para validar o parâmetro concluida antes de filtrar. Sem parâmetro, devolva todas as tarefas; com true ou false, aplique o filtro correspondente; com qualquer outro texto, responda 400 informando os valores aceitos.",
    statement: "A API deve validar o filtro concluida antes de listar tarefas.",
    requirements: "Complete a validação de GET /tarefas.",
    rules:
      ["Sem parâmetro, todas as tarefas devem ser devolvidas.", "Somente os textos true e false são aceitos.", "Qualquer outro texto deve responder 400.", "O filtro válido deve manter uma lista como resultado."],
    goals: ["req.query", "Validação", "Booleanos"],
    concepts: [
      {
        name: "req.query",
        explanation: "É onde o Express guarda as opções que aparecem depois de ? na URL. Os valores chegam como texto e podem nem ter sido enviados.",
        example: "/tarefas?concluida=false",
      },
      {
        name: "Comparação estrita",
        explanation: "Com ===, você confere se o valor é exatamente um dos textos aceitos. Assim, uma palavra como talvez não é confundida com false.",
        example: 'concluida === "true" || concluida === "false"',
      },
      {
        name: "400 Bad Request",
        explanation: "Esse status avisa que há algo errado no pedido, como um filtro que a API não aceita.",
        example: "res.status(400).json({ erro: mensagem })",
      },
      {
        name: "Valide antes de filtrar",
        explanation: "Primeiro confira se o texto é permitido. Só depois transforme-o em booleano e use-o para filtrar a lista.",
        example: 'if (concluida === "true") { /* filtra concluídas */ }',
      },
    ],
    starter: `app.get("/tarefas", (req, res) => {
  const { concluida } = req.query;

  if (concluida === undefined) {
    return res.status(200).json(tarefas);
  }

  if (???) {
    return res.status(400).json({
      erro: "Use concluida=true ou concluida=false",
    });
  }

  const valorBooleano = concluida === "true";
  const resultado = tarefas.filter((tarefa) => {
    return tarefa.concluida === valorBooleano;
  });

  return res.status(200).json(resultado);
});`,
    extra: "Teste também ?concluida=talvez e confirme que a resposta é 400.",
  },
  {
    id: "middleware-logger",
    category: "api",
    level: "API intermediária",
    difficulty: "dificil",
    title: "Registrar cada requisição",
    subtitle: "Middleware e next()",
    description:
      "Durante o desenvolvimento da API, a equipe precisa enxergar no terminal qual método e caminho foram solicitados, por exemplo GET /tarefas. Esse registro deve acontecer antes de a requisição chegar à rota.\n\nComplete o middleware registrarRequisicao para escrever essas duas informações e, em seguida, permitir que o Express continue o fluxo. Registre-o antes das rotas para que os pedidos passem por ele.",
    statement: "A API precisa registrar o método e o caminho de cada requisição.",
    requirements: "Complete o middleware registrarRequisicao e registre-o antes das rotas.",
    rules:
      ["Use req.method para o método HTTP.", "Use req.path para o caminho da requisição.", "Escreva os dois dados no console.", "Chame next() para continuar o processamento."],
    goals: ["Middleware", "req.method", "next()"],
    concepts: [
      {
        name: "Middleware",
        explanation: "É uma função que roda enquanto o Express cuida do pedido. Pode fazer algo antes da rota, como registrar informações no console.",
        example: "function middleware(req, res, next) { /* trabalho */ }",
      },
      {
        name: "app.use() e ordem",
        explanation: "app.use() registra o middleware. Coloque essa chamada antes das rotas que devem passar pela função.",
        example: "app.use(registrarRequisicao)",
      },
      {
        name: "req.method e req.path",
        explanation: "req.method mostra o método usado, como GET ou POST. req.path mostra o caminho pedido, como /tarefas.",
        example: "req.method  |  req.path",
      },
      {
        name: "next()",
        explanation: "Chame next() para deixar o Express seguir para a próxima função ou rota. Sem isso ou uma resposta, o pedido pode ficar esperando.",
        example: "next()",
      },
    ],
    starter: `function registrarRequisicao(req, res, next) {
  console.log(???);
  ???;
}

// Registre o middleware antes de declarar as rotas:
app.use(???);`,
    extra: "Envie requisições GET e POST e observe o método e o caminho registrados no terminal.",
  },
];

const addedConcepts = {
  arrays: {
    name: "Arrays e iteração",
    explanation: "Um array guarda uma sequência de valores. Percorra os itens na ordem necessária e produza o resultado sem alterar a lista original, a menos que o desafio peça uma atualização.",
    example: "lista.map((item) => item.valor)",
  },
  conditions: {
    name: "Condições",
    explanation: "Condições permitem escolher um caminho conforme os dados recebidos. Confira primeiro os casos inválidos e depois trate os casos aceitos.",
    example: "if (condicao) { /* caminho */ }",
  },
  numbers: {
    name: "Números e validação",
    explanation: "Valide o tipo e a faixa dos números antes de usá-los em cálculos. Number.isInteger() ajuda a rejeitar frações quando a regra pede inteiros.",
    example: "Number.isInteger(valor) && valor >= 0",
  },
  strings: {
    name: "Textos e normalização",
    explanation: "Métodos como trim() ajudam a tratar espaços nas pontas. Para comparar textos sem diferenciar maiúsculas, normalize os dois valores antes da comparação.",
    example: "texto.trim().toLowerCase()",
  },
  objects: {
    name: "Objetos e propriedades",
    explanation: "Objetos agrupam informações relacionadas. Leia as propriedades com atenção e atualize apenas os campos que a regra do exercício permite.",
    example: "produto.codigo",
  },
  filter: {
    name: "filter()",
    explanation: "filter() cria uma nova lista apenas com os itens que atendem à condição informada.",
    example: "lista.filter((item) => condicao)",
  },
  reduce: {
    name: "reduce() e acumulador",
    explanation: "reduce() percorre uma lista e acumula um resultado, como uma soma, contagem ou objeto agrupado.",
    example: "lista.reduce((total, item) => total + item.valor, 0)",
  },
  sort: {
    name: "sort() e desempate",
    explanation: "sort() organiza os itens usando uma função de comparação. Defina uma regra de desempate e evite modificar dados que não deveriam mudar.",
    example: "lista.sort((a, b) => b.pontos - a.pontos)",
  },
  express: {
    name: "Rotas do Express",
    explanation: "app.get(), app.post(), app.patch() e app.delete() associam um método e um caminho a uma função que atende à requisição.",
    example: 'app.get("/recurso", (req, res) => { /* resposta */ })',
  },
  body: {
    name: "req.body",
    explanation: "req.body contém os dados enviados no corpo da requisição. Confira se os campos existem e têm o tipo esperado antes de usá-los.",
    example: "const { nome } = req.body",
  },
  params: {
    name: "req.params",
    explanation: "Parâmetros como :id fazem parte do caminho da rota e ficam disponíveis em req.params. Os valores chegam como texto.",
    example: "Number(req.params.id)",
  },
  query: {
    name: "req.query",
    explanation: "Query params são opções que vêm depois de ? na URL. Seus valores chegam como texto e precisam ser validados antes de filtrar ou paginar.",
    example: "/itens?pagina=2",
  },
  status: {
    name: "Respostas HTTP",
    explanation: "O status explica o resultado ao cliente: 200 para consulta ou atualização bem-sucedida, 201 para criação, 400 para entrada inválida e 404 para recurso ausente.",
    example: "res.status(400).json({ erro: mensagem })",
  },
  middleware: {
    name: "Middleware e next()",
    explanation: "Um middleware roda durante o processamento da requisição. Chame next() para continuar ou envie uma resposta para encerrar o fluxo.",
    example: "function verificar(req, res, next) { next(); }",
  },
  mutation: {
    name: "Atualização consistente",
    explanation: "Antes de alterar uma lista, valide todos os dados envolvidos. Isso evita deixar parte dos registros alterados quando uma operação falha.",
    example: "if (dadosValidos) atualizarEstado();",
  },
  sorting: {
    name: "Ordenação e paginação",
    explanation: "Ordene os resultados com uma regra explícita e só então selecione a página pedida. Valide página e limite para evitar resultados inesperados.",
    example: "inicio = (pagina - 1) * limite",
  },
  errors: {
    name: "Tratamento de erros no Express",
    explanation: "Um middleware de erro recebe erro, requisição, resposta e next. Ele centraliza a resposta para falhas encaminhadas pelas rotas.",
    example: "app.use((erro, req, res, next) => { /* tratar */ })",
  },
};

const addedChallengeSpecs = [
  {
    id: "totalizar-itens-pedido", category: "logica", difficulty: "facil",
    title: "Totalizar os itens de um pedido", subtitle: "Laços e cálculo de subtotais",
    description: "Implemente totalizarPedido(itens). Cada item tem preco e quantidade; some preco × quantidade e devolva o total. Uma lista vazia vale zero. Devolva null se algum preço ou quantidade não for um número finito não negativo.",
    goalKeys: ["arrays", "numbers", "reduce"],
    starter: `function totalizarPedido(itens) {
  // Retorne o total ou null se houver um item inválido.
  return ???;
}`,
    extra: "Teste itens com quantidades diferentes, lista vazia e um item com preço negativo.",
    functions: ["totalizarPedido"],
    cases: [
      { name: "soma os subtotais", args: [[{ preco: 10, quantidade: 2 }, { preco: 3.5, quantidade: 4 }]], expected: 34 },
      { name: "lista vazia totaliza zero", args: [[]], expected: 0 },
      { name: "rejeita preço negativo", args: [[{ preco: -1, quantidade: 2 }]], expected: null },
    ],
  },
  {
    id: "classificar-resultado", category: "logica", difficulty: "facil",
    title: "Classificar o resultado de uma prova", subtitle: "Condições e limites",
    description: "Implemente classificarNota(nota): notas inteiras de 0 a 49 são \"reprovado\", de 50 a 69 são \"recuperacao\" e de 70 a 100 são \"aprovado\". Devolva null para valor não inteiro ou fora dessa faixa.",
    goalKeys: ["conditions", "numbers"],
    starter: `function classificarNota(nota) {
  // A faixa aceita vai de 0 a 100, inclusive.
  return ???;
}`,
    extra: "Confira especificamente as notas 49, 50, 69 e 70.",
    functions: ["classificarNota"],
    cases: [
      { name: "classifica nota abaixo da recuperação", args: [49], expected: "reprovado" },
      { name: "inclui o limite da recuperação", args: [50], expected: "recuperacao" },
      { name: "inclui o limite da aprovação", args: [70], expected: "aprovado" },
      { name: "rejeita nota fora da escala", args: [101], expected: null },
    ],
  },
  {
    id: "converter-duracao", category: "logica", difficulty: "facil",
    title: "Converter duração em minutos e segundos", subtitle: "Divisão e resto",
    description: "Implemente converterDuracao(segundos) e devolva um objeto com minutos e segundos restantes. Aceite apenas inteiros não negativos; para qualquer outra entrada, devolva null.",
    goalKeys: ["numbers", "conditions", "objects"],
    starter: `function converterDuracao(segundos) {
  // O resultado deve ter as propriedades minutos e segundos.
  return ???;
}`,
    extra: "Teste 59, 60, 125, zero e um valor decimal.",
    functions: ["converterDuracao"],
    cases: [
      { name: "converte uma duração com resto", args: [125], expected: { minutos: 2, segundos: 5 } },
      { name: "converte zero", args: [0], expected: { minutos: 0, segundos: 0 } },
      { name: "rejeita segundos negativos", args: [-1], expected: null },
    ],
  },
  {
    id: "contar-ocorrencias", category: "logica", difficulty: "facil",
    title: "Contar ocorrências em uma lista", subtitle: "Percorrer e comparar valores",
    description: "Implemente contarOcorrencias(lista, valor) e conte quantas posições contêm exatamente o valor informado. A comparação deve distinguir, por exemplo, o número 2 do texto \"2\". Devolva null se lista não for um array.",
    goalKeys: ["arrays", "conditions"],
    starter: `function contarOcorrencias(lista, valor) {
  let quantidade = 0;
  // Conte as correspondências exatas.
  return ???;
}`,
    extra: "Teste valor ausente e elementos que parecem iguais, mas têm tipos diferentes.",
    functions: ["contarOcorrencias"],
    cases: [
      { name: "conta valores repetidos", args: [[2, 1, 2, 2], 2], expected: 3 },
      { name: "retorna zero quando não encontra", args: [[1, 3], 2], expected: 0 },
      { name: "lista vazia não tem ocorrências", args: [[], "x"], expected: 0 },
      { name: "rejeita entrada que não é lista", args: ["2,2", 2], expected: null },
    ],
  },
  {
    id: "menor-valor-lista", category: "logica", difficulty: "facil",
    title: "Encontrar o menor valor", subtitle: "Comparações em arrays",
    description: "Implemente menorValor(lista) para devolver o menor número. Se a lista estiver vazia ou algum elemento não for número finito, devolva null. Considere números negativos e não altere a ordem da lista recebida.",
    goalKeys: ["arrays", "numbers", "conditions"],
    starter: `function menorValor(lista) {
  // Devolva null quando não houver números.
  return ???;
}`,
    extra: "Confira se a lista original mantém a mesma ordem depois da chamada.",
    functions: ["menorValor"],
    cases: [
      { name: "encontra o menor entre valores positivos e negativos", args: [[5, -2, 8, 0]], expected: -2 },
      { name: "aceita um único valor", args: [[7]], expected: 7 },
      { name: "retorna null para lista vazia", args: [[]], expected: null },
      { name: "rejeita elemento que não é número", args: [[2, "1"]], expected: null },
    ],
  },
  {
    id: "separar-pares-impares", category: "logica", difficulty: "facil",
    title: "Separar números pares e ímpares", subtitle: "Resto da divisão e agrupamento",
    description: "Implemente separarNumeros(lista) e devolva { pares, impares }. Mantenha em cada grupo a ordem em que os números apareceram. Se algum elemento não for inteiro, devolva null.",
    goalKeys: ["arrays", "numbers", "objects"],
    starter: `function separarNumeros(lista) {
  const pares = [];
  const impares = [];
  // Distribua cada número no grupo correto.
  return ???;
}`,
    extra: "Inclua zero e números negativos; o resto da divisão também funciona com eles.",
    functions: ["separarNumeros"],
    cases: [
      { name: "separa sem mudar a ordem relativa", args: [[3, 2, -4, 5, 0]], expected: { pares: [2, -4, 0], impares: [3, 5] } },
      { name: "devolve grupos vazios para lista vazia", args: [[]], expected: { pares: [], impares: [] } },
      { name: "rejeita valor não inteiro", args: [[2, 1.5]], expected: null },
    ],
  },
  {
    id: "gerar-iniciais", category: "logica", difficulty: "facil",
    title: "Gerar iniciais de um nome", subtitle: "Strings e espaços extras",
    description: "Implemente gerarIniciais(nome). Retorne as primeiras letras de cada palavra, em maiúsculas e separadas por ponto. Ignore espaços repetidos nas pontas e entre palavras; devolva string vazia para texto sem conteúdo e null para valor que não seja string.",
    goalKeys: ["strings", "arrays", "conditions"],
    starter: `function gerarIniciais(nome) {
  // Exemplo: "  Ana  Costa Lima " -> "A.C.L"
  return ???;
}`,
    extra: "Teste também um nome com uma única palavra e um valor numérico.",
    functions: ["gerarIniciais"],
    cases: [
      { name: "monta iniciais ignorando espaços extras", args: ["  Ana  Costa Lima "], expected: "A.C.L" },
      { name: "retorna vazio para texto em branco", args: ["   "], expected: "" },
      { name: "rejeita valor que não é texto", args: [10], expected: null },
    ],
  },
  {
    id: "consolidar-estoque-depositos", category: "logica", difficulty: "medio",
    title: "Consolidar estoque de depósitos", subtitle: "Agrupamento e soma",
    description: "Implemente consolidarEstoque(depositos), recebendo uma lista de listas de produtos { codigo, quantidade }. Devolva um array com um item por código e o total somado. Preserve a ordem da primeira ocorrência e devolva null se um código ou quantidade for inválido.",
    goalKeys: ["arrays", "objects", "reduce"],
    starter: `function consolidarEstoque(depositos) {
  // Agrupe por codigo e some quantidade.
  return ???;
}`,
    extra: "Teste códigos encontrados em mais de um depósito e um depósito vazio.",
    functions: ["consolidarEstoque"],
    cases: [
      { name: "soma o mesmo código entre depósitos", args: [[[{ codigo: "A", quantidade: 2 }], [{ codigo: "A", quantidade: 3 }, { codigo: "B", quantidade: 1 }]]], expected: [{ codigo: "A", quantidade: 5 }, { codigo: "B", quantidade: 1 }] },
      { name: "aceita depósitos vazios", args: [[[], []]], expected: [] },
      { name: "rejeita quantidade negativa", args: [[[{ codigo: "A", quantidade: -1 }]]], expected: null },
    ],
  },
  {
    id: "contar-votos-por-opcao", category: "logica", difficulty: "medio",
    title: "Contar votos por opção", subtitle: "Validação e contagem agrupada",
    description: "Implemente contarVotos(votos, opcoes). Devolva um objeto com uma contagem para cada opção permitida, inclusive opções sem votos. Se aparecer um voto que não pertence à lista de opções, devolva null.",
    goalKeys: ["arrays", "objects", "conditions"],
    starter: `function contarVotos(votos, opcoes) {
  // Inicialize todas as opções e conte os votos.
  return ???;
}`,
    extra: "Teste uma opção sem votos e uma resposta que não esteja entre as opções permitidas.",
    functions: ["contarVotos"],
    cases: [
      { name: "conta cada opção incluindo a que não recebeu votos", args: [["azul", "verde", "azul"], ["azul", "verde", "vermelho"]], expected: { azul: 2, verde: 1, vermelho: 0 } },
      { name: "aceita lista de votos vazia", args: [[], ["sim", "nao"]], expected: { sim: 0, nao: 0 } },
      { name: "rejeita voto fora das opções", args: [["talvez"], ["sim", "nao"]], expected: null },
    ],
  },
  {
    id: "ordenar-ranking-participantes", category: "logica", difficulty: "medio",
    title: "Montar ranking de participantes", subtitle: "Ordenação com desempate",
    description: "Implemente ordenarRanking(participantes). Ordene por vitorias da maior para a menor e, em empate, por pontos também do maior para o menor. Se os dois critérios empatarem, preserve a ordem recebida e não altere o array original. Devolva null se nome, vitorias ou pontos estiverem inválidos.",
    goalKeys: ["arrays", "objects", "sort"],
    starter: `function ordenarRanking(participantes) {
  // Retorne uma cópia em ordem de classificação.
  return ???;
}`,
    extra: "Use um terceiro participante empatado nos dois critérios para conferir estabilidade.",
    functions: ["ordenarRanking"],
    cases: [
      { name: "ordena por vitórias e depois por pontos", args: [[{ nome: "Ana", vitorias: 2, pontos: 10 }, { nome: "Bia", vitorias: 3, pontos: 4 }, { nome: "Caio", vitorias: 2, pontos: 12 }]], expected: [{ nome: "Bia", vitorias: 3, pontos: 4 }, { nome: "Caio", vitorias: 2, pontos: 12 }, { nome: "Ana", vitorias: 2, pontos: 10 }] },
      { name: "aceita lista vazia", args: [[]], expected: [] },
      { name: "não altera a ordem do array original", args: [[{ nome: "Ana", vitorias: 1, pontos: 2 }, { nome: "Bia", vitorias: 2, pontos: 1 }]], expected: [{ nome: "Bia", vitorias: 2, pontos: 1 }, { nome: "Ana", vitorias: 1, pontos: 2 }], expectedArgs: [[{ nome: "Ana", vitorias: 1, pontos: 2 }, { nome: "Bia", vitorias: 2, pontos: 1 }]] },
      { name: "rejeita pontuação inválida", args: [[{ nome: "Ana", vitorias: 1, pontos: -1 }]], expected: null },
    ],
  },
  {
    id: "calcular-fatura-com-descontos", category: "logica", difficulty: "medio",
    title: "Calcular uma fatura com descontos", subtitle: "Regras encadeadas e validação",
    description: "Implemente calcularFatura(itens, frete). Some preço × quantidade; aplique 10% de desconto quando o subtotal for pelo menos 100 e acrescente o frete. Devolva { subtotal, desconto, total } com duas casas decimais ou null se houver entrada inválida.",
    goalKeys: ["arrays", "numbers", "conditions", "objects"],
    starter: `function calcularFatura(itens, frete) {
  // Desconto de 10% a partir de subtotal 100.
  return ???;
}`,
    extra: "Confira subtotal exatamente 100, subtotal abaixo do limite e frete negativo.",
    functions: ["calcularFatura"],
    cases: [
      { name: "aplica desconto no limite e soma frete", args: [[{ preco: 50, quantidade: 2 }], 5], expected: { subtotal: 100, desconto: 10, total: 95 } },
      { name: "não aplica desconto abaixo do limite", args: [[{ preco: 20, quantidade: 2 }], 5], expected: { subtotal: 40, desconto: 0, total: 45 } },
      { name: "rejeita frete negativo", args: [[], -1], expected: null },
    ],
  },
  {
    id: "encontrar-horarios-comuns", category: "logica", difficulty: "medio",
    title: "Encontrar horários disponíveis em comum", subtitle: "Comparação e remoção de duplicatas",
    description: "Implemente encontrarHorariosComuns(listaA, listaB). Devolva os horários presentes nas duas listas, na ordem da primeira lista e sem repetir valores. Os horários são textos; entradas que não sejam arrays devem resultar em null.",
    goalKeys: ["arrays", "conditions"],
    starter: `function encontrarHorariosComuns(listaA, listaB) {
  // Preserve a ordem de listaA e não repita horários.
  return ???;
}`,
    extra: "Teste horários repetidos na primeira lista e nenhuma coincidência.",
    functions: ["encontrarHorariosComuns"],
    cases: [
      { name: "retorna horários comuns uma única vez", args: [["09:00", "10:00", "09:00", "11:00"], ["09:00", "11:00"]], expected: ["09:00", "11:00"] },
      { name: "retorna lista vazia sem coincidências", args: [["09:00"], ["10:00"]], expected: [] },
      { name: "rejeita entrada que não é lista", args: ["09:00", []], expected: null },
    ],
  },
  {
    id: "identificar-numeros-ausentes", category: "logica", difficulty: "medio",
    title: "Identificar números ausentes em uma sequência", subtitle: "Laços e intervalo inclusivo",
    description: "Implemente identificarAusentes(lista, inicio, fim) para devolver em ordem crescente os inteiros do intervalo inclusivo que não aparecem na lista. Devolva null se limites não forem inteiros ou inicio for maior que fim.",
    goalKeys: ["arrays", "numbers", "conditions"],
    starter: `function identificarAusentes(lista, inicio, fim) {
  // O intervalo inclui inicio e fim.
  return ???;
}`,
    extra: "Teste limites que aparecem na lista, intervalo completo e inicio maior que fim.",
    functions: ["identificarAusentes"],
    cases: [
      { name: "encontra lacunas no intervalo", args: [[1, 3, 5], 1, 5], expected: [2, 4] },
      { name: "retorna vazio quando não faltam valores", args: [[2, 3, 4], 2, 4], expected: [] },
      { name: "rejeita intervalo invertido", args: [[], 5, 1], expected: null },
    ],
  },
  {
    id: "validar-reserva-em-lote", category: "logica", difficulty: "medio",
    title: "Validar reservas em lote", subtitle: "Capacidade e validação integral",
    description: "Implemente validarReservas(reservas, capacidade). Devolva true somente se cada reserva tiver quantidade inteira positiva e a soma não exceder a capacidade. Devolva false para lote inválido, excesso ou lista vazia quando a capacidade também for inválida.",
    goalKeys: ["arrays", "numbers", "conditions", "reduce"],
    starter: `function validarReservas(reservas, capacidade) {
  // Verifique cada quantidade e a soma antes de aceitar.
  return ???;
}`,
    extra: "Teste capacidade exata, excesso por uma unidade e uma reserva com quantidade zero.",
    functions: ["validarReservas"],
    cases: [
      { name: "aceita soma exatamente igual à capacidade", args: [[{ quantidade: 2 }, { quantidade: 3 }], 5], expected: true },
      { name: "rejeita soma acima da capacidade", args: [[{ quantidade: 3 }, { quantidade: 3 }], 5], expected: false },
      { name: "rejeita quantidade zero", args: [[{ quantidade: 0 }], 5], expected: false },
    ],
  },
  {
    id: "calcular-pontos-fidelidade", category: "logica", difficulty: "medio",
    title: "Calcular pontos de fidelidade", subtitle: "Saldo e resgate válido",
    description: "Implemente atualizarPontos(saldo, ganhos, resgate). Retorne o novo saldo se os valores forem inteiros não negativos e o resgate não superar saldo + ganhos; caso contrário, retorne null.",
    goalKeys: ["numbers", "conditions"],
    starter: `function atualizarPontos(saldo, ganhos, resgate) {
  // Devolva saldo + ganhos - resgate, se os dados forem válidos.
  return ???;
}`,
    extra: "Teste resgate igual ao saldo disponível e resgate maior por um ponto.",
    functions: ["atualizarPontos"],
    cases: [
      { name: "atualiza saldo com ganhos e resgate", args: [10, 5, 8], expected: 7 },
      { name: "permite usar todo o saldo disponível", args: [2, 3, 5], expected: 0 },
      { name: "rejeita resgate acima do saldo", args: [2, 1, 4], expected: null },
    ],
  },
  {
    id: "saudacao-por-horario", category: "api", difficulty: "facil",
    title: "Responder com uma saudação conforme o horário", subtitle: "Query params e resposta JSON",
    description: "Crie GET /saudacao?hora=... usando a variável hora em req.query. Responda 200 com { saudacao: \"bom dia\" } para 5–11, \"boa tarde\" para 12–17 e \"boa noite\" para 18–4. Rejeite parâmetro ausente ou hora fora de 0–23 com status 400 e { erro: \"Hora inválida\" }.",
    goalKeys: ["express", "query", "status"],
    starter: `app.get("/saudacao", (req, res) => {
  const { hora } = req.query;
  // Os valores de req.query chegam como texto.
  ???
});`,
    extra: "Teste as horas 4, 5, 11, 12, 17, 18 e também hora ausente.",
    cases: [
      { name: "responde bom dia", method: "GET", path: "/saudacao", query: { hora: "9" }, expectedStatus: 200, expectedBody: { saudacao: "bom dia" } },
      { name: "responde boa noite na virada do dia", method: "GET", path: "/saudacao", query: { hora: "4" }, expectedStatus: 200, expectedBody: { saudacao: "boa noite" } },
      { name: "rejeita hora fora da faixa", method: "GET", path: "/saudacao", query: { hora: "24" }, expectedStatus: 400, expectedBody: { erro: "Hora inválida" } },
      { name: "rejeita hora ausente", method: "GET", path: "/saudacao", expectedStatus: 400, expectedBody: { erro: "Hora inválida" } },
    ],
  },
  {
    id: "buscar-tarefas-por-texto", category: "api", difficulty: "medio",
    title: "Buscar tarefas pelo texto", subtitle: "Query string e filtro sem diferenciar caixa",
    description: "Crie GET /tarefas/busca?q=... filtrando o array tarefas já disponível. Compare o texto da busca e o título sem diferenciar maiúsculas ou espaços nas pontas. Sem q ou com q em branco, responda 400 com { erro: \"Busca obrigatória\" }; sem correspondências, responda 200 com [].",
    goalKeys: ["express", "query", "strings", "filter"],
    starter: `app.get("/tarefas/busca", (req, res) => {
  const { q } = req.query;
  // Filtre tarefas pelo título.
  ???
});`,
    extra: "A busca deve localizar texto no meio do título, não apenas no começo.",
    cases: [
      { name: "busca sem diferenciar maiúsculas", method: "GET", path: "/tarefas/busca", query: { q: "  NODE " }, expectedStatus: 200, expectedBody: [{ id: 1, titulo: "Estudar Node.js", concluida: false }] },
      { name: "retorna lista vazia sem correspondência", method: "GET", path: "/tarefas/busca", query: { q: "Python" }, expectedStatus: 200, expectedBody: [] },
      { name: "rejeita busca em branco", method: "GET", path: "/tarefas/busca", query: { q: "   " }, expectedStatus: 400, expectedBody: { erro: "Busca obrigatória" } },
    ],
  },
  {
    id: "paginar-listagem-tarefas", category: "api", difficulty: "medio",
    title: "Paginar uma lista de tarefas", subtitle: "Query params, validação e recorte",
    description: "Crie GET /tarefas com query params pagina e limite; use o array tarefas disponível. Ambos devem ser inteiros positivos. Sem parâmetros, use pagina 1 e limite 2. Responda { pagina, limite, resultados } com status 200; valores inválidos retornam 400 com { erro: \"Paginação inválida\" }.",
    goalKeys: ["express", "query", "numbers", "sorting"],
    starter: `app.get("/tarefas", (req, res) => {
  const { pagina, limite } = req.query;
  // Valide e selecione o trecho solicitado.
  ???
});`,
    extra: "Teste a última página parcial, página além do fim e pagina=0.",
    cases: [
      { name: "retorna primeira página com limite padrão", method: "GET", path: "/tarefas", expectedStatus: 200, expectedBody: { pagina: 1, limite: 2, resultados: [{ id: 1, titulo: "Estudar Node.js", concluida: false }, { id: 2, titulo: "Revisar JavaScript", concluida: true }] } },
      { name: "retorna página seguinte", method: "GET", path: "/tarefas", query: { pagina: "2", limite: "1" }, expectedStatus: 200, expectedBody: { pagina: 2, limite: 1, resultados: [{ id: 2, titulo: "Revisar JavaScript", concluida: true }] } },
      { name: "rejeita página zero", method: "GET", path: "/tarefas", query: { pagina: "0" }, expectedStatus: 400, expectedBody: { erro: "Paginação inválida" } },
    ],
  },
  {
    id: "cadastrar-usuario-email-unico", category: "api", difficulty: "medio",
    title: "Cadastrar usuário com e-mail único", subtitle: "Validação de body e duplicidade",
    description: "Crie POST /usuarios recebendo nome e email em req.body. Ambos devem ser textos não vazios; emails não podem se repetir, sem diferenciar maiúsculas/minúsculas. Use o array usuarios e responda 400 para dados inválidos/duplicados ou 201 com o novo usuário.",
    goalKeys: ["express", "body", "strings", "status"],
    starter: `app.post("/usuarios", (req, res) => {
  const { nome, email } = req.body;
  // Confira os campos antes de cadastrar.
  ???
});`,
    extra: "Rejeite e-mails duplicados mesmo quando a caixa das letras for diferente.",
    cases: [
      { name: "cadastra usuário válido", method: "POST", path: "/usuarios", body: { nome: "Bia", email: "bia@example.com" }, data: { usuarios: [] }, expectedStatus: 201, expectedBody: { nome: "Bia", email: "bia@example.com" }, expectedState: { usuarios: [{ nome: "Bia", email: "bia@example.com" }] } },
      { name: "rejeita e-mail duplicado sem diferenciar caixa", method: "POST", path: "/usuarios", body: { nome: "Bia", email: "BIA@example.com" }, data: { usuarios: [{ nome: "Ana", email: "bia@example.com" }] }, expectedStatus: 400, expectedBody: { erro: "E-mail inválido ou já cadastrado" } },
      { name: "rejeita nome ausente", method: "POST", path: "/usuarios", body: { email: "bia@example.com" }, data: { usuarios: [] }, expectedStatus: 400, expectedBody: { erro: "E-mail inválido ou já cadastrado" } },
    ],
  },
  {
    id: "criar-pedido-com-itens", category: "api", difficulty: "medio",
    title: "Criar pedido com vários itens", subtitle: "Validação de itens e total",
    description: "Crie POST /pedidos. Cada item enviado deve apontar para um produto existente e ter quantidade inteira positiva. Calcule o total com o preço dos produtos; não altere o estoque. Rejeite lista vazia ou dados inválidos com 400; para pedido válido, responda 201 com { itens, total }.",
    goalKeys: ["express", "body", "arrays", "numbers", "status"],
    starter: `app.post("/pedidos", (req, res) => {
  const { itens } = req.body;
  // Consulte produtos e calcule o total sem alterar o estoque.
  ???
});`,
    extra: "Teste mais de um item e confirme que produtos[0].estoque continua igual.",
    cases: [
      { name: "calcula total de vários itens", method: "POST", path: "/pedidos", body: { itens: [{ produtoId: 1, quantidade: 2 }, { produtoId: 2, quantidade: 1 }] }, data: { produtos: [{ id: 1, preco: 10, estoque: 5 }, { id: 2, preco: 3, estoque: 2 }] }, expectedStatus: 201, expectedBody: { itens: [{ produtoId: 1, quantidade: 2 }, { produtoId: 2, quantidade: 1 }], total: 23 }, expectedState: { produtos: [{ id: 1, preco: 10, estoque: 5 }, { id: 2, preco: 3, estoque: 2 }] } },
      { name: "rejeita produto inexistente", method: "POST", path: "/pedidos", body: { itens: [{ produtoId: 99, quantidade: 1 }] }, data: { produtos: [{ id: 1, preco: 10, estoque: 5 }] }, expectedStatus: 400, expectedBody: { erro: "Itens inválidos" } },
      { name: "rejeita quantidade zero", method: "POST", path: "/pedidos", body: { itens: [{ produtoId: 1, quantidade: 0 }] }, data: { produtos: [{ id: 1, preco: 10, estoque: 5 }] }, expectedStatus: 400, expectedBody: { erro: "Itens inválidos" } },
    ],
  },
  {
    id: "transicionar-status-pedido", category: "api", difficulty: "medio",
    title: "Validar mudança de status de um pedido", subtitle: "Estados permitidos e atualização",
    description: "Implemente PATCH /pedidos/:id/status. Permita somente pendente → pago e pago → enviado. Se pedido não existir, responda 404; transição inválida, 400; sucesso, 200 com o pedido atualizado. A lista pedidos já está disponível.",
    goalKeys: ["express", "params", "body", "conditions", "status"],
    starter: `app.patch("/pedidos/:id/status", (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  // Só aceite as transições descritas no enunciado.
  ???
});`,
    extra: "Teste também a tentativa de voltar de enviado para pago.",
    cases: [
      { name: "avança pedido pendente para pago", method: "PATCH", path: "/pedidos/1/status", body: { status: "pago" }, data: { pedidos: [{ id: 1, status: "pendente" }] }, expectedStatus: 200, expectedBody: { id: 1, status: "pago" }, expectedState: { pedidos: [{ id: 1, status: "pago" }] } },
      { name: "rejeita transição não permitida", method: "PATCH", path: "/pedidos/1/status", body: { status: "enviado" }, data: { pedidos: [{ id: 1, status: "pendente" }] }, expectedStatus: 400, expectedBody: { erro: "Transição inválida" } },
      { name: "retorna 404 para pedido ausente", method: "PATCH", path: "/pedidos/9/status", body: { status: "pago" }, data: { pedidos: [] }, expectedStatus: 404, expectedBody: { erro: "Pedido não encontrado" } },
    ],
  },
  {
    id: "ajustar-estoque-produto", category: "api", difficulty: "medio",
    title: "Ajustar o estoque de um produto", subtitle: "Parâmetros e saldo não negativo",
    description: "Crie PATCH /produtos/:id/estoque com { operacao, quantidade }. Aceite entrada ou saida e quantidade inteira positiva; a saída não pode deixar estoque negativo. Responda 404 se o produto não existir, 400 se os dados forem inválidos e 200 com o produto atualizado.",
    goalKeys: ["express", "params", "body", "numbers", "status"],
    starter: `app.patch("/produtos/:id/estoque", (req, res) => {
  const id = Number(req.params.id);
  const { operacao, quantidade } = req.body;
  // Atualize o produto somente após validar a operação.
  ???
});`,
    extra: "Teste entrada, saída que zera o saldo e saída maior que o estoque.",
    cases: [
      { name: "adiciona unidades ao estoque", method: "PATCH", path: "/produtos/1/estoque", body: { operacao: "entrada", quantidade: 3 }, data: { produtos: [{ id: 1, estoque: 2 }] }, expectedStatus: 200, expectedBody: { id: 1, estoque: 5 } },
      { name: "rejeita saída que deixaria estoque negativo", method: "PATCH", path: "/produtos/1/estoque", body: { operacao: "saida", quantidade: 3 }, data: { produtos: [{ id: 1, estoque: 2 }] }, expectedStatus: 400, expectedBody: { erro: "Ajuste inválido" } },
      { name: "retorna 404 para produto ausente", method: "PATCH", path: "/produtos/9/estoque", body: { operacao: "entrada", quantidade: 1 }, data: { produtos: [] }, expectedStatus: 404, expectedBody: { erro: "Produto não encontrado" } },
    ],
  },
  {
    id: "listar-pedidos-usuario", category: "api", difficulty: "medio",
    title: "Listar pedidos de um usuário", subtitle: "Relação por ID",
    description: "Crie GET /usuarios/:id/pedidos. Procure o usuário e devolva os pedidos cujo usuarioId corresponda ao ID. Responda 404 se o usuário não existir; para usuário existente sem pedidos, devolva [] com 200.",
    goalKeys: ["express", "params", "filter", "status"],
    starter: `app.get("/usuarios/:id/pedidos", (req, res) => {
  const id = Number(req.params.id);
  // Consulte usuarios e filtre pedidos.
  ???
});`,
    extra: "Confira que pedidos de outro usuário não apareçam na resposta.",
    cases: [
      { name: "retorna apenas pedidos do usuário solicitado", method: "GET", path: "/usuarios/1/pedidos", data: { usuarios: [{ id: 1 }, { id: 2 }], pedidos: [{ id: 5, usuarioId: 1 }, { id: 6, usuarioId: 2 }] }, expectedStatus: 200, expectedBody: [{ id: 5, usuarioId: 1 }] },
      { name: "devolve lista vazia para usuário sem pedidos", method: "GET", path: "/usuarios/2/pedidos", data: { usuarios: [{ id: 2 }], pedidos: [] }, expectedStatus: 200, expectedBody: [] },
      { name: "retorna 404 para usuário inexistente", method: "GET", path: "/usuarios/9/pedidos", data: { usuarios: [], pedidos: [] }, expectedStatus: 404, expectedBody: { erro: "Usuário não encontrado" } },
    ],
  },
  {
    id: "validar-id-middleware", category: "api", difficulty: "medio",
    title: "Validar IDs com middleware", subtitle: "Middleware de rota e next()",
    description: "Crie um middleware validarId que rejeite IDs de rota que não sejam inteiros positivos com status 400 e { erro: \"ID inválido\" }. Se o ID for válido, chame next(). Use-o em GET /itens/:id e devolva { id } com 200.",
    goalKeys: ["middleware", "params", "numbers", "status"],
    starter: `function validarId(req, res, next) {
  // Leia req.params.id, responda ou continue.
  ???
}

app.get("/itens/:id", validarId, (req, res) => {
  return res.status(200).json({ id: Number(req.params.id) });
});`,
    extra: "Teste ID decimal, zero e texto, além do ID positivo válido.",
    cases: [
      { name: "continua para a rota com ID positivo", method: "GET", path: "/itens/4", expectedStatus: 200, expectedBody: { id: 4 } },
      { name: "rejeita ID zero", method: "GET", path: "/itens/0", expectedStatus: 400, expectedBody: { erro: "ID inválido" } },
      { name: "rejeita ID que não é número inteiro", method: "GET", path: "/itens/abc", expectedStatus: 400, expectedBody: { erro: "ID inválido" } },
    ],
  },
  {
    id: "adicionar-favorito-usuario", category: "api", difficulty: "medio",
    title: "Adicionar produto aos favoritos", subtitle: "Validação de relação e duplicidade",
    description: "Implemente POST /usuarios/:id/favoritos com { produtoId }. Confirme que usuário e produto existem; não duplique o mesmo produto nos favoritos. Use usuarios, produtos e favoritos. Responda 404 para IDs inexistentes, 400 para duplicata/dado inválido e 201 com o novo favorito.",
    goalKeys: ["express", "params", "body", "arrays", "status"],
    starter: `app.post("/usuarios/:id/favoritos", (req, res) => {
  const usuarioId = Number(req.params.id);
  const { produtoId } = req.body;
  // Valide os dois recursos antes de salvar a relação.
  ???
});`,
    extra: "Teste produto já favoritado, usuário inexistente e produto inexistente.",
    cases: [
      { name: "cria favorito válido", method: "POST", path: "/usuarios/1/favoritos", body: { produtoId: 3 }, data: { usuarios: [{ id: 1 }], produtos: [{ id: 3 }], favoritos: [] }, expectedStatus: 201, expectedBody: { usuarioId: 1, produtoId: 3 }, expectedState: { favoritos: [{ usuarioId: 1, produtoId: 3 }] } },
      { name: "rejeita favorito duplicado", method: "POST", path: "/usuarios/1/favoritos", body: { produtoId: 3 }, data: { usuarios: [{ id: 1 }], produtos: [{ id: 3 }], favoritos: [{ usuarioId: 1, produtoId: 3 }] }, expectedStatus: 400, expectedBody: { erro: "Favorito já existe" } },
      { name: "retorna 404 para produto inexistente", method: "POST", path: "/usuarios/1/favoritos", body: { produtoId: 9 }, data: { usuarios: [{ id: 1 }], produtos: [], favoritos: [] }, expectedStatus: 404, expectedBody: { erro: "Usuário ou produto não encontrado" } },
    ],
  },
  {
    id: "detectar-conflitos-agenda", category: "logica", difficulty: "dificil",
    title: "Detectar conflitos de agenda", subtitle: "Intervalos e comparações",
    description: "Implemente detectarConflitos(reservas), retornando os pares de IDs cujos intervalos se sobrepõem. Cada reserva tem id, inicio e fim em minutos; intervalos que apenas se encostam não conflitam. Devolva null se um intervalo não tiver inicio < fim.",
    goalKeys: ["arrays", "objects", "conditions"],
    starter: `function detectarConflitos(reservas) {
  // Compare cada par uma única vez.
  return ???;
}`,
    extra: "Considere intervalos aninhados, que começam juntos e que apenas se encostam.",
    functions: ["detectarConflitos"],
    cases: [
      { name: "identifica sobreposição real", args: [[{ id: 1, inicio: 9, fim: 12 }, { id: 2, inicio: 11, fim: 13 }]], expected: [[1, 2]] },
      { name: "não considera horários encostados como conflito", args: [[{ id: 1, inicio: 9, fim: 10 }, { id: 2, inicio: 10, fim: 11 }]], expected: [] },
      { name: "rejeita intervalo invertido", args: [[{ id: 1, inicio: 12, fim: 9 }]], expected: null },
    ],
  },
  {
    id: "consolidar-itens-carrinho", category: "logica", difficulty: "dificil",
    title: "Consolidar itens repetidos do carrinho", subtitle: "Agrupamento sem perder ordem",
    description: "Implemente consolidarCarrinho(itens). Una linhas com o mesmo produtoId, some quantidades e mantenha o preco da primeira ocorrência; preserve a ordem da primeira aparição. Devolva null se quantidades forem inválidas ou se preços do mesmo produto divergirem.",
    goalKeys: ["arrays", "objects", "conditions", "reduce"],
    starter: `function consolidarCarrinho(itens) {
  // Retorne um novo array sem modificar itens.
  return ???;
}`,
    extra: "Teste três linhas do mesmo produto e confirme que a lista original não muda.",
    functions: ["consolidarCarrinho"],
    cases: [
      { name: "agrupa produto repetido e mantém ordem", args: [[{ produtoId: 2, quantidade: 1, preco: 5 }, { produtoId: 1, quantidade: 2, preco: 3 }, { produtoId: 2, quantidade: 3, preco: 5 }]], expected: [{ produtoId: 2, quantidade: 4, preco: 5 }, { produtoId: 1, quantidade: 2, preco: 3 }] },
      { name: "aceita carrinho vazio", args: [[]], expected: [] },
      { name: "rejeita preços divergentes para o mesmo produto", args: [[{ produtoId: 1, quantidade: 1, preco: 5 }, { produtoId: 1, quantidade: 1, preco: 6 }]], expected: null },
    ],
  },
  {
    id: "agrupar-vendas-por-cliente", category: "logica", difficulty: "dificil",
    title: "Agrupar vendas por cliente", subtitle: "Acumulador e regra de meta",
    description: "Implemente resumirVendas(vendas, meta). Devolva um resumo por cliente com quantidade de vendas, total vendido e atingiuMeta (total >= meta), mantendo a ordem da primeira ocorrência. Rejeite valores negativos ou meta não positiva com null.",
    goalKeys: ["arrays", "objects", "reduce", "conditions"],
    starter: `function resumirVendas(vendas, meta) {
  // Agrupe por clienteId e calcule os totais.
  return ???;
}`,
    extra: "Teste cliente com duas vendas, cliente na meta exata e lista vazia.",
    functions: ["resumirVendas"],
    cases: [
      { name: "agrupa vendas e verifica meta", args: [[{ clienteId: 1, valor: 10 }, { clienteId: 2, valor: 5 }, { clienteId: 1, valor: 5 }], 15], expected: [{ clienteId: 1, quantidade: 2, total: 15, atingiuMeta: true }, { clienteId: 2, quantidade: 1, total: 5, atingiuMeta: false }] },
      { name: "retorna lista vazia sem vendas", args: [[], 10], expected: [] },
      { name: "rejeita meta zero", args: [[], 0], expected: null },
    ],
  },
  {
    id: "distribuir-estoque-entre-pedidos", category: "logica", difficulty: "dificil",
    title: "Distribuir estoque entre pedidos", subtitle: "Prioridade, empates e alocação integral",
    description: "Implemente distribuirEstoque(pedidos, estoque). Atenda pedidos por prioridade numérica crescente; empate mantém a ordem recebida. Só atenda um pedido por inteiro se houver saldo, sem saldo negativo. Devolva { atendidos, recusados, estoqueRestante } sem alterar a entrada.",
    goalKeys: ["arrays", "objects", "sort", "mutation"],
    starter: `function distribuirEstoque(pedidos, estoque) {
  // Cada pedido tem id, quantidade e prioridade.
  return ???;
}`,
    extra: "Teste prioridades empatadas e pedido maior que o estoque restante.",
    functions: ["distribuirEstoque"],
    cases: [
      { name: "atende por prioridade sem dividir pedidos", args: [[{ id: 1, quantidade: 3, prioridade: 2 }, { id: 2, quantidade: 2, prioridade: 1 }, { id: 3, quantidade: 1, prioridade: 1 }], 3], expected: { atendidos: [2, 3], recusados: [1], estoqueRestante: 0 } },
      { name: "recusa pedido quando estoque é insuficiente", args: [[{ id: 1, quantidade: 4, prioridade: 1 }], 3], expected: { atendidos: [], recusados: [1], estoqueRestante: 3 } },
      { name: "rejeita estoque negativo", args: [[], -1], expected: null },
    ],
  },
  {
    id: "ordenar-rotas-estaticas-dinamicas", category: "api", difficulty: "dificil",
    title: "Organizar rotas estáticas e dinâmicas", subtitle: "Correspondência e ordem das rotas",
    description: "Organize as rotas para que GET /produtos/ativos seja registrada antes de GET /produtos/:id. A rota estática deve devolver { ativos: true }; a dinâmica deve devolver o ID numérico e responder 400 para ID inválido. A ordem importa para que \"ativos\" não seja capturado como ID.",
    goalKeys: ["express", "params", "conditions"],
    starter: `// A rota dinâmica está antes da estática; reorganize o registro.
app.get("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ erro: "ID inválido" });
  }
  return res.status(200).json({ id });
});

app.get("/produtos/ativos", (req, res) => {
  return res.status(200).json(???);
});`,
    extra: "Inverta temporariamente a ordem das rotas e observe o que acontece com /produtos/ativos.",
    cases: [
      { name: "atende primeiro a rota estática", method: "GET", path: "/produtos/ativos", expectedStatus: 200, expectedBody: { ativos: true } },
      { name: "atende a rota dinâmica por ID", method: "GET", path: "/produtos/12", expectedStatus: 200, expectedBody: { id: 12 } },
      { name: "rejeita ID dinâmico inválido", method: "GET", path: "/produtos/abc", expectedStatus: 400, expectedBody: { erro: "ID inválido" } },
    ],
  },
  {
    id: "listar-produtos-com-filtros-combinados", category: "api", difficulty: "dificil",
    title: "Listar produtos com filtros combinados", subtitle: "Filtro, ordenação e paginação",
    description: "Crie GET /produtos aceitando busca q, categoria, precoMax, ordem=preco e pagina/limite. Combine filtros, ordene por preço crescente e pagine; defaults: pagina 1 e limite 10. precoMax deve ser não negativo e página/limite inteiros positivos; entradas inválidas retornam 400 { erro: \"Filtros inválidos\" }.",
    goalKeys: ["express", "query", "filter", "sorting", "status"],
    starter: `app.get("/produtos", (req, res) => {
  // Use o array produtos fornecido pelo cenário.
  // Filtre, ordene, pagine e responda { resultados, pagina, limite }.
  ???
});`,
    extra: "Combine busca e categoria e teste paginação sobre os resultados já filtrados.",
    cases: [
      { name: "combina categoria e ordena por preço", method: "GET", path: "/produtos", query: { categoria: "livro", ordem: "preco" }, data: { produtos: [{ id: 1, nome: "Z", categoria: "livro", preco: 20 }, { id: 2, nome: "A", categoria: "livro", preco: 10 }, { id: 3, nome: "B", categoria: "jogo", preco: 5 }] }, expectedStatus: 200, expectedBody: { resultados: [{ id: 2, nome: "A", categoria: "livro", preco: 10 }, { id: 1, nome: "Z", categoria: "livro", preco: 20 }], pagina: 1, limite: 10 } },
      { name: "aplica busca e preço máximo", method: "GET", path: "/produtos", query: { q: "caneta", precoMax: "5" }, data: { produtos: [{ id: 1, nome: "Caneta azul", categoria: "papelaria", preco: 3 }, { id: 2, nome: "Caneta luxo", categoria: "papelaria", preco: 8 }] }, expectedStatus: 200, expectedBody: { resultados: [{ id: 1, nome: "Caneta azul", categoria: "papelaria", preco: 3 }], pagina: 1, limite: 10 } },
      { name: "rejeita preço máximo inválido", method: "GET", path: "/produtos", query: { precoMax: "-1" }, data: { produtos: [] }, expectedStatus: 400, expectedBody: { erro: "Filtros inválidos" } },
    ],
  },
  {
    id: "middleware-rota-nao-encontrada", category: "api", difficulty: "dificil",
    title: "Criar middleware para rotas não encontradas", subtitle: "Fluxo depois das rotas",
    description: "Registre um middleware final que responda 404 com { erro: \"Rota não encontrada\" } quando nenhuma rota anterior atender à requisição. Não intercepte a rota GET /status, que deve continuar respondendo { ok: true }.",
    goalKeys: ["middleware", "express", "status"],
    starter: `app.get("/status", (req, res) => {
  return res.status(200).json({ ok: true });
});

// Registre o middleware final depois das rotas.
app.use((req, res, next) => {
  ???
});`,
    extra: "Teste um caminho existente e outro não registrado.",
    cases: [
      { name: "preserva rota existente", method: "GET", path: "/status", expectedStatus: 200, expectedBody: { ok: true } },
      { name: "responde 404 para rota ausente", method: "GET", path: "/nao-existe", expectedStatus: 404, expectedBody: { erro: "Rota não encontrada" } },
      { name: "não encerra sem resposta em rota ausente", method: "GET", path: "/outra", expectedStatus: 404, expectedBody: { erro: "Rota não encontrada" } },
    ],
  },
  {
    id: "middleware-tratamento-erros", category: "api", difficulty: "dificil",
    title: "Tratar erros com middleware do Express", subtitle: "next(error) e resposta centralizada",
    description: "Crie GET /falha que encaminhe um erro com a mensagem \"Falha de teste\" usando next(erro). Depois registre um middleware de erro do Express e responda 500 com { erro: err.message }. GET /status continua retornando 200.",
    goalKeys: ["express", "middleware", "errors", "status"],
    starter: `app.get("/falha", (req, res, next) => {
  next(new Error("Falha de teste"));
});

app.get("/status", (req, res) => {
  return res.status(200).json({ ok: true });
});

app.use((err, req, res, next) => {
  // Centralize a resposta de erro.
  ???
});`,
    extra: "Confirme que a falha passa pelo middleware de erro e que /status não é afetada.",
    cases: [
      { name: "converte erro encaminhado em resposta 500", method: "GET", path: "/falha", expectedStatus: 500, expectedBody: { erro: "Falha de teste" } },
      { name: "mantém rota normal com status 200", method: "GET", path: "/status", expectedStatus: 200, expectedBody: { ok: true } },
      { name: "responde ao erro sem deixar a requisição pendente", method: "GET", path: "/falha", expectedStatus: 500, expectedBody: { erro: "Falha de teste" } },
    ],
  },
  {
    id: "middleware-chave-acesso", category: "api", difficulty: "dificil",
    title: "Proteger uma rota com uma chave no cabeçalho", subtitle: "Middleware e cabeçalhos",
    description: "Crie um middleware que permita GET /relatorio somente quando req.headers[\"x-chave\"] for \"estudo-123\". Caso contrário, responda 401 com { erro: \"Acesso não autorizado\" }. Quando autorizado, chame next() para a rota retornar { dados: \"relatorio\" }.",
    goalKeys: ["middleware", "express", "conditions", "status"],
    starter: `function verificarChave(req, res, next) {
  // Confira o cabeçalho x-chave.
  ???
}

app.get("/relatorio", verificarChave, (req, res) => {
  return res.status(200).json({ dados: "relatorio" });
});`,
    extra: "Teste cabeçalho ausente, chave incorreta e chave correta.",
    cases: [
      { name: "autoriza chave correta", method: "GET", path: "/relatorio", headers: { "x-chave": "estudo-123" }, expectedStatus: 200, expectedBody: { dados: "relatorio" } },
      { name: "rejeita chave incorreta", method: "GET", path: "/relatorio", headers: { "x-chave": "errada" }, expectedStatus: 401, expectedBody: { erro: "Acesso não autorizado" } },
      { name: "rejeita cabeçalho ausente", method: "GET", path: "/relatorio", expectedStatus: 401, expectedBody: { erro: "Acesso não autorizado" } },
    ],
  },
  {
    id: "adicionar-item-a-pedido", category: "api", difficulty: "dificil",
    title: "Adicionar item a um pedido existente", subtitle: "Validação cruzada e recálculo",
    description: "Implemente POST /pedidos/:id/itens. Valide pedido, produto e quantidade inteira positiva. Se o produto já estiver no pedido, some a quantidade; depois recalcule total. Não altere o estoque. Retorne 404 para pedido/produto ausente, 400 para entrada inválida e 200 com o pedido atualizado.",
    goalKeys: ["express", "params", "body", "arrays", "mutation"],
    starter: `app.post("/pedidos/:id/itens", (req, res) => {
  const id = Number(req.params.id);
  const { produtoId, quantidade } = req.body;
  // Atualize pedido e total somente após validar tudo.
  ???
});`,
    extra: "Teste adicionar novamente o mesmo produto e adicionar um produto novo.",
    cases: [
      { name: "soma quantidade do item já existente e recalcula total", method: "POST", path: "/pedidos/1/itens", body: { produtoId: 2, quantidade: 1 }, data: { pedidos: [{ id: 1, itens: [{ produtoId: 2, quantidade: 2, preco: 5 }], total: 10 }], produtos: [{ id: 2, preco: 5, estoque: 8 }] }, expectedStatus: 200, expectedBody: { id: 1, itens: [{ produtoId: 2, quantidade: 3, preco: 5 }], total: 15 } },
      { name: "rejeita quantidade inválida", method: "POST", path: "/pedidos/1/itens", body: { produtoId: 2, quantidade: 0 }, data: { pedidos: [{ id: 1, itens: [], total: 0 }], produtos: [{ id: 2, preco: 5, estoque: 8 }] }, expectedStatus: 400, expectedBody: { erro: "Item inválido" } },
      { name: "retorna 404 para pedido ausente", method: "POST", path: "/pedidos/9/itens", body: { produtoId: 2, quantidade: 1 }, data: { pedidos: [], produtos: [{ id: 2, preco: 5, estoque: 8 }] }, expectedStatus: 404, expectedBody: { erro: "Pedido ou produto não encontrado" } },
    ],
  },
  {
    id: "impedir-remocao-produto-com-pedido-ativo", category: "api", difficulty: "dificil",
    title: "Impedir remoção de produto ligado a pedido ativo", subtitle: "Dependências antes da exclusão",
    description: "Crie DELETE /produtos/:id. Retorne 404 se o produto não existir; recuse com 400 e { erro: \"Produto em pedido ativo\" } quando houver pedido pendente ou pago contendo o produto. Se só houver pedidos enviados/cancelados, remova o produto e responda 204 sem corpo.",
    goalKeys: ["express", "params", "arrays", "conditions", "status"],
    starter: `app.delete("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  // Verifique o produto e os pedidos antes de remover.
  ???
});`,
    extra: "Teste produto ligado a pedido cancelado e produto ligado a pedido pendente.",
    cases: [
      { name: "bloqueia produto em pedido pago", method: "DELETE", path: "/produtos/1", data: { produtos: [{ id: 1 }], pedidos: [{ status: "pago", itens: [{ produtoId: 1 }] }] }, expectedStatus: 400, expectedBody: { erro: "Produto em pedido ativo" } },
      { name: "remove produto sem pedido ativo", method: "DELETE", path: "/produtos/1", data: { produtos: [{ id: 1 }], pedidos: [{ status: "cancelado", itens: [{ produtoId: 1 }] }] }, expectedStatus: 204, expectedEmptyBody: true, expectedState: { produtos: [] } },
      { name: "retorna 404 para produto ausente", method: "DELETE", path: "/produtos/9", data: { produtos: [], pedidos: [] }, expectedStatus: 404, expectedBody: { erro: "Produto não encontrado" } },
    ],
  },
  {
    id: "cancelar-pedido-restaurando-estoque", category: "api", difficulty: "dificil",
    title: "Cancelar pedido e restaurar estoque", subtitle: "Estado permitido e atualização única",
    description: "Implemente PATCH /pedidos/:id/cancelar. Só cancele pedidos pendentes. Restaure ao estoque a quantidade de cada item, mude status para cancelado e responda 200 com o pedido. Pedido ausente retorna 404; status não permitido retorna 400 sem alterar pedido nem estoque.",
    goalKeys: ["express", "params", "arrays", "conditions", "mutation"],
    starter: `app.patch("/pedidos/:id/cancelar", (req, res) => {
  const id = Number(req.params.id);
  // Valide o estado antes de restaurar o estoque.
  ???
});`,
    extra: "Uma segunda tentativa de cancelamento não pode devolver o estoque novamente.",
    cases: [
      { name: "cancela pedido pendente e restaura quantidades", method: "PATCH", path: "/pedidos/1/cancelar", data: { pedidos: [{ id: 1, status: "pendente", itens: [{ produtoId: 2, quantidade: 3 }] }], produtos: [{ id: 2, estoque: 4 }] }, expectedStatus: 200, expectedBody: { id: 1, status: "cancelado", itens: [{ produtoId: 2, quantidade: 3 }] }, expectedState: { pedidos: [{ id: 1, status: "cancelado", itens: [{ produtoId: 2, quantidade: 3 }] }], produtos: [{ id: 2, estoque: 7 }] } },
      { name: "não altera estoque ao cancelar status não permitido", method: "PATCH", path: "/pedidos/1/cancelar", data: { pedidos: [{ id: 1, status: "enviado", itens: [{ produtoId: 2, quantidade: 3 }] }], produtos: [{ id: 2, estoque: 4 }] }, expectedStatus: 400, expectedBody: { erro: "Pedido não pode ser cancelado" }, expectedState: { produtos: [{ id: 2, estoque: 4 }] } },
      { name: "retorna 404 para pedido inexistente", method: "PATCH", path: "/pedidos/9/cancelar", data: { pedidos: [], produtos: [] }, expectedStatus: 404, expectedBody: { erro: "Pedido não encontrado" } },
    ],
  },
  {
    id: "finalizar-compra-estoque-atomico", category: "api", difficulty: "dificil",
    title: "Finalizar compra sem alterações parciais", subtitle: "Validar tudo antes de atualizar",
    description: "Crie POST /compras com itens { produtoId, quantidade }. Primeiro valide todos os produtos e estoques. Se qualquer item for inválido ou insuficiente, responda 400 sem criar pedido nem alterar estoque. Se todos puderem ser atendidos, baixe as quantidades e responda 201 com { itens, total }.",
    goalKeys: ["express", "body", "arrays", "mutation", "status"],
    starter: `app.post("/compras", (req, res) => {
  const { itens } = req.body;
  // Faça uma validação completa antes de alterar produtos.
  ???
});`,
    extra: "No teste de falha, confira que nenhum produto teve o estoque reduzido.",
    cases: [
      { name: "finaliza compra válida e reduz estoque", method: "POST", path: "/compras", body: { itens: [{ produtoId: 1, quantidade: 2 }, { produtoId: 2, quantidade: 1 }] }, data: { produtos: [{ id: 1, preco: 4, estoque: 3 }, { id: 2, preco: 5, estoque: 2 }] }, expectedStatus: 201, expectedBody: { itens: [{ produtoId: 1, quantidade: 2 }, { produtoId: 2, quantidade: 1 }], total: 13 }, expectedState: { produtos: [{ id: 1, preco: 4, estoque: 1 }, { id: 2, preco: 5, estoque: 1 }] } },
      { name: "não altera nenhum estoque se um item falhar", method: "POST", path: "/compras", body: { itens: [{ produtoId: 1, quantidade: 1 }, { produtoId: 2, quantidade: 5 }] }, data: { produtos: [{ id: 1, preco: 4, estoque: 3 }, { id: 2, preco: 5, estoque: 2 }] }, expectedStatus: 400, expectedBody: { erro: "Estoque insuficiente ou item inválido" }, expectedState: { produtos: [{ id: 1, preco: 4, estoque: 3 }, { id: 2, preco: 5, estoque: 2 }] } },
      { name: "rejeita carrinho vazio", method: "POST", path: "/compras", body: { itens: [] }, data: { produtos: [] }, expectedStatus: 400, expectedBody: { erro: "Estoque insuficiente ou item inválido" } },
    ],
  },
];

const expandedChallengeStatements = {
  "totalizar-itens-pedido": `Uma loja virtual está montando o resumo de um pedido antes de mostrar o valor ao cliente. Cada produto escolhido traz um preço e a quantidade comprada, então o total precisa considerar todos os subtotais, não apenas somar os preços unitários.

Implemente totalizarPedido(itens) para devolver o valor do pedido. Uma lista sem itens deve resultar em zero. Se algum preço ou quantidade não for um número finito e não negativo, devolva null; não calcule um total parcial.`,
  "classificar-resultado": `Uma plataforma de cursos precisa informar o resultado de uma avaliação com base na nota final do aluno. A escala vai de 0 a 100: abaixo de 50 é reprovação, de 50 até 69 é recuperação e a partir de 70 é aprovação.

Implemente classificarNota(nota) para devolver exatamente a classificação correspondente. Notas decimais, valores fora da escala e valores que não sejam números válidos devem ser rejeitados com null. Confira com atenção os limites entre as faixas.`,
  "converter-duracao": `Um aplicativo de mídia recebe a duração de um áudio em segundos, mas precisa exibi-la separada em minutos e segundos restantes. Por exemplo, uma duração pode ultrapassar vários minutos ou ser menor que um minuto.

Implemente converterDuracao(segundos) e devolva um objeto com as propriedades minutos e segundos. Aceite somente inteiros não negativos; para entrada inválida, devolva null. O valor da propriedade segundos deve representar apenas o restante depois de contar os minutos completos.`,
  "contar-ocorrencias": `Uma equipe está analisando respostas registradas em uma lista e precisa saber quantas vezes uma resposta específica apareceu. A comparação deve ser exata: o número 2 e o texto "2" são valores diferentes.

Implemente contarOcorrencias(lista, valor) para devolver a quantidade de correspondências. Se o valor não aparecer ou a lista estiver vazia, o resultado é zero. Se lista não for um array, devolva null.`,
  "menor-valor-lista": `Um relatório de medições precisa destacar o menor valor encontrado sem reorganizar os dados recebidos, pois outra parte do programa ainda depende da ordem original.

Implemente menorValor(lista) para devolver o menor número finito. Considere valores negativos e listas com um único elemento. Se a lista estiver vazia, não for um array ou contiver um valor que não seja número finito, devolva null; a lista recebida deve manter sua ordem.`,
  "separar-pares-impares": `Um exercício de análise numérica precisa dividir uma sequência em dois grupos para que cada grupo possa ser processado separadamente. A ordem em que os valores foram recebidos deve ser mantida dentro de cada grupo.

Implemente separarNumeros(lista) e devolva um objeto com os arrays pares e impares. Considere zero como par e trate números negativos normalmente. Se a entrada não for um array de inteiros, devolva null.`,
  "gerar-iniciais": `Um sistema de inscrições quer criar uma identificação curta a partir do nome completo de cada participante. Nomes podem ter espaços extras no começo, no fim ou entre as palavras, e a identificação deve continuar legível.

Implemente gerarIniciais(nome) para devolver a primeira letra de cada palavra em maiúsculas, separadas por ponto. Texto vazio ou composto apenas por espaços deve resultar em uma string vazia; valores que não sejam texto devem resultar em null.`,
  "consolidar-estoque-depositos": `Uma loja mantém o estoque de cada produto em depósitos diferentes. Antes de exibir o saldo geral, precisa combinar os registros que têm o mesmo código, sem perder produtos que aparecem em apenas um depósito.

Implemente consolidarEstoque(depositos), recebendo uma lista de depósitos, cada qual com itens que contêm codigo e quantidade. Devolva um array com um registro por código e a quantidade total, na ordem em que cada código apareceu pela primeira vez. Código vazio ou quantidade inválida deve tornar a operação inválida e resultar em null.`,
  "contar-votos-por-opcao": `Uma pesquisa permite escolher entre um conjunto definido de opções. Ao encerrar a votação, o sistema precisa apresentar a contagem de cada opção, inclusive daquelas que não receberam nenhum voto.

Implemente contarVotos(votos, opcoes) para devolver um objeto cujas chaves são as opções permitidas e cujos valores são suas contagens. Se um voto não pertencer às opções cadastradas, devolva null em vez de ignorá-lo.`,
  "ordenar-ranking-participantes": `Um torneio precisa publicar a classificação dos participantes. O primeiro critério é o número de vitórias; quando houver empate, vence a posição quem tiver mais pontos. Se os dois critérios também empatarem, a ordem de inscrição deve ser preservada.

Implemente ordenarRanking(participantes) e devolva uma nova lista ordenada, sem reordenar o array recebido. Cada participante precisa ter nome válido e valores inteiros não negativos para vitorias e pontos; caso contrário, devolva null.`,
  "calcular-fatura-com-descontos": `Uma loja está fechando a fatura de um carrinho. O subtotal é formado pelo preço de cada item multiplicado pela quantidade; compras a partir de R$ 100 recebem 10% de desconto, e o frete é somado depois desse desconto.

Implemente calcularFatura(itens, frete) para devolver { subtotal, desconto, total }, com valores arredondados a duas casas decimais. O desconto só vale quando o subtotal alcança o limite, inclusive. Preços, quantidades e frete precisam ser números finitos não negativos; caso contrário, devolva null.`,
  "encontrar-horarios-comuns": `Duas pessoas estão tentando marcar uma reunião e cada uma informou os horários em que está disponível. O organizador precisa encontrar as opções que servem para ambas, sem repetir o mesmo horário na sugestão final.

Implemente encontrarHorariosComuns(listaA, listaB). Considere apenas horários presentes nas duas listas, preserve a ordem em que aparecem na primeira lista e mantenha cada horário uma única vez. Se alguma entrada não for um array de textos, devolva null.`,
  "identificar-numeros-ausentes": `Um sistema recebeu parte dos números de uma sequência numerada e precisa apontar quais registros estão faltando dentro de um intervalo informado. O intervalo inclui tanto o valor inicial quanto o final.

Implemente identificarAusentes(lista, inicio, fim) para devolver em ordem crescente os inteiros do intervalo que não aparecem na lista. O início e o fim devem ser inteiros, e início não pode ser maior que fim; se os limites forem inválidos, devolva null.`,
  "validar-reserva-em-lote": `Um espaço de eventos recebeu várias solicitações de reserva e precisa decidir se consegue aceitar o lote inteiro. A capacidade representa o número máximo de lugares disponíveis; aceitar só parte das reservas não é permitido neste exercício.

Implemente validarReservas(reservas, capacidade) para devolver true apenas quando a capacidade for válida, todas as quantidades forem inteiros positivos e a soma couber no espaço. Devolva false se alguma reserva for inválida ou se o total ultrapassar a capacidade.`,
  "calcular-pontos-fidelidade": `Uma loja mantém um saldo de pontos para cada cliente. Em uma operação, o cliente pode receber pontos por uma compra e resgatar pontos acumulados, mas o sistema não pode permitir saldo negativo.

Implemente atualizarPontos(saldo, ganhos, resgate) para devolver o saldo final após a operação. Os três valores devem ser inteiros não negativos, e o resgate não pode superar o saldo disponível somado aos novos pontos. Retorne null se qualquer regra for violada.`,
  "saudacao-por-horario": `Um serviço de atendimento quer exibir uma saudação adequada ao horário local enviado pelo cliente. A pessoa consulta a API passando a hora na URL, por exemplo /saudacao?hora=9, e espera receber uma resposta JSON.

Implemente GET /saudacao. Horas de 5 a 11 correspondem a "bom dia", de 12 a 17 a "boa tarde" e de 18 até 4 a "boa noite". Aceite somente um inteiro entre 0 e 23; quando o parâmetro estiver ausente ou inválido, responda 400 com a mensagem de erro definida no desafio.`,
  "buscar-tarefas-por-texto": `Uma lista de tarefas ficou grande e a pessoa usuária quer localizar uma atividade digitando parte do título. A busca deve funcionar mesmo que o texto digitado tenha espaços nas pontas ou letras em maiúsculas diferentes das usadas no título.

Implemente GET /tarefas/busca usando o parâmetro q. Retorne com status 200 as tarefas cujos títulos contêm o texto procurado, sem alterar a lista original. Busca ausente ou vazia deve receber status 400; uma busca válida sem correspondências deve retornar uma lista vazia.`,
  "paginar-listagem-tarefas": `Quando há muitas tarefas, devolver todas de uma vez dificulta a navegação. A API deve permitir que a tela peça uma página específica e escolha quantos registros quer receber por página.

Implemente GET /tarefas com os parâmetros pagina e limite. Se não forem informados, use página 1 e limite 2. A resposta precisa trazer pagina, limite e resultados; página e limite devem ser inteiros positivos. Parâmetros inválidos devem gerar status 400, e uma página além do fim deve retornar resultados vazios sem erro.`,
  "cadastrar-usuario-email-unico": `Uma plataforma precisa cadastrar uma conta nova e usar o e-mail como identificador de contato. Antes de incluir o registro, a API deve conferir os campos e impedir que a mesma pessoa seja cadastrada novamente com diferenças apenas de letras maiúsculas e minúsculas.

Implemente POST /usuarios com nome e email no corpo da requisição. Os dois campos devem ser textos com conteúdo; o e-mail deve ser único após normalização. Rejeite dados inválidos ou duplicados com status 400. Para o cadastro aceito, guarde e devolva o usuário criado com status 201.`,
  "criar-pedido-com-itens": `Uma loja recebeu uma solicitação de compra com vários produtos. Antes de registrar o pedido, precisa confirmar que todos os produtos existem e que cada linha tem uma quantidade válida; o valor total deve ser calculado usando os preços cadastrados.

Implemente POST /pedidos com uma lista de itens contendo produtoId e quantidade. Aceite somente listas não vazias, com produtos existentes e quantidades inteiras positivas. Responda 400 se algum item falhar na validação; se todo o pedido for válido, responda 201 com os itens e o total. Este exercício não deve alterar o estoque.`,
  "transicionar-status-pedido": `Um pedido percorre etapas de atendimento e não pode pular estados livremente. Neste fluxo, um pedido pendente pode passar a pago, e um pedido pago pode passar a enviado; qualquer outra mudança não é permitida.

Implemente PATCH /pedidos/:id/status. Procure o pedido pelo ID e valide a transição antes de alterar seu estado. Pedido inexistente deve resultar em 404; transição não permitida, em 400; uma mudança válida deve retornar o pedido atualizado com status 200.`,
  "ajustar-estoque-produto": `A equipe de estoque precisa registrar entradas e saídas de unidades de um produto. A operação deve ser explícita, e uma retirada não pode fazer o saldo ficar negativo.

Implemente PATCH /produtos/:id/estoque com operacao e quantidade. Aceite apenas entrada ou saida e uma quantidade inteira positiva. Responda 404 quando o produto não existir, 400 para operação ou quantidade inválida e 200 com o produto atualizado quando a alteração for permitida.`,
  "listar-pedidos-usuario": `Uma área da conta permite consultar o histórico de compras da pessoa conectada. Os pedidos estão em uma lista compartilhada, então a API deve retornar somente os que pertencem ao usuário solicitado.

Implemente GET /usuarios/:id/pedidos. Primeiro confirme que o usuário existe; se não existir, responda 404. Para um usuário válido, devolva com status 200 a lista dos pedidos associados a ele, que pode ser vazia. Não inclua pedidos de outras pessoas.`,
  "validar-id-middleware": `Várias rotas da aplicação recebem um identificador pela URL e precisam rejeitar valores que não representem IDs positivos inteiros. Para evitar repetir essa verificação em cada rota, a equipe quer usar um middleware reutilizável.

Implemente validarId e conecte-o a GET /itens/:id. ID inválido deve receber status 400 e uma resposta JSON de erro; ID válido deve seguir para a rota por meio do fluxo normal do Express, que retorna o ID numérico com status 200.`,
  "adicionar-favorito-usuario": `Uma pessoa usuária pode salvar produtos em uma lista de favoritos. A API precisa garantir que tanto a pessoa quanto o produto existam e que o mesmo produto não seja adicionado duas vezes à lista daquela pessoa.

Implemente POST /usuarios/:id/favoritos com produtoId no corpo. Se usuário ou produto não existir, responda 404; se os dados forem inválidos ou a relação já existir, responda 400. Caso contrário, registre e devolva a relação criada com status 201.`,
  "detectar-conflitos-agenda": `Uma agenda recebe reservas descritas por um horário de início e um de término, medidos em minutos. Antes de confirmar os compromissos, o sistema precisa identificar todos os pares de reservas que ocupam algum intervalo de tempo em comum.

Implemente detectarConflitos(reservas) para devolver os pares de IDs em conflito, comparando cada par uma única vez. Reservas que apenas terminam no instante em que outra começa não se sobrepõem. Cada intervalo precisa ter início menor que fim; caso contrário, devolva null.`,
  "consolidar-itens-carrinho": `No carrinho de uma loja, o mesmo produto pode aparecer em várias linhas porque foi adicionado em momentos diferentes. Antes de fechar o pedido, a aplicação precisa apresentar uma linha por produto, com a quantidade combinada.

Implemente consolidarCarrinho(itens), preservando a ordem da primeira aparição de cada produto e mantendo o preço consistente. O resultado deve ser uma nova lista e não pode modificar o carrinho recebido. Quantidade inválida ou preços diferentes para o mesmo produto tornam a entrada inválida e devem resultar em null.`,
  "agrupar-vendas-por-cliente": `Uma equipe comercial quer fechar o relatório do mês agrupando as vendas por cliente. Para cada pessoa, o relatório precisa mostrar quantas compras foram registradas, o valor acumulado e se a meta definida foi alcançada.

Implemente resumirVendas(vendas, meta), preservando a ordem da primeira aparição de cada cliente. A meta é atingida quando o total vendido for igual ou maior que ela. Valores de venda não podem ser negativos e a meta deve ser positiva; entrada inválida deve resultar em null.`,
  "distribuir-estoque-entre-pedidos": `Um depósito tem uma quantidade limitada de unidades e precisa decidir quais pedidos consegue atender. Pedidos com menor número de prioridade vêm primeiro; em caso de empate, a ordem recebida deve decidir. Um pedido precisa ser atendido por inteiro ou recusado.

Implemente distribuirEstoque(pedidos, estoque) para devolver os IDs atendidos e recusados, além do estoque restante. Nunca deixe o saldo negativo e não altere os pedidos de entrada. Estoque ou dados inválidos devem resultar em null.`,
  "ordenar-rotas-estaticas-dinamicas": `Uma API de produtos terá uma rota especial para consultar produtos ativos e outra rota que recebe um ID, como /produtos/12. Se a rota com parâmetro for registrada primeiro, o texto "ativos" pode ser tratado como se fosse um identificador.

Organize os registros para que GET /produtos/ativos seja atendida corretamente e GET /produtos/:id continue funcionando. A rota dinâmica deve validar um ID inteiro positivo; IDs inválidos recebem 400. A rota estática responde com o indicador de produtos ativos.`,
  "listar-produtos-com-filtros-combinados": `Uma página de catálogo precisa permitir que a pessoa refine os resultados por texto, categoria e preço máximo, depois escolha uma ordem e navegue pelas páginas. Esses critérios podem ser usados ao mesmo tempo, então a resposta precisa refletir a combinação deles.

Implemente GET /produtos com q, categoria, precoMax, ordem, pagina e limite. A busca deve considerar o nome; ordem=preco organiza do menor para o maior; pagina e limite selecionam um trecho dos resultados já filtrados. Use os padrões indicados no desafio e responda 400 quando preço, página ou limite forem inválidos.`,
  "middleware-rota-nao-encontrada": `Quando um cliente chama um caminho que a API não oferece, a aplicação não deve deixar o pedido sem resposta nem devolver uma mensagem genérica do servidor. A equipe quer uma resposta 404 com o mesmo formato para qualquer rota desconhecida.

Mantenha GET /status funcionando e registre um middleware final que trate os pedidos que não corresponderam às rotas anteriores. Um caminho desconhecido deve receber status 404 e o JSON de erro especificado no desafio; o middleware não pode interceptar uma rota válida.`,
  "middleware-tratamento-erros": `Durante o processamento de uma requisição, uma rota pode encontrar uma falha que não consegue resolver localmente. Em vez de montar respostas diferentes em cada rota, a API deve encaminhar a falha para um middleware centralizado.

Implemente GET /falha para encaminhar o erro de teste pelo mecanismo do Express e registre um middleware de erro que devolva status 500 com a mensagem recebida. A rota GET /status deve continuar respondendo normalmente com status 200.`,
  "middleware-chave-acesso": `Um relatório interno não deve ser acessível por qualquer requisição. Para este exercício, o acesso depende de uma chave enviada no cabeçalho HTTP x-chave.

Crie um middleware para proteger GET /relatorio. Com o valor esperado, a requisição deve continuar e receber o relatório com status 200. Se o cabeçalho estiver ausente ou tiver outro valor, encerre o fluxo com status 401 e uma resposta JSON de acesso não autorizado.`,
  "adicionar-item-a-pedido": `Um pedido já foi criado, mas a pessoa ainda precisa acrescentar um produto antes de finalizar. A API deve conferir se o pedido e o produto existem, atualizar a quantidade correta e manter o total do pedido coerente com seus itens.

Implemente POST /pedidos/:id/itens com produtoId e quantidade. Se o produto já estiver no pedido, some a quantidade; caso contrário, inclua uma nova linha. Recalcule o total, mas não altere o estoque. IDs ausentes devem resultar em 404 e dados inválidos em 400.`,
  "impedir-remocao-produto-com-pedido-ativo": `Antes de excluir um produto do catálogo, a loja precisa garantir que ele não faça parte de um pedido ainda em andamento. Excluir esse registro enquanto um pedido está pendente ou pago deixaria o pedido sem referência válida.

Implemente DELETE /produtos/:id. Se o produto estiver ligado a pedido pendente ou pago, recuse a exclusão com status 400. Pedidos enviados ou cancelados não bloqueiam a operação; nesse caso, remova o produto e responda 204 sem corpo. Produto inexistente deve resultar em 404.`,
  "cancelar-pedido-restaurando-estoque": `Um pedido ainda pendente pode ser cancelado pelo atendimento. Como as unidades foram reservadas quando o pedido foi criado, o cancelamento precisa devolvê-las ao estoque; repetir a operação não pode devolver as mesmas unidades novamente.

Implemente PATCH /pedidos/:id/cancelar. Só aceite pedidos pendentes. Em caso de sucesso, atualize o status para cancelado, restaure a quantidade de cada item no produto correspondente e devolva o pedido com status 200. Pedido ausente retorna 404; status não cancelável retorna 400 sem alterar pedido ou estoque.`,
  "finalizar-compra-estoque-atomico": `Uma compra pode conter vários produtos, e todos precisam estar disponíveis para que o pedido seja confirmado. Se um dos itens não existir ou não tiver estoque suficiente, a operação inteira deve falhar: não pode haver desconto de estoque apenas para os primeiros itens.

Implemente POST /compras. Valide primeiro a lista completa, incluindo produto existente, quantidade inteira positiva e saldo suficiente. Se tudo estiver correto, reduza o estoque de todos os produtos e responda 201 com os itens e o total. Se qualquer validação falhar ou a lista estiver vazia, responda 400 e preserve todos os estoques.`,
};

const pedagogicalRules = {
  "totalizar-itens-pedido": [
    "Some o preço multiplicado pela quantidade de cada item.",
    "Devolva 0 quando a lista estiver vazia.",
    "Devolva null se houver preço ou quantidade negativa, não numérica ou não finita.",
  ],
  "classificar-resultado": [
    "Notas de 0 a 49 devem retornar \"reprovado\".",
    "Notas de 50 a 69 devem retornar \"recuperacao\".",
    "Notas de 70 a 100 devem retornar \"aprovado\".",
    "Devolva null para notas não inteiras ou fora da escala.",
  ],
  "converter-duracao": [
    "Converta a quantidade de segundos em minutos completos e segundos restantes.",
    "Devolva um objeto com as propriedades minutos e segundos.",
    "Aceite somente inteiros não negativos.",
  ],
  "contar-ocorrencias": [
    "Conte os elementos que sejam exatamente iguais ao valor informado.",
    "Compare também o tipo do valor, distinguindo número e texto.",
    "Devolva 0 para valor ausente ou lista vazia.",
    "Devolva null quando lista não for um array.",
  ],
  "menor-valor-lista": [
    "Devolva o menor número da lista sem alterar sua ordem.",
    "Devolva null para lista vazia ou não pertencente ao tipo array.",
    "Devolva null se houver elemento não numérico ou não finito.",
  ],
  "separar-pares-impares": [
    "Separe os valores em pares e impares mantendo a ordem relativa.",
    "Considere zero como número par.",
    "Devolva null se a entrada não for um array ou contiver valor não inteiro.",
  ],
  "gerar-iniciais": [
    "Retorne a primeira letra de cada palavra em maiúsculas.",
    "Separe as iniciais por ponto.",
    "Ignore espaços das pontas e espaços repetidos.",
    "Devolva uma string vazia para texto sem conteúdo e null para valor que não seja texto.",
  ],
  "consolidar-estoque-depositos": [
    "Some as quantidades dos produtos que tenham o mesmo codigo.",
    "Mantenha a ordem do primeiro depósito em que cada código aparecer.",
    "Devolva um registro único por código.",
    "Devolva null para código vazio ou quantidade inválida.",
  ],
  "contar-votos-por-opcao": [
    "Inclua no objeto todas as opções permitidas, com zero votos quando necessário.",
    "Conte somente votos registrados nas opções informadas.",
    "Devolva null se houver voto fora das opções.",
  ],
  "ordenar-ranking-participantes": [
    "Ordene pelas vitórias do maior para o menor.",
    "Use os pontos como desempate, também do maior para o menor.",
    "Em empate completo, mantenha a ordem recebida.",
    "Devolva null se nome, vitórias ou pontos forem inválidos.",
  ],
  "calcular-fatura-com-descontos": [
    "Calcule o subtotal somando preço multiplicado pela quantidade.",
    "Aplique desconto de 10% somente quando o subtotal alcançar 100.",
    "Some o frete depois do desconto.",
    "Devolva null se preço, quantidade ou frete forem inválidos.",
  ],
  "encontrar-horarios-comuns": [
    "Retorne somente horários presentes nas duas listas.",
    "Preserve a ordem da primeira lista.",
    "Não repita um horário no resultado.",
    "Devolva null se alguma entrada não for um array de textos.",
  ],
  "identificar-numeros-ausentes": [
    "Considere o intervalo inclusivo, incluindo início e fim.",
    "Devolva os números ausentes em ordem crescente.",
    "Devolva null se os limites não forem inteiros ou o início passar do fim.",
  ],
  "validar-reserva-em-lote": [
    "Aceite cada reserva somente com quantidade inteira positiva.",
    "O lote inteiro é válido quando a soma não excede a capacidade.",
    "Devolva false para quantidade inválida, lote vazio ou capacidade insuficiente.",
  ],
  "calcular-pontos-fidelidade": [
    "Os três valores devem ser inteiros não negativos.",
    "Some ganhos ao saldo antes de aplicar o resgate.",
    "Devolva null se o resgate exceder o saldo disponível.",
  ],
  "saudacao-por-horario": [
    "Use bom dia das 5 às 11 horas.",
    "Use boa tarde das 12 às 17 horas.",
    "Use boa noite das 18 às 4 horas.",
    "Responda 400 com Hora inválida se o parâmetro estiver ausente ou fora de 0 a 23.",
  ],
  "buscar-tarefas-por-texto": [
    "Compare o texto digitado com o título sem diferenciar maiúsculas e minúsculas.",
    "Desconsidere espaços nas pontas da busca.",
    "Responda 400 com Busca obrigatória quando a busca estiver ausente ou vazia.",
    "Devolva uma lista vazia quando não houver correspondência.",
  ],
  "paginar-listagem-tarefas": [
    "Use página 1 e limite 2 quando os parâmetros não forem enviados.",
    "Página e limite devem ser inteiros positivos.",
    "Responda 400 com Paginação inválida quando houver parâmetro inválido.",
    "Devolva pagina, limite e o recorte de resultados.",
  ],
  "cadastrar-usuario-email-unico": [
    "Nome e email devem ser textos com conteúdo.",
    "Considere emails duplicados mesmo com diferenças de maiúsculas e minúsculas.",
    "Responda 400 para dados inválidos ou email já cadastrado.",
    "Responda 201 com o usuário criado quando os dados forem válidos.",
  ],
  "criar-pedido-com-itens": [
    "Cada item deve apontar para um produto existente.",
    "Quantidade deve ser inteira e positiva.",
    "Responda 400 para lista vazia, produto ausente ou quantidade inválida.",
    "Responda 201 com os itens e o total calculado quando todo o pedido for válido.",
  ],
  "transicionar-status-pedido": [
    "Permita somente pendente para pago e pago para enviado.",
    "Responda 404 quando o pedido não existir.",
    "Responda 400 para outra transição.",
    "Devolva o pedido atualizado com status 200 em uma transição válida.",
  ],
  "ajustar-estoque-produto": [
    "Operacao deve ser entrada ou saida.",
    "Quantidade deve ser inteira e positiva.",
    "Uma saída não pode deixar o estoque negativo.",
    "Responda 404 para produto inexistente e 400 para dados ou ajuste inválido.",
  ],
  "listar-pedidos-usuario": [
    "Confirme que o usuário existe antes de buscar seus pedidos.",
    "Inclua somente pedidos cujo usuarioId corresponda ao ID informado.",
    "Responda 404 se o usuário não existir.",
    "Devolva uma lista vazia com status 200 quando não houver pedidos.",
  ],
  "validar-id-middleware": [
    "O ID da rota deve ser inteiro e positivo.",
    "Responda 400 com ID inválido antes da rota para texto, zero ou número negativo.",
    "Chame next() somente para um ID válido.",
  ],
  "adicionar-favorito-usuario": [
    "Confirme que o usuário e o produto existem.",
    "Não permita a mesma relação usuário-produto duas vezes.",
    "Responda 404 para usuário ou produto inexistente.",
    "Responda 400 para duplicata ou dados inválidos e 201 para favorito criado.",
  ],
  "detectar-conflitos-agenda": [
    "Considere um conflito somente quando os intervalos tenham horário em comum.",
    "Compare cada par de reservas uma única vez.",
    "Não trate intervalos que apenas se encostam como conflito.",
    "Devolva null se inicio não for menor que fim.",
  ],
  "consolidar-itens-carrinho": [
    "Agrupe itens com o mesmo produtoId.",
    "Some quantidades e mantenha o preço da primeira ocorrência.",
    "Preserve a ordem da primeira aparição dos produtos.",
    "Devolva null para quantidade inválida ou preços divergentes.",
  ],
  "agrupar-vendas-por-cliente": [
    "Agrupe os registros pelo clienteId.",
    "Informe quantidade e total vendido de cada cliente.",
    "Marque atingiuMeta quando o total for maior ou igual à meta.",
    "Devolva null para venda negativa ou meta não positiva.",
  ],
  "distribuir-estoque-entre-pedidos": [
    "Atenda pedidos pela prioridade crescente.",
    "Preserve a ordem recebida em prioridades iguais.",
    "Atenda um pedido inteiro somente quando houver estoque suficiente.",
    "Devolva atendidos, recusados e estoqueRestante sem alterar os pedidos.",
  ],
  "ordenar-rotas-estaticas-dinamicas": [
    "Registre GET /produtos/ativos antes da rota dinâmica.",
    "Devolva { ativos: true } no caminho estático.",
    "Retorne o ID numérico no caminho /produtos/:id.",
    "Responda 400 quando o ID dinâmico não for inteiro positivo.",
  ],
  "listar-produtos-com-filtros-combinados": [
    "Combine os filtros q, categoria e precoMax com o mesmo conjunto de produtos.",
    "Ordene por preço crescente quando ordem=preco.",
    "Valide página e limite como inteiros positivos.",
    "Responda 400 com Filtros inválidos para parâmetros incorretos.",
  ],
  "middleware-rota-nao-encontrada": [
    "Deixe as rotas válidas responder normalmente.",
    "Registre o middleware depois das rotas existentes.",
    "Responda 404 com Rota não encontrada para caminhos sem correspondência.",
  ],
  "middleware-tratamento-erros": [
    "Encaminhe o erro da rota de falha com next(erro).",
    "Centralize a resposta no middleware de erro.",
    "Retorne 500 com a mensagem do erro.",
    "Não altere o comportamento da rota normal.",
  ],
  "middleware-chave-acesso": [
    "Leia o valor do cabeçalho x-chave.",
    "Autorize somente o valor estudo-123.",
    "Responda 401 com Acesso não autorizado quando a chave estiver ausente ou incorreta.",
    "Continue para a rota somente após autorização.",
  ],
  "adicionar-item-a-pedido": [
    "Confirme primeiro pedido e produto existentes.",
    "Quantidade deve ser inteira e positiva.",
    "Some a quantidade se o produto já estiver no pedido.",
    "Recalcule o total e não altere o estoque.",
  ],
  "impedir-remocao-produto-com-pedido-ativo": [
    "Responda 404 quando o produto não existir.",
    "Recuse a remoção quando houver pedido pendente ou pago com o produto.",
    "Permita a remoção para produto sem vínculo ativo.",
    "Responda 204 sem corpo após a remoção válida.",
  ],
  "cancelar-pedido-restaurando-estoque": [
    "Só pedidos pendentes podem ser cancelados.",
    "Devolva ao estoque as quantidades de cada item.",
    "Mude o status do pedido para cancelado.",
    "Não altere pedido ou estoque em transição inválida ou pedido inexistente.",
  ],
  "finalizar-compra-estoque-atomico": [
    "Valide todos os produtos, quantidades e estoques antes de alterar dados.",
    "Responda 400 sem criar pedido ou reduzir estoque se houver qualquer falha.",
    "Reduza todos os estoques somente quando todos os itens forem válidos.",
    "Responda 201 com itens e total em uma compra válida.",
  ],
};

const addedChallenges = addedChallengeSpecs.map((spec) => {
  const [statement, requirements] = expandedChallengeStatements[spec.id].split("\n\n");
  return {
    id: spec.id,
    category: spec.category,
    level:
      spec.difficulty === "facil"
        ? "Começando"
        : spec.category === "logica"
          ? spec.difficulty === "medio" ? "Lógica intermediária" : "Lógica avançada"
          : spec.difficulty === "medio" ? "API básica" : "API intermediária",
    difficulty: spec.difficulty,
    title: spec.title,
    subtitle: spec.subtitle,
    description: expandedChallengeStatements[spec.id],
    statement,
    requirements,
    rules: pedagogicalRules[spec.id],
    goals: spec.goalKeys.map((key) => addedConcepts[key].name),
    concepts: spec.goalKeys.map((key) => addedConcepts[key]),
    starter: spec.category === "api"
      ? `const express = require("express");\nconst app = express();\n\n${spec.starter}`
      : spec.starter,
    extra: spec.extra,
  };
});

challenges.push(...addedChallenges);

const challengeBank = {
  facil: challenges.filter((challenge) => challenge.difficulty === "facil"),
  medio: challenges.filter((challenge) => challenge.difficulty === "medio"),
  dificil: challenges.filter((challenge) => challenge.difficulty === "dificil"),
};
const roundComposition = { facil: 1, medio: 3, dificil: 1 };
const difficultyLabels = { facil: "Fácil", medio: "Médio", dificil: "Difícil" };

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
      },
    ],
  },
  "criar-tarefa": {
    kind: "api",
    cases: [
      {
        name: "rejeita título ausente",
        method: "POST",
        path: "/tarefas",
        body: {},
        expectedStatus: 400,
        expectedBody: { erro: "O título é obrigatório" },
      },
      {
        name: "cria uma tarefa válida",
        method: "POST",
        path: "/tarefas",
        body: { titulo: "Estudar Node.js" },
        expectedStatus: 201,
        expectedBody: { titulo: "Estudar Node.js", concluida: false },
      },
    ],
  },
  "buscar-tarefa": {
    kind: "api",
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
    cases: [
      {
        name: "marca tarefa existente como concluída",
        method: "PATCH",
        path: "/tarefas/1/concluir",
        expectedStatus: 200,
        expectedBody: { id: 1, concluida: true },
      },
      {
        name: "retorna 404 para tarefa inexistente",
        method: "PATCH",
        path: "/tarefas/999/concluir",
        expectedStatus: 404,
        expectedBody: { erro: "Tarefa não encontrada" },
      },
    ],
  },
  "filtrar-tarefas": {
    kind: "api",
    cases: [
      {
        name: "sem filtro retorna todas as tarefas",
        method: "GET",
        path: "/tarefas",
        expectedStatus: 200,
        expectedBody: [
          { id: 1, concluida: false },
          { id: 2, concluida: true },
        ],
      },
      {
        name: "filtra tarefas concluídas",
        method: "GET",
        path: "/tarefas",
        query: { concluida: "true" },
        expectedStatus: 200,
        expectedBody: [{ id: 2, concluida: true }],
      },
      {
        name: "filtra tarefas pendentes",
        method: "GET",
        path: "/tarefas",
        query: { concluida: "false" },
        expectedStatus: 200,
        expectedBody: [{ id: 1, concluida: false }],
      },
    ],
  },
  "validar-titulo": {
    kind: "api",
    cases: [
      {
        name: "rejeita título ausente",
        method: "POST",
        path: "/tarefas",
        body: {},
        expectedStatus: 400,
        expectedBody: { erro: "O título precisa ser um texto não vazio" },
      },
      {
        name: "rejeita título numérico",
        method: "POST",
        path: "/tarefas",
        body: { titulo: 123 },
        expectedStatus: 400,
        expectedBody: { erro: "O título precisa ser um texto não vazio" },
      },
      {
        name: "rejeita texto vazio",
        method: "POST",
        path: "/tarefas",
        body: { titulo: "" },
        expectedStatus: 400,
        expectedBody: { erro: "O título precisa ser um texto não vazio" },
      },
      {
        name: "rejeita texto com apenas espaços",
        method: "POST",
        path: "/tarefas",
        body: { titulo: "   " },
        expectedStatus: 400,
        expectedBody: { erro: "O título precisa ser um texto não vazio" },
      },
      {
        name: "aceita título válido e remove espaços das pontas",
        method: "POST",
        path: "/tarefas",
        body: { titulo: "  Estudar Node.js  " },
        expectedStatus: 201,
        expectedBody: { titulo: "Estudar Node.js", concluida: false },
      },
    ],
  },
  "editar-titulo": {
    kind: "api",
    cases: [
      {
        name: "atualiza e normaliza título",
        method: "PATCH",
        path: "/tarefas/1",
        body: { titulo: "  Estudar Express  " },
        expectedStatus: 200,
        expectedBody: { id: 1, titulo: "Estudar Express" },
      },
      {
        name: "rejeita título inválido",
        method: "PATCH",
        path: "/tarefas/1",
        body: { titulo: "   " },
        expectedStatus: 400,
        expectedBody: { erro: "Título inválido" },
      },
      {
        name: "retorna 404 para ID inexistente",
        method: "PATCH",
        path: "/tarefas/999",
        body: { titulo: "Estudar Express" },
        expectedStatus: 404,
        expectedBody: { erro: "Tarefa não encontrada" },
      },
    ],
  },
  "remover-tarefa": {
    kind: "api",
    cases: [
      {
        name: "remove tarefa existente sem corpo de resposta",
        method: "DELETE",
        path: "/tarefas/1",
        expectedStatus: 204,
        expectedEmptyBody: true,
      },
      {
        name: "retorna 404 para ID inexistente",
        method: "DELETE",
        path: "/tarefas/999",
        expectedStatus: 404,
        expectedBody: { erro: "Tarefa não encontrada" },
      },
    ],
  },
  "resumo-tarefas": {
    kind: "api",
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
    cases: [
      {
        name: "rejeita valor de filtro inválido",
        method: "GET",
        path: "/tarefas",
        query: { concluida: "talvez" },
        expectedStatus: 400,
        expectedBody: { erro: "Use concluida=true ou concluida=false" },
      },
      {
        name: "aceita filtro true",
        method: "GET",
        path: "/tarefas",
        query: { concluida: "true" },
        expectedStatus: 200,
        expectedBody: [{ id: 2, concluida: true }],
      },
      {
        name: "aceita filtro false",
        method: "GET",
        path: "/tarefas",
        query: { concluida: "false" },
        expectedStatus: 200,
        expectedBody: [{ id: 1, concluida: false }],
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

const storageKey = "trilha-dev-desafios-node";
const roundHistoryKey = "trilha-dev-desafios-round-history";
const list = document.querySelector("#challenge-list");
const saveStatus = document.querySelector("#save-status");
const roundStatus = document.querySelector("#round-status");
const newRoundButton = document.querySelector("#new-round-button");
const categoryFilter = document.querySelector("#category-filter");
let savedState = {};
const verifiedSolutions = new Map();
let currentRound = [];
let roundHistoryLoadWarning = "";
const monacoEditors = new Map();
let monacoLoadStarted = false;

function createEmptyRoundHistory() {
  return { facil: [], medio: [], dificil: [] };
}

function loadRoundHistory() {
  try {
    const stored = localStorage.getItem(roundHistoryKey);
    if (stored === null) return createEmptyRoundHistory();

    const parsed = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("O histórico salvo não está no formato esperado.");
    }

    const history = createEmptyRoundHistory();
    for (const difficulty of Object.keys(roundComposition)) {
      if (!Array.isArray(parsed[difficulty])) {
        throw new Error(`O histórico de desafios ${difficulty} não é uma lista.`);
      }
      const validIds = new Set(challengeBank[difficulty].map((challenge) => challenge.id));
      history[difficulty] = [...new Set(parsed[difficulty].filter((id) => validIds.has(id)))];
    }
    return history;
  } catch (error) {
    console.error("Não foi possível carregar o histórico de rodadas:", error);
    roundHistoryLoadWarning = "O histórico salvo não pôde ser carregado; um novo ciclo foi iniciado.";
    return createEmptyRoundHistory();
  }
}

let usedChallengeIds = loadRoundHistory();

try {
  savedState = JSON.parse(localStorage.getItem(storageKey) || "{}");
} catch {
  saveStatus.textContent = "Não foi possível carregar o progresso salvo";
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getEditorSource(card) {
  const instance = monacoEditors.get(card);
  if (instance) {
    return instance.editor.getValue();
  }
  return card.querySelector(".code-editor")?.value ?? "";
}

function setEditorSource(card, value) {
  const instance = monacoEditors.get(card);
  if (instance) {
    instance.editor.setValue(value);
  }
  const fallback = card.querySelector(".code-editor");
  if (fallback) {
    fallback.value = value;
  }
}

function disposeMonacoEditors() {
  monacoEditors.forEach((instance) => instance.editor.dispose());
  monacoEditors.clear();
}

function initializeMonacoEditors() {
  if (!window.require) {
    return;
  }

  window.require.config({
    paths: {
      vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs",
    },
  });

  window.require(["vs/editor/editor.main"], () => {
    if (!window.monaco) {
      return;
    }

    monaco.editor.defineTheme("trilha-vs-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#0e0f15",
        "editorLineNumber.foreground": "#777989",
        "editorLineNumber.activeForeground": "#c4b5fd",
        "editorIndentGuide.background1": "#30313d",
        "editorIndentGuide.activeBackground1": "#8065c1",
        "editor.selectionBackground": "#54408f88",
        "editor.inactiveSelectionBackground": "#40375e88",
        "editor.lineHighlightBackground": "#ffffff08",
        "editorCursor.foreground": "#d8c9ff",
        "editorBracketMatch.background": "#8065c144",
        "editorBracketMatch.border": "#8065c1",
      },
    });

    document.querySelectorAll(".monaco-editor-host").forEach((host) => {
      const card = host.closest(".challenge-card");
      if (monacoEditors.has(card)) {
        return;
      }

      const fallback = card.querySelector(".code-editor");
      const challengeId = card.dataset.id;
      host.hidden = false;
      const editor = monaco.editor.create(host, {
        value: fallback.value,
        language: "javascript",
        theme: "trilha-vs-dark",
        lineNumbers: "on",
        minimap: { enabled: true, maxColumn: 80, renderCharacters: true },
        renderIndentGuides: true,
        highlightActiveIndentGuide: true,
        bracketPairColorization: { enabled: true },
        guides: { bracketPairs: true, indentation: true },
        matchBrackets: "always",
        renderLineHighlight: "all",
        roundedSelection: true,
        selectionHighlight: true,
        occurrencesHighlight: "singleFile",
        automaticLayout: true,
        tabSize: 2,
        insertSpaces: true,
        detectIndentation: false,
        wordWrap: "off",
        scrollBeyondLastLine: false,
        fontFamily: '"DM Mono", "Cascadia Code", Consolas, monospace',
        fontSize: 12,
        lineHeight: 20,
        padding: { top: 12, bottom: 12 },
        find: {
          addExtraSpaceOnTop: false,
          autoFindInSelection: "never",
          seedSearchStringFromSelection: "selection",
        },
        autoClosingBrackets: "always",
        autoClosingQuotes: "always",
        autoIndent: "full",
        formatOnPaste: true,
        formatOnType: true,
        smoothScrolling: true,
        cursorSmoothCaretAnimation: "on",
        multiCursorModifier: "alt",
        ariaLabel: `Código para o desafio: ${card.querySelector(".challenge-title").textContent}`,
      });

      fallback.hidden = true;
      monacoEditors.set(card, { editor, challengeId });

      editor.onDidChangeModelContent(() => {
        const code = editor.getValue();
        fallback.value = code;
        verifiedSolutions.delete(challengeId);
        savedState[challengeId] = {
          ...savedState[challengeId],
          code,
        };
        saveState();
        updateCompletionAvailability(card);
      });

      editor.addCommand(
        monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter,
        () => card.querySelector(".verify-button")?.click(),
      );
    });
  });
}

function renderChallenge(challenge, index) {
  const state = savedState[challenge.id] || {};
  const starter = state.code ?? challenge.starter;
  const isComplete = state.complete === true;
  const categoryLabel = challenge.category === "api" ? "Node & API" : "Lógica";
  const difficultyLabel = difficultyLabels[challenge.difficulty];
  const runtimeNote =
    challenge.category === "api"
      ? "A verificação percorre casos automáticos numa simulação Express. Todos precisam passar para liberar a conclusão."
      : "A verificação roda casos automáticos. Todos precisam passar para liberar a conclusão.";
  const goals = challenge.goals.map((goal) => `<li>${escapeHtml(goal)}</li>`).join("");
  const concepts = challenge.concepts
    .map(
      (concept) => `
        <li>
          <strong>${escapeHtml(concept.name)}</strong>
          <p>${escapeHtml(concept.explanation)}</p>
          <code>${escapeHtml(concept.example)}</code>
        </li>
      `,
    )
    .join("");

  return `
    <details class="challenge-card${isComplete ? " is-complete" : ""}" data-id="${challenge.id}" data-category="${challenge.category}" data-difficulty="${challenge.difficulty}" ${index === 0 ? "open" : ""}>
      <summary class="challenge-summary">
        <span class="challenge-number">${isComplete ? "✓" : String(index + 1).padStart(2, "0")}</span>
        <span>
          <span class="challenge-title">${escapeHtml(challenge.title)}</span>
          <span class="challenge-subtitle">${escapeHtml(challenge.subtitle)}</span>
        </span>
        <span class="challenge-meta">
          <span class="badge ${challenge.category}">${categoryLabel}</span>
          <span class="badge">${difficultyLabel}</span>
          <span class="badge">${escapeHtml(challenge.level)}</span>
        </span>
        <span class="chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="challenge-content">
        <section class="challenge-section">
          <h3>Enunciado</h3>
          <p>${escapeHtml(challenge.statement || challenge.description)}</p>
        </section>
        <section class="challenge-section">
          <h3>O que precisa fazer</h3>
          <p>${escapeHtml(challenge.requirements || "Implemente o comportamento descrito neste desafio.")}</p>
        </section>
        <section class="challenge-section">
          <h3>Regras</h3>
          <ul class="challenge-rules">${(challenge.rules || []).map((rule) => `<li>${escapeHtml(rule)}</li>`).join("")}</ul>
        </section>
        <h3 class="concept-heading">Conceitos utilizados</h3>
        <ul class="goal-list">${goals}</ul>
        <h3 class="concept-heading">O que cada conceito faz e como usar</h3>
        <ul class="concept-list">${concepts}</ul>
        <div class="editor-toolbar">
          <label class="editor-label" for="editor-${challenge.id}">
            Seu espaço de código
            <span>solution.js · salvo automaticamente</span>
          </label>
          <span class="toolbar-actions">
            <button class="action-button verify-button" type="button" aria-label="Verificar solução do desafio: ${escapeHtml(challenge.title)}">
              <span aria-hidden="true">✓</span> Verificar solução
            </button>
          </span>
        </div>
        <textarea class="code-editor monaco-source" id="editor-${challenge.id}" spellcheck="false" aria-label="Código para o desafio: ${escapeHtml(challenge.title)}">${escapeHtml(starter)}</textarea>
        <div class="monaco-editor-host" id="monaco-editor-${challenge.id}" aria-label="Editor Monaco para o desafio: ${escapeHtml(challenge.title)}" hidden></div>
        <div class="console-panel">
          <div class="console-heading">
            <span>CONSOLE</span>
            <button class="clear-console" type="button">Limpar</button>
          </div>
          <pre class="console-output" aria-live="polite">A saída do seu código aparecerá aqui.</pre>
        </div>
        <p class="runtime-note">${runtimeNote}</p>
        <div class="extra-challenge"><strong>Pra ir além:</strong> ${escapeHtml(challenge.extra)}</div>
        <div class="card-actions">
          <span class="action-note">${isComplete ? "Desafio marcado como concluído" : "Verifique a solução e passe em todos os testes para liberar a conclusão."}</span>
          <span class="action-buttons">
            <button class="action-button reset-button" type="button">Restaurar código inicial</button>
            <button class="action-button complete-button" type="button" aria-pressed="${isComplete}" ${isComplete ? "" : "disabled"}>${isComplete ? "✓ Concluído" : "Marcar concluído"}</button>
          </span>
        </div>
      </div>
    </details>
  `;
}

function renderChallenges() {
  const selectedCategory = categoryFilter.value;
  const displayedChallenges =
    selectedCategory === "all"
      ? currentRound
      : challenges.filter((challenge) => challenge.category === selectedCategory);
  disposeMonacoEditors();
  list.innerHTML = displayedChallenges.map(renderChallenge).join("");
  updateProgress();
  initializeMonacoEditors();
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(savedState));
    saveStatus.textContent = "Salvo neste navegador";
  } catch {
    saveStatus.textContent = "Não foi possível salvar neste navegador";
  }
}

function validateChallengeBank() {
  const ids = challenges.map((challenge) => challenge.id);
  if (new Set(ids).size !== ids.length) {
    throw new Error("O banco de desafios contém IDs repetidos.");
  }
  if (
    challenges.some(
      (challenge) => !Object.prototype.hasOwnProperty.call(roundComposition, challenge.difficulty),
    )
  ) {
    throw new Error("Cada desafio precisa pertencer a uma dificuldade válida.");
  }

  for (const [difficulty, requiredCount] of Object.entries(roundComposition)) {
    if (challengeBank[difficulty].length < requiredCount) {
      throw new Error(
        `São necessários pelo menos ${requiredCount} desafios ${difficulty} para montar uma rodada.`,
      );
    }
  }
  const expectedCounts = { facil: 10, medio: 20, dificil: 20 };
  for (const [difficulty, expectedCount] of Object.entries(expectedCounts)) {
    if (challengeBank[difficulty].length !== expectedCount) {
      throw new Error(`O banco precisa ter ${expectedCount} desafios ${difficulty}.`);
    }
  }
  if (challenges.length !== 50) {
    throw new Error("O banco precisa conter exatamente 50 desafios.");
  }
  const pedagogicalIds = new Set(Object.keys(pedagogicalRules));
  if (pedagogicalIds.size !== 38) {
    throw new Error("Os 38 desafios novos precisam ter regras pedagógicas completas.");
  }
  for (const challenge of challenges) {
    if (typeof challenge.statement !== "string" || challenge.statement.trim().length < 20) {
      throw new Error(`O desafio "${challenge.id}" precisa de um enunciado padronizado.`);
    }
    if (typeof challenge.requirements !== "string" || challenge.requirements.trim().length < 10) {
      throw new Error(`O desafio "${challenge.id}" precisa informar o que deve ser feito.`);
    }
    if (!Array.isArray(challenge.rules) || challenge.rules.length === 0) {
      throw new Error(`O desafio "${challenge.id}" precisa listar suas regras.`);
    }
    if (challenge.rules.some((rule) => typeof rule !== "string" || rule.trim().length < 12)) {
      throw new Error(`O desafio "${challenge.id}" possui uma regra pedagógica incompleta.`);
    }
    if (pedagogicalIds.has(challenge.id) && pedagogicalRules[challenge.id] !== challenge.rules) {
      throw new Error(`As regras do desafio "${challenge.id}" não correspondem ao padrão pedagógico.`);
    }
    const suite = verificationSuites[challenge.id];
    if (!suite || suite.cases.length === 0) {
      throw new Error(`O desafio "${challenge.id}" precisa ter testes automatizados.`);
    }
  }
}

function drawChallenge(difficulty, history, selectedIds) {
  const pool = challengeBank[difficulty];
  let available = pool.filter(
    (challenge) =>
      !history[difficulty].includes(challenge.id) &&
      !selectedIds.has(challenge.id),
  );

  if (available.length === 0) {
    history[difficulty] = [];
    available = pool.filter((challenge) => !selectedIds.has(challenge.id));
  }

  if (available.length === 0) {
    throw new Error(`Não há desafios ${difficulty} suficientes para esta rodada.`);
  }

  const selected = available[Math.floor(Math.random() * available.length)];
  history[difficulty].push(selected.id);
  selectedIds.add(selected.id);
  return selected;
}

function createRound() {
  validateChallengeBank();
  const history = {
    facil: [...usedChallengeIds.facil],
    medio: [...usedChallengeIds.medio],
    dificil: [...usedChallengeIds.dificil],
  };
  const selectedIds = new Set();
  const round = [];

  for (const [difficulty, count] of Object.entries(roundComposition)) {
    for (let index = 0; index < count; index += 1) {
      round.push(drawChallenge(difficulty, history, selectedIds));
    }
    if (history[difficulty].length === challengeBank[difficulty].length) {
      history[difficulty] = [];
    }
  }

  return { round, history };
}

function saveRoundHistory(history) {
  try {
    localStorage.setItem(roundHistoryKey, JSON.stringify(history));
    return true;
  } catch (error) {
    console.error("Não foi possível salvar o histórico de rodadas:", error);
    return false;
  }
}

function startNewRound() {
  try {
    const selection = createRound();
    currentRound = selection.round;
    usedChallengeIds = selection.history;
    categoryFilter.value = "all";
    const historySaved = saveRoundHistory(usedChallengeIds);
    renderChallenges();
    const statusMessages = [];
    if (roundHistoryLoadWarning) {
      statusMessages.push(roundHistoryLoadWarning);
      roundHistoryLoadWarning = "";
    }
    if (historySaved) {
      statusMessages.push("Nova rodada sorteada; o histórico de cada dificuldade foi atualizado.");
    } else {
      statusMessages.push("O histórico não pôde ser salvo neste navegador.");
    }
    roundStatus.textContent = statusMessages.join(" ");
  } catch (error) {
    console.error("Não foi possível montar uma rodada:", error);
    roundStatus.textContent =
      error && error.message ? error.message : "Não foi possível montar uma rodada.";
  }
}

function updateProgress() {
  const completed = challenges.filter((challenge) => savedState[challenge.id]?.complete).length;
  const count = document.querySelector("#completed-count");
  const totalCount = document.querySelector("#total-count");
  const fill = document.querySelector("#progress-fill");
  const track = document.querySelector(".progress-track");
  const message = document.querySelector("#progress-message");

  count.textContent = String(completed);
  totalCount.textContent = String(challenges.length);
  fill.style.width = `${(completed / challenges.length) * 100}%`;
  track.setAttribute("aria-valuemax", String(challenges.length));
  track.setAttribute("aria-valuenow", String(completed));
  message.textContent =
    completed === challenges.length
      ? "Trilha completa — mandou muito bem!"
      : completed === 0
        ? "Seu próximo passo começa aqui."
        : "Continue assim — cada desafio conta.";

  document.querySelectorAll(".challenge-card").forEach((card, index) => {
    const isComplete = savedState[card.dataset.id]?.complete === true;
    card.classList.toggle("is-complete", isComplete);
    card.querySelector(".challenge-number").textContent = isComplete
      ? "✓"
      : String(index + 1).padStart(2, "0");
    const button = card.querySelector(".complete-button");
    button.textContent = isComplete ? "✓ Concluído" : "Marcar concluído";
    button.setAttribute("aria-pressed", String(isComplete));
    updateCompletionAvailability(card);
  });
}

function updateCompletionAvailability(card) {
  const challengeId = card.dataset.id;
  const isComplete = savedState[challengeId]?.complete === true;
  const isVerified = verifiedSolutions.get(challengeId) === getEditorSource(card);
  card.querySelector(".complete-button").disabled = !isComplete && !isVerified;
  card.querySelector(".action-note").textContent = isComplete
    ? "Desafio marcado como concluído"
    : isVerified
      ? "Todos os testes passaram. Você já pode marcar como concluído."
      : "Verifique a solução e passe em todos os testes para liberar a conclusão.";
}

const activeWorkers = new Map();

function runJavaScript(card) {
  const output = card.querySelector(".console-output");
  const button = card.querySelector(".verify-button");
  const source = getEditorSource(card);
  const challengeId = card.dataset.id;
  const actionButtons = card.querySelectorAll(".verify-button");
  const previousWorker = activeWorkers.get(card);
  verifiedSolutions.delete(challengeId);
  updateCompletionAvailability(card);
  if (previousWorker) {
    previousWorker.terminate();
  }

  output.replaceChildren();
  actionButtons.forEach((actionButton) => {
    actionButton.disabled = true;
  });
  button.innerHTML = '<span aria-hidden="true">◌</span> Verificando...';

  const workerSource = `
    const format = (value) => {
      if (typeof value === "string") return value;
      if (typeof value === "undefined") return "undefined";
      try {
        const serialized = JSON.stringify(value);
        return serialized === undefined ? String(value) : serialized;
      } catch {
        return String(value);
      }
    };

    const makeConsole = (forwardOutput) => {
      const entries = [];
      const send = (level, values) => {
        const text = values.map(format).join(" ");
        entries.push({ level, text });
        if (forwardOutput) {
          self.postMessage({ type: "output", level, text });
        }
      };
      return {
        entries,
        api: {
          log: (...values) => send("log", values),
          info: (...values) => send("log", values),
          warn: (...values) => send("warn", values),
          error: (...values) => send("error", values),
        },
      };
    };

    const makeMockExpress = (challengeId, scenarioOverride) => {
        const routes = [];
        const middlewares = [];
        const layers = [];
        const registerRoute = (method, path, handlers) => {
          const route = { method, path, handlers };
          routes.push(route);
          layers.push({ type: "route", route });
        };
        const app = {
          get: (path, ...handlers) => registerRoute("GET", path, handlers),
          post: (path, ...handlers) => registerRoute("POST", path, handlers),
          patch: (path, ...handlers) => registerRoute("PATCH", path, handlers),
          delete: (path, ...handlers) => registerRoute("DELETE", path, handlers),
          use: (handler) => {
            if (typeof handler === "function" && !handler.isJsonParser) {
              middlewares.push(handler);
              layers.push({
                type: handler.length === 4 ? "error-middleware" : "middleware",
                handler,
              });
            }
          },
          listen: () => {},
        };
        const express = () => app;
        express.json = () => Object.assign(() => {}, { isJsonParser: true });

        const scenarios = {
          "criar-tarefa": { method: "POST", path: "/tarefas", body: { titulo: "Estudar Node.js" } },
          "buscar-tarefa": { method: "GET", path: "/tarefas/1" },
          "concluir-tarefa": { method: "PATCH", path: "/tarefas/1/concluir" },
          "filtrar-tarefas": { method: "GET", path: "/tarefas", query: { concluida: "false" } },
          "validar-titulo": { method: "POST", path: "/tarefas", body: { titulo: "  Estudar Node.js  " } },
          "editar-titulo": { method: "PATCH", path: "/tarefas/1", body: { titulo: "Estudar Express" } },
          "remover-tarefa": { method: "DELETE", path: "/tarefas/1" },
          "resumo-tarefas": { method: "GET", path: "/tarefas/resumo" },
          "validar-filtro": { method: "GET", path: "/tarefas", query: { concluida: "talvez" } },
          "middleware-logger": { method: "GET", path: "/tarefas" },
        };
        const scenario = scenarioOverride || scenarios[challengeId] || { method: "GET", path: "/tarefas" };
        const { seedTasks, data: scenarioData, ...requestData } = scenario;
        const data = { ...(scenarioData || {}) };
        const tarefas = seedTasks || data.tarefas || [
          { id: 1, titulo: "Estudar Node.js", concluida: false },
          { id: 2, titulo: "Revisar JavaScript", concluida: true },
        ];
        const req = {
          ...requestData,
          params: requestData.params || {},
          body: requestData.body || {},
          query: requestData.query || {},
          headers: requestData.headers || {},
        };
        const response = {
          statusCode: 200,
          body: undefined,
          ended: false,
          status(code) {
            this.statusCode = code;
            return this;
          },
          json(value) {
            this.body = value;
            this.ended = true;
            return this;
          },
          end() {
            this.ended = true;
            return this;
          },
        };
        const requireModule = (name) => {
          if (name === "express") return express;
          throw new Error('O testador simulado só disponibiliza "express".');
        };

        return { app, express, requireModule, routes, middlewares, layers, req, response, tarefas, data };
    };

    const routeParts = (path) => path.split("/").filter(Boolean);
    const matchesRoute = (routePath, requestPath, method, requestMethod) => {
      const route = routeParts(routePath);
      const request = routeParts(requestPath);
      return method === requestMethod &&
        route.length === request.length &&
        route.every((part, index) => part.startsWith(":") || part === request[index]);
    };

    const executeApiScenario = async (source, challengeId, scenario, consoleContext) => {
      const mock = makeMockExpress(challengeId, scenario);
      const runtime = {
            ...mock.data,
            console: consoleContext.api,
            app: mock.app,
            express: mock.express,
            require: mock.requireModule,
            tarefas: mock.tarefas,
            req: mock.req,
            res: mock.response,
          };
      new Function("runtime", "with (runtime) {\\n" + source + "\\n}")(runtime);

      if (challengeId === "middleware-logger") {
        let nextCalled = false;
        for (const middleware of mock.middlewares) {
          await middleware(mock.req, mock.response, () => {
            nextCalled = true;
            consoleContext.api.log("next() chamado");
          });
        }
        if (mock.middlewares.length === 0) {
          throw new Error("Nenhum middleware foi registrado com app.use().");
        }
        return {
          status: mock.response.statusCode,
          body: mock.response.body,
          ended: mock.response.ended,
          nextCalled,
          logs: consoleContext.entries,
          request: mock.req,
          state: mock.data,
        };
      }
      const handleError = async (error, startIndex) => {
        const layerIndex = mock.layers.findIndex(
          (layer, index) => index >= startIndex && layer.type === "error-middleware",
        );
        if (layerIndex === -1) throw error;
        const layer = mock.layers[layerIndex];
        let nextError;
        await layer.handler(error, mock.req, mock.response, (forwardedError) => {
          nextError = forwardedError;
        });
        if (nextError) return handleError(nextError, layerIndex + 1);
      };
      const runHandlers = async (handlers, args, onNext, onError) => {
        let handlerIndex = 0;
        const runNext = async (error) => {
          if (error) return onError(error);
          if (handlerIndex >= handlers.length) return onNext();

          const handler = handlers[handlerIndex++];
          let continuation;
          const next = (nextError) => {
            continuation = runNext(nextError);
            return continuation;
          };
          try {
            await handler(...args, next);
            if (continuation) await continuation;
          } catch (handlerError) {
            await onError(handlerError);
          }
        };
        await runNext();
      };
      const dispatch = async (startIndex, error) => {
        if (error) return handleError(error, startIndex);
        for (let index = startIndex; index < mock.layers.length; index += 1) {
          const layer = mock.layers[index];
          if (layer.type === "error-middleware") continue;
          if (layer.type === "route") {
            const route = layer.route;
            if (!matchesRoute(route.path, mock.req.path, route.method, mock.req.method)) {
              continue;
            }
            const pathParts = routeParts(route.path);
            const requestParts = routeParts(mock.req.path);
            pathParts.forEach((part, partIndex) => {
              if (part.startsWith(":")) {
                mock.req.params[part.slice(1)] = requestParts[partIndex];
              }
            });
            return runHandlers(
              route.handlers,
              [mock.req, mock.response],
              () => {},
              (routeError) => handleError(routeError, index + 1),
            );
          }
          if (layer.type === "middleware") {
            return runHandlers(
              [layer.handler],
              [mock.req, mock.response],
              () => dispatch(index + 1),
              (middlewareError) => handleError(middlewareError, index + 1),
            );
          }
        }
      };
      await dispatch(0);
      if (!mock.response.ended) {
        throw new Error("Nenhuma rota correspondente ou middleware de resposta foi registrado.");
      }
      return {
        status: mock.response.statusCode,
        body: mock.response.body,
        ended: mock.response.ended,
        nextCalled: false,
        logs: consoleContext.entries,
        request: mock.req,
        state: mock.data,
      };
    };

    const isEqual = (actual, expected) => {
      if (Array.isArray(expected)) {
        return Array.isArray(actual) &&
          actual.length === expected.length &&
          expected.every((value, index) => isEqual(actual[index], value));
      }
      if (expected !== null && typeof expected === "object") {
        return actual !== null &&
          typeof actual === "object" &&
          Object.keys(expected).every((key) => isEqual(actual[key], expected[key]));
      }
      return Object.is(actual, expected);
    };

    const findDifference = (actual, expected, path) => {
      if (Array.isArray(expected)) {
        if (!Array.isArray(actual)) return path;
        if (actual.length !== expected.length) return path + ".length";
        for (let index = 0; index < expected.length; index += 1) {
          const difference = findDifference(actual[index], expected[index], path + "[" + index + "]");
          if (difference) return difference;
        }
        return "";
      }
      if (expected !== null && typeof expected === "object") {
        if (actual === null || typeof actual !== "object") return path;
        for (const key of Object.keys(expected)) {
          if (!Object.prototype.hasOwnProperty.call(actual, key)) {
            return path + "." + key;
          }
          const difference = findDifference(actual[key], expected[key], path + "." + key);
          if (difference) return difference;
        }
        return "";
      }
      return Object.is(actual, expected) ? "" : path;
    };

    self.onmessage = async (event) => {
      const { source, challengeId, suite, help } = event.data;
      const consoleContext = makeConsole(false);

      try {
        if (suite.kind === "functions") {
          const returnedFunctions = suite.functions.join(", ");
          const functions = new Function(
            "console",
            source + "\\nreturn { " + returnedFunctions + " };",
          )(consoleContext.api);

          let passedCount = 0;
          for (const testCase of suite.cases) {
            const actual = await functions[testCase.functionName](...testCase.args);
            let passed = isEqual(actual, testCase.expected);
            if (passed && testCase.expectedArgs !== undefined) {
              passed = isEqual(testCase.args, testCase.expectedArgs);
            }
            if (passed) passedCount += 1;
            self.postMessage({
              type: "verification-result",
              passed,
              name: testCase.name,
              details: passed
                ? ""
                : "O retorno não corresponde ao esperado.\\nDica: " + help,
            });
          }
          self.postMessage({
            type: "verification-summary",
            passed: passedCount,
            total: suite.cases.length,
          });
        } else {
          let passedCount = 0;
          for (const testCase of suite.cases) {
            let passed = false;
            let details = "";
            try {
              const testConsole = makeConsole(false);
              const result = await executeApiScenario(
                source,
                challengeId,
                testCase,
                testConsole,
              );
              passed = result.status === testCase.expectedStatus;
              if (passed && testCase.expectedEmptyBody) {
                passed = result.body === undefined && result.ended;
              }
              if (passed && testCase.expectedBody !== undefined) {
                passed = isEqual(result.body, testCase.expectedBody);
              }
              if (passed && testCase.expectedState !== undefined) {
                passed = isEqual(result.state, testCase.expectedState);
              }
              if (passed && testCase.expectedNext !== undefined) {
                passed = result.nextCalled === testCase.expectedNext;
              }
              if (passed && testCase.expectedLogs) {
                passed = testCase.expectedLogs.every((expectedLog) =>
                  result.logs.some((entry) => entry.text.includes(expectedLog)),
                );
              }
              if (!passed) {
                if (result.status !== testCase.expectedStatus) {
                  details = "O status HTTP não corresponde ao esperado. Dica: " + help;
                } else if (
                  testCase.expectedBody !== undefined &&
                  !isEqual(result.body, testCase.expectedBody)
                ) {
                  const difference = findDifference(result.body, testCase.expectedBody, "resposta");
                  details = "Confira o campo " + difference + ". Dica: " + help;
                } else if (testCase.expectedEmptyBody && result.body !== undefined) {
                  details = "A resposta deveria estar sem corpo. Dica: " + help;
                } else if (
                  testCase.expectedState !== undefined &&
                  !isEqual(result.state, testCase.expectedState)
                ) {
                  details = "Confira se os dados foram atualizados corretamente. Dica: " + help;
                } else if (
                  testCase.expectedNext !== undefined &&
                  result.nextCalled !== testCase.expectedNext
                ) {
                  details = "Confira se o middleware continua o fluxo. Dica: " + help;
                } else if (testCase.expectedLogs) {
                  details = "Confira os dados registrados pelo middleware. Dica: " + help;
                } else {
                  details = "Revise a resposta desta rota. Dica: " + help;
                }
              }
            } catch (error) {
              details = (error && error.message ? error.message : String(error)) +
                "\\nDica: " + help;
            }
            if (passed) passedCount += 1;
            self.postMessage({
              type: "verification-result",
              passed,
              name: testCase.name,
              details,
            });
          }
          self.postMessage({
            type: "verification-summary",
            passed: passedCount,
            total: suite.cases.length,
          });
        }
        self.postMessage({ type: "done" });
      } catch (error) {
        const message = error && error.message ? error.message : String(error);
        self.postMessage({
          type: "error",
          text: message + "\\nDica: " + help,
        });
      }
    };
  `;
  const workerUrl = URL.createObjectURL(new Blob([workerSource], { type: "text/javascript" }));
  const worker = new Worker(workerUrl);
  activeWorkers.set(card, worker);

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(timeoutId);
    worker.terminate();
    URL.revokeObjectURL(workerUrl);
    if (activeWorkers.get(card) === worker) {
      activeWorkers.delete(card);
    }
    actionButtons.forEach((actionButton) => {
      actionButton.disabled = false;
    });
    button.innerHTML = '<span aria-hidden="true">✓</span> Verificar solução';
  };

  const timeoutId = setTimeout(() => {
    appendConsoleLine(
      output,
      "error",
      "Tempo limite excedido. Verifique loops ou operações assíncronas pendentes.",
    );
    finish();
  }, 10000);

  worker.onmessage = (event) => {
    if (event.data.type === "verification-result") {
      const marker = event.data.passed ? "✓" : "✗";
      const details = event.data.details ? `\n${event.data.details}` : "";
      appendConsoleLine(
        output,
        event.data.passed ? "pass" : "fail",
        `${marker} ${event.data.name}${details}`,
      );
    } else if (event.data.type === "verification-summary") {
      appendConsoleLine(
        output,
        event.data.passed === event.data.total ? "pass summary" : "fail summary",
        `Resultado: ${event.data.passed}/${event.data.total} testes passaram.`,
      );
      if (
        event.data.passed === event.data.total &&
        source === getEditorSource(card)
      ) {
        verifiedSolutions.set(challengeId, source);
      } else {
        verifiedSolutions.delete(challengeId);
      }
      updateCompletionAvailability(card);
    } else if (event.data.type === "error") {
      appendConsoleLine(output, "error", event.data.text);
      finish();
    } else if (event.data.type === "done") {
      finish();
    }
  };

  worker.onerror = (event) => {
    appendConsoleLine(output, "error", event.message || "Não foi possível executar este código.");
    finish();
  };

  worker.postMessage({
    source,
    challengeId,
    suite: verificationSuites[challengeId],
    help: verificationHelp[challengeId],
  });
}

function appendConsoleLine(output, level, text) {
  const line = document.createElement("span");
  line.className = `console-line ${level}`;
  line.textContent = text;
  output.append(line);
}

list.addEventListener("input", (event) => {
  if (!event.target.matches(".code-editor")) return;
  const card = event.target.closest(".challenge-card");
  const challengeId = card.dataset.id;
  verifiedSolutions.delete(challengeId);
  updateCompletionAvailability(card);
  savedState[challengeId] = {
    ...savedState[challengeId],
    code: event.target.value,
  };
  saveState();
});

list.addEventListener("keydown", (event) => {
  if (event.target.matches(".code-editor") && event.key === "Tab") {
    event.preventDefault();
    const editor = event.target;
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    editor.setRangeText("  ", start, end, "end");
    editor.dispatchEvent(new Event("input", { bubbles: true }));
  }

  if (
    event.target.matches(".code-editor") &&
    event.key === "Enter" &&
    (event.ctrlKey || event.metaKey)
  ) {
    event.preventDefault();
    const card = event.target.closest(".challenge-card");
    card.querySelector(".verify-button").click();
  }
});

list.addEventListener("click", (event) => {
  const card = event.target.closest(".challenge-card");
  if (!card) return;

  if (event.target.closest(".verify-button")) {
    runJavaScript(card);
  }

  if (event.target.matches(".clear-console")) {
    card.querySelector(".console-output").replaceChildren();
  }

  if (event.target.matches(".reset-button")) {
    const challenge = challenges.find((item) => item.id === card.dataset.id);
    setEditorSource(card, challenge.starter);
    verifiedSolutions.delete(challenge.id);
    savedState[challenge.id] = {
      ...savedState[challenge.id],
      code: challenge.starter,
    };
    saveState();
    updateCompletionAvailability(card);
  }

  if (event.target.matches(".complete-button")) {
    const challengeId = card.dataset.id;
    const isComplete = savedState[challengeId]?.complete === true;
    if (
      !isComplete &&
      verifiedSolutions.get(challengeId) !== getEditorSource(card)
    ) {
      appendConsoleLine(
        card.querySelector(".console-output"),
        "warn",
        "Todos os testes precisam passar antes de marcar o desafio como concluído.",
      );
      return;
    }
    savedState[challengeId] = {
      ...savedState[challengeId],
      complete: !isComplete,
    };
    saveState();
    updateProgress();
  }
});

newRoundButton.addEventListener("click", startNewRound);
categoryFilter.addEventListener("change", () => {
  renderChallenges();
  if (categoryFilter.value === "all") {
    roundStatus.textContent = "Exibindo a rodada atual.";
  } else {
    const categoryName = categoryFilter.value === "api" ? "Node & API" : "Lógica";
    const categoryCount = challenges.filter(
      (challenge) => challenge.category === categoryFilter.value,
    ).length;
    roundStatus.textContent = `Exibindo os ${categoryCount} desafios de ${categoryName}.`;
  }
});
startNewRound();
