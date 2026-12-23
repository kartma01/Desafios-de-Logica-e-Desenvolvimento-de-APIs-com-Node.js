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
        explanation: "Confere se idade é um número inteiro, sem aceitar texto numérico ou fração. O exercício também exige que ela seja maior que zero.",
        example: "Number.isInteger(idade) && idade > 0",
      },
      {
        name: "&&",
        explanation: "Combine a validação do tipo com a verificação de conteúdo para aceitar somente nomes em texto que não sejam vazios após trim().",
        example: 'typeof nome === "string" && nome.trim().length > 0',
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
        explanation: "filter() percorre os produtos e devolve outro array apenas com os que têm estoque disponível. A lista recebida permanece intacta.",
        example: "lista.filter((produto) => produto.estoque > 0)",
      },
      {
        name: "Propriedade do produto",
        explanation: "Cada elemento é um objeto. Leia a propriedade estoque do produto atual para decidir se ele deve permanecer no resultado.",
        example: "produto.estoque",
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
    requirements: "Complete POST /tarefas. O ambiente fornece o array tarefas com registros iniciais; use essa lista sem redeclará-la. A nova tarefa deve ter id numérico, titulo e concluida igual a false.",
    rules: [
      "O título recebido deve ter conteúdo.",
      "Título ausente ou inválido deve gerar status 400.",
      "Uma tarefa válida deve ser adicionada à lista e devolvida como objeto completo com status 201.",
      "A tarefa criada deve ter id numérico, titulo e concluida igual a false.",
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
        explanation: "Envia a tarefa criada em JSON com status 201. Para título ausente ou inválido, o exercício pede status 400.",
        example: "return res.status(201).json(novaTarefa)",
      },
      {
        name: "tarefas.push()",
        explanation: "push() acrescenta a tarefa válida ao fim da lista. Faça isso somente depois de validar o título.",
        example: "tarefas.push(novaTarefa)",
      },
    ],
    starter: `const express = require("express");
const app = express();

app.use(express.json());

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
    requirements: "Complete GET /tarefas/:id. O ambiente fornece o array tarefas com registros iniciais; procure nele sem criar outra lista.",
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
        explanation: "O valor de req.params.id chega como texto. Number() o converte para que possa ser comparado aos IDs numéricos da lista.",
        example: "Number(req.params.id)",
      },
      {
        name: "find() e 404",
        explanation: "find() devolve a tarefa correspondente ou undefined. Use esse resultado para distinguir uma busca bem-sucedida de um ID inexistente.",
        example: "const tarefa = tarefas.find((item) => item.id === id)",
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
    requirements: "Complete PATCH /tarefas/:id/concluir. O ambiente fornece o array tarefas com registros iniciais; atualize nele a tarefa encontrada.",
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
        explanation: "Depois de localizar a tarefa, atualize somente o campo pedido. Os demais dados do objeto devem ser preservados.",
        example: "tarefa.concluida = true",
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
    requirements: "Complete o filtro de GET /tarefas usando concluida. O ambiente fornece o array tarefas com registros iniciais; use-o sem redeclará-lo.",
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
        example: '"/tarefas?concluida=true"',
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
    requirements: "Complete POST /tarefas. O ambiente fornece o array tarefas com registros iniciais; use essa lista sem redeclará-la. A tarefa criada deve ter id numérico, titulo normalizado e concluida igual a false.",
    rules:
      ["O título deve ser um texto com conteúdo.", "O título ausente, vazio, com apenas espaços ou numérico deve gerar status 400.", "O título válido deve ser salvo sem espaços nas pontas.", "Uma tarefa criada deve ter id numérico, titulo normalizado e concluida igual a false.", "Devolva o objeto completo da tarefa com status 201."],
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
    requirements: "Complete PATCH /tarefas/:id. O ambiente fornece o array tarefas com registros iniciais; altere nele somente a tarefa indicada.",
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
        example: "const id = req.params.id; const titulo = req.body.titulo",
      },
      {
        name: "find()",
        explanation: "find() devolve a primeira tarefa que combina com o ID. Se o resultado for undefined, não há tarefa para atualizar.",
        example: "tarefas.find((item) => item.id === id)",
      },
      {
        name: "Validação e trim()",
        explanation: "Antes de atualizar, confira se o título é um texto com conteúdo. trim() remove os espaços das pontas do título que será guardado.",
        example: 'typeof titulo === "string" && titulo.trim().length > 0',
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
    requirements: "Complete DELETE /tarefas/:id. O ambiente fornece o array tarefas com registros iniciais; remova dele somente a tarefa indicada.",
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
        name: "findIndex()",
        explanation: "findIndex() devolve a posição da tarefa correspondente. Se não encontrar o ID, devolve -1, que permite responder 404 sem remover outro item.",
        example: "const indice = tarefas.findIndex((item) => item.id === id)",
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
    requirements: "Complete GET /tarefas/resumo usando o array tarefas fornecido pelo ambiente.",
    rules:
      ["Informe a quantidade total de tarefas.", "Informe quantas tarefas estão concluídas.", "Informe quantas tarefas estão pendentes.", "A soma das conclusões e pendências deve corresponder ao total."],
    goals: ["reduce()", "Acumulador", "res.json()"],
    concepts: [
      {
        name: "reduce()",
        explanation: "reduce() percorre cada tarefa e atualiza um único objeto de contagens, que será enviado ao cliente.",
        example: "tarefas.reduce((total, tarefa) => { /* atualiza as contagens */ return total; }, inicial)",
      },
      {
        name: "Acumulador",
        explanation: "É onde você guarda as contagens enquanto percorre a lista. Ele começa zerado e muda a cada tarefa analisada.",
        example: "const resumo = { quantidade: 0, concluidas: 0, pendentes: 0 }",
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
    requirements: "Complete a validação de GET /tarefas usando o array tarefas fornecido pelo ambiente.",
    rules:
      ["Sem parâmetro, todas as tarefas devem ser devolvidas.", "Somente os textos true e false são aceitos.", "Qualquer outro texto deve responder 400.", "O filtro válido deve manter uma lista como resultado."],
    goals: ["req.query", "Validação", "Booleanos"],
    concepts: [
      {
        name: "req.query",
        explanation: "O Express coloca em req.query os valores que vêm depois de ? na URL. concluida pode estar ausente ou ser um dos textos aceitos.",
        example: 'req.query.concluida === "false"',
      },
      {
        name: "Comparação estrita",
        explanation: "Compare o valor com os textos permitidos antes de convertê-lo. Assim, valores como talvez não são tratados como false.",
        example: 'concluida !== "true" && concluida !== "false"',
      },
      {
        name: "400 Bad Request",
        explanation: "Esse status avisa que há algo errado no pedido, como um filtro que a API não aceita.",
        example: "res.status(400).json({ erro: mensagem })",
      },
      {
        name: "Valide antes de filtrar",
        explanation: "A ausência do parâmetro significa devolver a lista completa. Quando ele existir, valide-o antes de selecionar o estado booleano.",
        example: "if (concluida === undefined) { return res.json(tarefas) }",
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
        explanation: "Essas propriedades identificam o método HTTP e o caminho solicitado. Juntas, formam o registro pedido pelo exercício.",
        example: "console.log(req.method, req.path)",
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

const addedGoalNames = {
  arrays: "Arrays e iteração",
  conditions: "Condições",
  numbers: "Números e validação",
  strings: "Textos e normalização",
  objects: "Objetos e propriedades",
  filter: "filter()",
  reduce: "reduce() e acumulador",
  sort: "sort() e desempate",
  express: "Rotas do Express",
  body: "req.body",
  params: "req.params",
  query: "req.query",
  status: "Respostas HTTP",
  middleware: "Middleware e next()",
  mutation: "Atualização consistente",
  sorting: "Ordenação e paginação",
  errors: "Tratamento de erros no Express",
};

const challengeConcepts = {
  "totalizar-itens-pedido": [
    {
      name: "reduce() para somar subtotais",
      explanation: "reduce() percorre os itens e mantém a soma em um acumulador. Cada contribuição é o preço multiplicado pela quantidade.",
      example: "itens.reduce((total, item) => total + item.preco * item.quantidade, 0)",
    },
    {
      name: "Validar números finitos",
      explanation: "Number.isFinite() rejeita texto, NaN e infinito. Como o desafio aceita zero, mas não negativos, valide cada preço e quantidade antes de somar.",
      example: "Number.isFinite(item.preco) && item.preco >= 0",
    },
  ],
  "classificar-resultado": [
    {
      name: "Conferir inteiro e faixa",
      explanation: "Number.isInteger() exclui notas decimais; as comparações de limite também garantem que a nota fique de 0 a 100, inclusive.",
      example: "Number.isInteger(nota) && nota >= 0 && nota <= 100",
    },
    {
      name: "Condições por intervalo",
      explanation: "Use condições em ordem para separar as faixas. Os limites 50 e 70 pertencem às faixas que começam nesses valores.",
      example: "nota < 50",
    },
  ],
  "converter-duracao": [
    {
      name: "Divisão inteira e resto",
      explanation: "Math.floor() obtém os minutos completos; o operador % encontra os segundos que sobraram depois de contar esses minutos.",
      example: "const minutos = Math.floor(segundos / 60); const restante = segundos % 60",
    },
    {
      name: "Objeto de resultado",
      explanation: "O retorno reúne as duas partes da duração em propriedades nomeadas, conforme o formato solicitado.",
      example: "const duracao = { minutos: valor, segundos: restante }",
    },
    {
      name: "Validar duração",
      explanation: "A entrada precisa ser um inteiro não negativo. Frações e números negativos não representam uma duração válida neste exercício.",
      example: "Number.isInteger(segundos) && segundos >= 0",
    },
  ],
  "contar-ocorrencias": [
    {
      name: "Percorrer uma lista",
      explanation: "Um laço permite examinar cada posição e manter a contagem das correspondências encontradas.",
      example: "for (let i = 0; i < lista.length; i += 1) { /* analisa lista[i] */ }",
    },
    {
      name: "Comparação estrita e contador",
      explanation: "=== compara valor e tipo, então o número 2 não é igual ao texto \"2\". A contagem só aumenta quando a comparação é verdadeira.",
      example: "if (lista[i] === valor) { quantidade += 1 }",
    },
  ],
  "menor-valor-lista": [
    {
      name: "Comparar valores sem ordenar",
      explanation: "Mantenha o menor valor encontrado enquanto percorre o array. Assim, a ordem recebida não precisa ser modificada.",
      example: "if (lista[i] < menor) { menor = lista[i] }",
    },
    {
      name: "Validar números finitos",
      explanation: "Number.isFinite() confirma que cada elemento é um número utilizável. O desafio aceita negativos, mas não texto, NaN ou infinito.",
      example: "Number.isFinite(lista[i])",
    },
  ],
  "separar-pares-impares": [
    {
      name: "Resto da divisão",
      explanation: "O resto da divisão por 2 distingue números pares e ímpares. O resto zero indica par, inclusive para zero e números negativos.",
      example: "numero % 2 === 0",
    },
    {
      name: "Adicionar aos grupos",
      explanation: "push() acrescenta cada valor ao grupo correspondente e mantém a ordem em que os números são percorridos.",
      example: "pares.push(numero)",
    },
    {
      name: "Estruturar o retorno",
      explanation: "O resultado precisa ser um objeto com os dois arrays nomeados, mesmo que um ou ambos estejam vazios.",
      example: "const grupos = { pares: pares, impares: impares }",
    },
  ],
  "gerar-iniciais": [
    {
      name: "Normalizar e separar palavras",
      explanation: "trim() remove espaços das pontas; split() com expressão de espaços divide o nome mesmo quando há espaços repetidos.",
      example: 'nome.trim().split(/\\s+/)',
    },
    {
      name: "Primeira letra e maiúsculas",
      explanation: "A propriedade de índice 0 acessa a primeira letra de cada palavra; toUpperCase() converte essa letra para maiúscula.",
      example: "palavra[0].toUpperCase()",
    },
    {
      name: "Validar o tipo",
      explanation: "Confira se a entrada é string antes de chamar métodos de texto. Depois da limpeza, texto sem palavras deve resultar em string vazia.",
      example: 'typeof nome === "string"',
    },
  ],
  "consolidar-estoque-depositos": [
    {
      name: "reduce() para acumular quantidades",
      explanation: "Cada depósito contém uma lista de produtos. reduce() percorre uma dessas listas e acumula quantidades; o agrupamento final ainda precisa considerar o código.",
      example: "deposito.reduce((total, produto) => total + produto.quantidade, 0)",
    },
    {
      name: "Agrupar por código e somar",
      explanation: "Procure no resultado se o código já apareceu. Atualize a quantidade existente ou crie o primeiro registro para esse código.",
      example: "resultado.find((item) => item.codigo === produto.codigo)",
    },
    {
      name: "Manter a ordem de primeira aparição",
      explanation: "A saída deve seguir a ordem em que cada código surgiu, sem criar outra entrada para códigos repetidos.",
      example: "resultado.push({ codigo, quantidade })",
    },
  ],
  "contar-votos-por-opcao": [
    {
      name: "Inicializar opções permitidas",
      explanation: "Crie uma contagem começando em zero para cada opção, inclusive para aquelas que não receberem votos.",
      example: "contagem[opcao] = 0",
    },
    {
      name: "Validar e contar cada voto",
      explanation: "Antes de incrementar, confira se o voto pertence às opções cadastradas. Um voto desconhecido invalida o resultado inteiro.",
      example: "opcoes.includes(voto)",
    },
    {
      name: "Contagem em objeto",
      explanation: "As opções podem ser usadas como chaves de um objeto, e o valor de cada chave guarda o total de votos.",
      example: "contagem[voto] += 1",
    },
  ],
  "ordenar-ranking-participantes": [
    {
      name: "Comparador de critérios",
      explanation: "sort() recebe uma função que define a ordem. Compare primeiro vitórias em ordem decrescente e, em empate, pontos também em ordem decrescente.",
      example: "b.vitorias - a.vitorias",
    },
    {
      name: "Desempate estável",
      explanation: "Quando vitórias e pontos empatam, o comparador deve indicar igualdade para preservar a ordem original de inscrição.",
      example: "b.pontos - a.pontos",
    },
    {
      name: "Ordenar sem alterar a entrada",
      explanation: "sort() altera o array em que é chamado. Faça a ordenação em uma cópia para devolver outro array e preservar participantes.",
      example: "[...participantes].sort(comparar)",
    },
  ],
  "calcular-fatura-com-descontos": [
    {
      name: "Somar subtotais",
      explanation: "Cada linha contribui com preço vezes quantidade. O subtotal acumula esses valores antes de considerar desconto e frete.",
      example: "subtotal += item.preco * item.quantidade",
    },
    {
      name: "Aplicar limite do desconto",
      explanation: "A condição inclui o valor exato de R$ 100. O frete entra no total depois de calcular o desconto sobre o subtotal.",
      example: "if (subtotal >= 100) { desconto = subtotal * 0.1 }",
    },
    {
      name: "Arredondar para centavos",
      explanation: "O resultado precisa ter duas casas decimais. Arredonde os valores calculados para representar centavos no retorno.",
      example: "Number(valor.toFixed(2))",
    },
  ],
  "encontrar-horarios-comuns": [
    {
      name: "Verificar presença nas duas listas",
      explanation: "includes() verifica se um horário da primeira lista também aparece na segunda.",
      example: "listaB.includes(horario)",
    },
    {
      name: "Preservar ordem e evitar repetição",
      explanation: "Percorra listaA na ordem recebida e só adicione um horário comum se ele ainda não estiver no resultado.",
      example: "if (!resultado.includes(horario)) resultado.push(horario)",
    },
  ],
  "identificar-numeros-ausentes": [
    {
      name: "Percorrer um intervalo inclusivo",
      explanation: "O laço começa em inicio e também precisa analisar fim. Cada inteiro nesse intervalo é um candidato à saída.",
      example: "for (let numero = inicio; numero <= fim; numero += 1) { /* verifica numero */ }",
    },
    {
      name: "Conferir se o número está na lista",
      explanation: "includes() permite verificar quais números do intervalo já aparecem nos dados recebidos.",
      example: "lista.includes(numero)",
    },
    {
      name: "Validar os limites",
      explanation: "Os dois limites devem ser inteiros e inicio não pode ser maior que fim; não há uma regra que exija limites positivos.",
      example: "Number.isInteger(inicio) && inicio <= fim",
    },
  ],
  "validar-reserva-em-lote": [
    {
      name: "Validar cada quantidade",
      explanation: "Cada reserva precisa ter quantidade inteira e positiva. Um único item inválido faz o lote inteiro ser recusado.",
      example: "Number.isInteger(reserva.quantidade) && reserva.quantidade > 0",
    },
    {
      name: "Somar as quantidades",
      explanation: "Some as quantidades de todas as reservas antes de decidir se o lote inteiro cabe na capacidade.",
      example: "reservas.reduce((total, reserva) => total + reserva.quantidade, 0)",
    },
    {
      name: "Resultado booleano",
      explanation: "A função aceita o lote somente quando as quantidades são válidas e o total não ultrapassa a capacidade.",
      example: "reservasValidas && total <= capacidade",
    },
  ],
  "calcular-pontos-fidelidade": [
    {
      name: "Validar pontos inteiros não negativos",
      explanation: "Saldo, ganhos e resgate precisam ser inteiros e não podem ser negativos.",
      example: "Number.isInteger(ganhos) && ganhos >= 0",
    },
    {
      name: "Calcular saldo disponível",
      explanation: "Some o saldo atual aos pontos ganhos antes de conferir se o resgate cabe. O resultado final não pode ficar abaixo de zero.",
      example: "saldo + ganhos - resgate",
    },
    {
      name: "Conferir limite do resgate",
      explanation: "O resgate pode usar todo o saldo disponível, mas não pode ultrapassá-lo.",
      example: "resgate <= saldo + ganhos",
    },
  ],
  "saudacao-por-horario": [
    {
      name: "Ler e converter query param",
      explanation: "req.query.hora chega como texto. Converta para número e valide que seja um inteiro entre 0 e 23.",
      example: "const horaNumerica = Number(req.query.hora)",
    },
    {
      name: "Separar faixas de horário",
      explanation: "Use condições para distinguir manhã, tarde e noite. A faixa da noite atravessa a meia-noite: inclui horas a partir de 18 e até 4.",
      example: "hora >= 18 || hora <= 4",
    },
    {
      name: "Responder sucesso ou erro",
      explanation: "Envie status 200 com o campo saudacao para uma hora válida e status 400 com erro para valor ausente ou inválido.",
      example: "res.status(200).json({ saudacao: texto })",
    },
  ],
  "buscar-tarefas-por-texto": [
    {
      name: "Normalizar texto de busca",
      explanation: "trim() remove espaços das pontas e toLowerCase() permite comparar sem diferenciar maiúsculas e minúsculas.",
      example: "q.trim().toLowerCase()",
    },
    {
      name: "Busca parcial com filter()",
      explanation: "includes() encontra o termo no meio do título. filter() devolve uma nova lista e não modifica tarefas.",
      example: "tarefa.titulo.trim().toLowerCase().includes(busca)",
    },
    {
      name: "Tratar busca vazia",
      explanation: "Verifique se q existe e se sobra conteúdo depois de trim() antes de procurar; caso contrário, responda 400.",
      example: 'typeof q === "string" && q.trim().length > 0',
    },
  ],
  "paginar-listagem-tarefas": [
    {
      name: "Valores padrão da página",
      explanation: "Quando pagina ou limite não são enviados, use os padrões do exercício: página 1 e limite 2.",
      example: "const paginaAtual = Number(pagina || 1)",
    },
    {
      name: "Validar parâmetros numéricos",
      explanation: "Query params chegam como texto. Converta e confirme que página e limite são inteiros positivos antes de selecionar resultados.",
      example: "Number.isInteger(limiteNumerico) && limiteNumerico > 0",
    },
    {
      name: "Selecionar os resultados da página",
      explanation: "slice() recorta uma parte do array sem alterá-lo. Calcule o início com base na página e no limite.",
      example: "tarefas.slice(inicio, inicio + limiteNumerico)",
    },
  ],
  "cadastrar-usuario-email-unico": [
    {
      name: "Validar campos do corpo",
      explanation: "req.body fornece nome e email. Cada campo precisa ser texto e conter algo além de espaços nas pontas.",
      example: 'typeof nome === "string" && nome.trim().length > 0',
    },
    {
      name: "Comparar e-mails sem diferenciar caixa",
      explanation: "O ambiente fornece o array usuarios, que pode já conter cadastros. Compare o e-mail recebido com os e-mails dessa lista sem diferenciar maiúsculas de minúsculas; não crie outro array.",
      example: "usuario.email.toLowerCase() === email.toLowerCase()",
    },
    {
      name: "Guardar e responder",
      explanation: "Depois das validações, guarde no array fornecido o usuário com nome e e-mail como foram recebidos. Devolva esse mesmo usuário com status 201.",
      example: "usuarios.push({ nome, email })",
    },
  ],
  "criar-pedido-com-itens": [
    {
      name: "Validar uma lista de itens",
      explanation: "O pedido exige ao menos um item. Para cada um, confira quantidade inteira positiva e produto correspondente.",
      example: "Number.isInteger(item.quantidade) && item.quantidade > 0",
    },
    {
      name: "Localizar produto e usar seu preço",
      explanation: "find() localiza o produto pelo produtoId. O total usa o preço cadastrado multiplicado pela quantidade solicitada.",
      example: "produtos.find((produto) => produto.id === item.produtoId)",
    },
    {
      name: "Não alterar o estoque",
      explanation: "Este exercício calcula e registra o pedido, mas o estoque deve permanecer igual. Leia o preço sem diminuir a propriedade estoque.",
      example: "total += produto.preco * item.quantidade",
    },
  ],
  "transicionar-status-pedido": [
    {
      name: "Ler o ID e o novo status",
      explanation: "O ID vem como texto em req.params e o status desejado vem no corpo da requisição.",
      example: "Number(req.params.id)  |  req.body.status",
    },
    {
      name: "Validar transições permitidas",
      explanation: "Compare o estado atual com o novo estado. Só aceite pendente para pago ou pago para enviado.",
      example: 'pedido.status === "pendente" && novoStatus === "pago"',
    },
    {
      name: "Atualizar após validar",
      explanation: "Altere o status somente depois de encontrar o pedido e confirmar a transição; caso contrário, mantenha o objeto intacto.",
      example: "pedido.status = novoStatus",
    },
  ],
  "ajustar-estoque-produto": [
    {
      name: "Localizar o produto",
      explanation: "Converta o ID da URL em número para procurar o produto pelo identificador numérico.",
      example: "produtos.find((produto) => produto.id === id)",
    },
    {
      name: "Validar operação e quantidade",
      explanation: "Aceite somente entrada ou saida e uma quantidade inteira positiva antes de calcular o novo saldo.",
      example: 'operacao === "entrada" || operacao === "saida"',
    },
    {
      name: "Impedir saldo negativo",
      explanation: "Uma saída só pode ser aplicada se houver unidades suficientes. Uma entrada soma a quantidade ao estoque atual.",
      example: "produto.estoque - quantidade >= 0",
    },
  ],
  "listar-pedidos-usuario": [
    {
      name: "Confirmar que o usuário existe",
      explanation: "find() permite diferenciar um usuário ausente de um usuário válido que ainda não tem pedidos.",
      example: "usuarios.find((usuario) => usuario.id === id)",
    },
    {
      name: "Filtrar pedidos pelo proprietário",
      explanation: "filter() cria a lista com pedidos cujo usuarioId corresponde ao ID solicitado, sem incluir pedidos de outras pessoas.",
      example: "pedidos.filter((pedido) => pedido.usuarioId === id)",
    },
    {
      name: "Distinguir 404 de lista vazia",
      explanation: "Use 404 somente quando o usuário não existe. Para usuário existente sem pedidos, devolva [] com status 200.",
      example: "return res.status(200).json(pedidosDoUsuario)",
    },
  ],
  "validar-id-middleware": [
    {
      name: "Validar o ID recebido na URL",
      explanation: "req.params.id chega como texto. Converta o valor e confira inteiro positivo; zero, decimal e texto não são aceitos.",
      example: "Number.isInteger(id) && id > 0",
    },
    {
      name: "Continuar ou encerrar o fluxo",
      explanation: "No middleware, responda 400 se o ID for inválido. Para um ID válido, chame next() para a rota continuar.",
      example: "if (valido) next()",
    },
  ],
  "adicionar-favorito-usuario": [
    {
      name: "Validar os dois recursos",
      explanation: "Antes de criar a relação, procure o usuário pelo ID da rota e o produto pelo produtoId do corpo.",
      example: "usuarios.find((usuario) => usuario.id === usuarioId)",
    },
    {
      name: "Evitar favorito duplicado",
      explanation: "some() verifica se já existe uma relação com o mesmo usuário e produto.",
      example: "favoritos.some((item) => item.usuarioId === usuarioId && item.produtoId === produtoId)",
    },
    {
      name: "Registrar a relação",
      explanation: "Depois das verificações, a relação associa os dois identificadores e pode ser adicionada à lista de favoritos.",
      example: "favoritos.push({ usuarioId, produtoId })",
    },
  ],
  "detectar-conflitos-agenda": [
    {
      name: "Comparar pares uma única vez",
      explanation: "Use dois índices e inicie a segunda comparação depois do primeiro. Assim, cada par aparece uma vez e uma reserva não é comparada consigo mesma.",
      example: "for (let j = i + 1; j < reservas.length; j += 1) { /* compara o par */ }",
    },
    {
      name: "Conferir sobreposição de intervalos",
      explanation: "Dois intervalos se sobrepõem quando cada um começa antes de o outro terminar. A comparação estrita deixa horários que só se encostam fora do conflito.",
      example: "a.inicio < b.fim && b.inicio < a.fim",
    },
    {
      name: "Devolver os IDs do par",
      explanation: "Cada conflito deve ser representado pelos identificadores das duas reservas comparadas.",
      example: "conflitos.push([a.id, b.id])",
    },
  ],
  "consolidar-itens-carrinho": [
    {
      name: "reduce() para consolidar linhas",
      explanation: "reduce() mantém um array acumulador. Para cada linha, procure o produto nele e atualize a quantidade ou inclua a primeira ocorrência.",
      example: "resultado.find((atual) => atual.produtoId === item.produtoId)",
    },
    {
      name: "Somar quantidades e conferir preço",
      explanation: "Para um produto repetido, some a quantidade apenas se o preço for igual ao da primeira linha; preços divergentes invalidam o carrinho.",
      example: "itemExistente.quantidade += item.quantidade",
    },
    {
      name: "Preservar a lista original",
      explanation: "Monte novos registros no array de saída em vez de alterar diretamente as linhas recebidas.",
      example: "resultado.push({ produtoId, quantidade, preco })",
    },
  ],
  "agrupar-vendas-por-cliente": [
    {
      name: "Acumulador de vendas por cliente",
      explanation: "Ao percorrer as vendas com reduce(), mantenha um resumo por cliente no acumulador e atualize-o a cada nova venda.",
      example: "resumo.quantidade += 1",
    },
    {
      name: "Acumular quantidade e valor",
      explanation: "Cada venda aumenta em um a quantidade e soma seu valor ao total daquele cliente.",
      example: "resumo.total += venda.valor",
    },
    {
      name: "Comparar o total com a meta",
      explanation: "A meta é alcançada também quando o total é exatamente igual a ela.",
      example: "resumo.total >= meta",
    },
  ],
  "distribuir-estoque-entre-pedidos": [
    {
      name: "Ordenar por prioridade",
      explanation: "Prioridade numérica menor vem primeiro. Em empate, mantenha a ordem original dos pedidos.",
      example: "[...pedidos].sort((a, b) => a.prioridade - b.prioridade)",
    },
    {
      name: "Alocar o pedido por inteiro",
      explanation: "Compare a quantidade solicitada com o estoque restante. Só desconte o pedido completo quando houver saldo suficiente.",
      example: "if (pedido.quantidade <= estoqueRestante) { /* atende o pedido */ }",
    },
    {
      name: "Preservar entradas e montar o retorno",
      explanation: "Classifique IDs atendidos e recusados e devolva o saldo restante sem modificar o array de pedidos recebido.",
      example: "{ atendidos, recusados, estoqueRestante }",
    },
  ],
  "ordenar-rotas-estaticas-dinamicas": [
    {
      name: "Ordem de registro das rotas",
      explanation: "Registre primeiro o caminho específico /produtos/ativos. Uma rota dinâmica como /produtos/:id pode capturar esse trecho se vier antes.",
      example: 'app.get("/produtos/ativos", handler)',
    },
    {
      name: "Ler e validar o parâmetro",
      explanation: "Na rota dinâmica, req.params.id chega como texto. Converta e aceite somente inteiro positivo.",
      example: "Number.isInteger(id) && id > 0",
    },
    {
      name: "Diferenciar respostas",
      explanation: "A rota estática devolve o indicador ativos; a dinâmica devolve o ID numérico ou status 400 para ID inválido.",
      example: "res.status(200).json({ id })",
    },
  ],
  "listar-produtos-com-filtros-combinados": [
    {
      name: "Aplicar filtros em conjunto",
      explanation: "filter() permite manter somente produtos que atendam simultaneamente aos critérios enviados, como categoria e preço máximo.",
      example: "produto.categoria === categoria && produto.preco <= precoMax",
    },
    {
      name: "Ordenar por preço sem alterar a fonte",
      explanation: "Quando ordem=preco, compare os valores do menor para o maior. Como sort() altera o array, ordene uma cópia dos resultados filtrados.",
      example: "[...resultados].sort((a, b) => a.preco - b.preco)",
    },
    {
      name: "Paginar resultados filtrados",
      explanation: "Selecione a página depois de filtrar e ordenar. slice() recebe o início e o fim sem modificar a lista.",
      example: "resultados.slice(inicio, inicio + limite)",
    },
  ],
  "middleware-rota-nao-encontrada": [
    {
      name: "Middleware final",
      explanation: "Um middleware registrado depois das rotas recebe as requisições que não foram encerradas por uma rota anterior.",
      example: "app.use((req, res, next) => { /* fallback */ })",
    },
    {
      name: "Encerrar com resposta 404",
      explanation: "Para um caminho desconhecido, envie status 404 e o JSON definido no exercício. A rota /status deve responder antes de chegar ao fallback.",
      example: 'res.status(404).json({ erro: "Rota não encontrada" })',
    },
  ],
  "middleware-tratamento-erros": [
    {
      name: "Encaminhar uma falha",
      explanation: "next(error) interrompe o fluxo normal e encaminha o erro para um middleware de erro registrado no Express.",
      example: 'next(new Error("Falha de teste"))',
    },
    {
      name: "Assinatura do middleware de erro",
      explanation: "O primeiro parâmetro é o erro. A função recebe também req, res e next e deve responder com a mensagem do erro.",
      example: "app.use((err, req, res, next) => { /* resposta */ })",
    },
    {
      name: "Responder erro do servidor",
      explanation: "O cenário pede status 500 para a falha encaminhada; a rota normal /status continua com sua resposta 200.",
      example: "res.status(500).json({ erro: err.message })",
    },
  ],
  "middleware-chave-acesso": [
    {
      name: "Ler cabeçalho da requisição",
      explanation: "Os cabeçalhos ficam em req.headers. Neste exercício, a chave é consultada pelo nome x-chave.",
      example: 'req.headers["x-chave"]',
    },
    {
      name: "Autorizar ou encerrar",
      explanation: "Quando a chave não corresponder ao valor solicitado, responda 401. Só a chave correta deve permitir que o fluxo continue.",
      example: 'const autorizado = chave === "estudo-123"',
    },
    {
      name: "Usar middleware na rota",
      explanation: "Passe o middleware antes do handler final para que ele possa bloquear o pedido ou chamar next().",
      example: 'app.get("/relatorio", verificarChave, handler)',
    },
  ],
  "adicionar-item-a-pedido": [
    {
      name: "Localizar pedido e produto",
      explanation: "Converta o ID da rota e procure os dois registros antes de atualizar o pedido.",
      example: "pedidos.find((pedido) => pedido.id === id)",
    },
    {
      name: "Atualizar ou incluir a linha",
      explanation: "Se produtoId já estiver nos itens, some a nova quantidade; caso contrário, adicione uma linha com os dados do produto.",
      example: "linha.quantidade += quantidade",
    },
    {
      name: "Recalcular sem mexer no estoque",
      explanation: "O total deve refletir todas as quantidades e preços do pedido. Este exercício não desconta estoque.",
      example: "total += item.quantidade * item.preco",
    },
  ],
  "impedir-remocao-produto-com-pedido-ativo": [
    {
      name: "Verificar pedidos ativos",
      explanation: "some() pode verificar se existe pedido pendente ou pago que contenha o produto antes de permitir sua remoção.",
      example: 'pedido.status === "pendente" || pedido.status === "pago"',
    },
    {
      name: "Procurar o produto nos itens",
      explanation: "Cada pedido contém uma lista de itens. A remoção deve ser bloqueada quando um deles tiver o produtoId solicitado.",
      example: "pedido.itens.some((item) => item.produtoId === id)",
    },
    {
      name: "Remover somente após as validações",
      explanation: "Localize a posição do produto e altere a lista apenas quando não houver vínculo ativo; produto ausente responde 404.",
      example: "produtos.splice(indice, 1)",
    },
  ],
  "cancelar-pedido-restaurando-estoque": [
    {
      name: "Validar estado antes da alteração",
      explanation: "Somente um pedido pendente pode ser cancelado. Faça essa verificação antes de atualizar pedido ou produtos.",
      example: 'pedido.status === "pendente"',
    },
    {
      name: "Restaurar unidades dos itens",
      explanation: "Para cada item do pedido, localize o produto correspondente e some a quantidade reservada ao estoque.",
      example: "produto.estoque += item.quantidade",
    },
    {
      name: "Impedir restauração repetida",
      explanation: "Depois de cancelar, o pedido deixa de ser pendente. Essa mudança de estado evita que uma nova tentativa devolva as unidades outra vez.",
      example: 'pedido.status = "cancelado"',
    },
  ],
  "finalizar-compra-estoque-atomico": [
    {
      name: "Validar a compra inteira primeiro",
      explanation: "Confira todos os produtos, quantidades e saldos antes de alterar qualquer estoque. Uma falha deve deixar todos os dados intactos.",
      example: "itens.every((item) => Number.isInteger(item.quantidade) && item.quantidade > 0)",
    },
    {
      name: "Atualizar somente após a validação",
      explanation: "Separe a etapa de conferência da etapa de baixa. Só percorra os itens para descontar estoque quando todos forem válidos.",
      example: "produto.estoque -= item.quantidade",
    },
    {
      name: "Calcular o total da compra",
      explanation: "O total soma o preço cadastrado de cada produto multiplicado pela quantidade comprada.",
      example: "total += produto.preco * item.quantidade",
    },
  ],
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
      { name: "rejeita quantidade negativa", args: [[{ preco: 10, quantidade: -1 }]], expected: null },
      { name: "rejeita preço que não é número", args: [[{ preco: "10", quantidade: 1 }]], expected: null },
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
      { name: "rejeita nota decimal", args: [69.5], expected: null },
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
      { name: "rejeita segundos decimais", args: [1.5], expected: null },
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
      { name: "distingue número de texto", args: [[2, "2", 2], "2"], expected: 1 },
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
      { name: "encontra o menor sem alterar a ordem da lista", args: [[5, -2, 8, 0]], expected: -2, expectedArgs: [[5, -2, 8, 0]] },
      { name: "aceita um único valor", args: [[7]], expected: 7 },
      { name: "retorna null para lista vazia", args: [[]], expected: null },
      { name: "rejeita elemento que não é número", args: [[2, "1"]], expected: null },
      { name: "rejeita entrada que não é lista", args: ["2,1"], expected: null },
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
      { name: "rejeita entrada que não é lista", args: ["2,3"], expected: null },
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
    description: "Implemente consolidarEstoque(depositos), recebendo uma lista de listas de produtos { codigo, quantidade }. codigo deve ser texto com conteúdo e quantidade, número finito não negativo. Devolva um array com um item por código e o total somado, preservando a ordem da primeira ocorrência; dados inválidos resultam em null.",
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
      { name: "rejeita quantidade que não é número", args: [[[{ codigo: "A", quantidade: "2" }]]], expected: null },
      { name: "rejeita código sem conteúdo", args: [[[{ codigo: "   ", quantidade: 2 }]]], expected: null },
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
      { name: "rejeita nome sem conteúdo", args: [[{ nome: "  ", vitorias: 1, pontos: 2 }]], expected: null },
      { name: "rejeita vitórias que não são inteiras", args: [[{ nome: "Ana", vitorias: 1.5, pontos: 2 }]], expected: null },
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
      { name: "rejeita horário que não é texto", args: [["09:00", 10], ["09:00"]], expected: null },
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
    description: "Implemente validarReservas(reservas, capacidade). Devolva true somente para uma lista não vazia, capacidade inteira não negativa e quantidades inteiras positivas cuja soma não exceda a capacidade. Qualquer condição inválida resulta em false.",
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
      { name: "rejeita lote vazio", args: [[], 5], expected: false },
      { name: "rejeita capacidade negativa", args: [[{ quantidade: 1 }], -1], expected: false },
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
      { name: "inclui o início da manhã", method: "GET", path: "/saudacao", query: { hora: "5" }, expectedStatus: 200, expectedBody: { saudacao: "bom dia" } },
      { name: "inclui o fim da manhã", method: "GET", path: "/saudacao", query: { hora: "11" }, expectedStatus: 200, expectedBody: { saudacao: "bom dia" } },
      { name: "inclui o início da tarde", method: "GET", path: "/saudacao", query: { hora: "12" }, expectedStatus: 200, expectedBody: { saudacao: "boa tarde" } },
      { name: "inclui o fim da tarde", method: "GET", path: "/saudacao", query: { hora: "17" }, expectedStatus: 200, expectedBody: { saudacao: "boa tarde" } },
      { name: "inclui o início da noite", method: "GET", path: "/saudacao", query: { hora: "18" }, expectedStatus: 200, expectedBody: { saudacao: "boa noite" } },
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
      { name: "rejeita parâmetro de busca ausente", method: "GET", path: "/tarefas/busca", expectedStatus: 400, expectedBody: { erro: "Busca obrigatória" } },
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
      { name: "devolve lista vazia para página além do fim", method: "GET", path: "/tarefas", query: { pagina: "3", limite: "1" }, expectedStatus: 200, expectedBody: { pagina: 3, limite: 1, resultados: [] } },
      { name: "rejeita página zero", method: "GET", path: "/tarefas", query: { pagina: "0" }, expectedStatus: 400, expectedBody: { erro: "Paginação inválida" } },
      { name: "rejeita limite não inteiro", method: "GET", path: "/tarefas", query: { limite: "1.5" }, expectedStatus: 400, expectedBody: { erro: "Paginação inválida" } },
    ],
  },
  {
    id: "cadastrar-usuario-email-unico", category: "api", difficulty: "medio",
    title: "Cadastrar usuário com e-mail único", subtitle: "Validação de body e duplicidade",
    description: "Crie POST /usuarios recebendo nome e email em req.body. O array usuarios já é fornecido pelo ambiente de testes e pode conter cadastros existentes; use esse array sem redeclará-lo. Valide os campos, compare os e-mails sem diferenciar maiúsculas/minúsculas e siga exatamente os formatos de resposta especificados.",
    goalKeys: ["express", "body", "strings", "status"],
    starter: `app.post("/usuarios", (req, res) => {
  const { nome, email } = req.body;
  // O ambiente de testes fornece usuarios; use esse array sem redeclará-lo.
  ???
});`,
    extra: "Rejeite e-mails duplicados mesmo quando a caixa das letras for diferente.",
    cases: [
      { name: "cadastra usuário válido", method: "POST", path: "/usuarios", body: { nome: "Bia", email: "bia@example.com" }, data: { usuarios: [] }, expectedStatus: 201, expectedBody: { nome: "Bia", email: "bia@example.com" }, expectedState: { usuarios: [{ nome: "Bia", email: "bia@example.com" }] } },
      { name: "rejeita e-mail duplicado sem diferenciar caixa", method: "POST", path: "/usuarios", body: { nome: "Bia", email: "BIA@example.com" }, data: { usuarios: [{ nome: "Ana", email: "bia@example.com" }] }, expectedStatus: 400, expectedBody: { erro: "E-mail inválido ou já cadastrado" }, expectedState: { usuarios: [{ nome: "Ana", email: "bia@example.com" }] } },
      { name: "rejeita nome ausente", method: "POST", path: "/usuarios", body: { email: "bia@example.com" }, data: { usuarios: [] }, expectedStatus: 400, expectedBody: { erro: "E-mail inválido ou já cadastrado" }, expectedState: { usuarios: [] } },
      { name: "rejeita nome composto por espaços", method: "POST", path: "/usuarios", body: { nome: "   ", email: "bia@example.com" }, data: { usuarios: [] }, expectedStatus: 400, expectedBody: { erro: "E-mail inválido ou já cadastrado" }, expectedState: { usuarios: [] } },
      { name: "rejeita e-mail ausente", method: "POST", path: "/usuarios", body: { nome: "Bia" }, data: { usuarios: [] }, expectedStatus: 400, expectedBody: { erro: "E-mail inválido ou já cadastrado" }, expectedState: { usuarios: [] } },
      { name: "rejeita e-mail composto por espaços", method: "POST", path: "/usuarios", body: { nome: "Bia", email: "   " }, data: { usuarios: [] }, expectedStatus: 400, expectedBody: { erro: "E-mail inválido ou já cadastrado" }, expectedState: { usuarios: [] } },
      { name: "rejeita nome que não é texto", method: "POST", path: "/usuarios", body: { nome: 42, email: "bia@example.com" }, data: { usuarios: [] }, expectedStatus: 400, expectedBody: { erro: "E-mail inválido ou já cadastrado" }, expectedState: { usuarios: [] } },
      { name: "rejeita e-mail que não é texto", method: "POST", path: "/usuarios", body: { nome: "Bia", email: 42 }, data: { usuarios: [] }, expectedStatus: 400, expectedBody: { erro: "E-mail inválido ou já cadastrado" }, expectedState: { usuarios: [] } },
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
      { name: "calcula total e registra pedido sem alterar estoque", method: "POST", path: "/pedidos", body: { itens: [{ produtoId: 1, quantidade: 2 }, { produtoId: 2, quantidade: 1 }] }, data: { produtos: [{ id: 1, preco: 10, estoque: 5 }, { id: 2, preco: 3, estoque: 2 }], pedidos: [] }, expectedStatus: 201, expectedBody: { itens: [{ produtoId: 1, quantidade: 2 }, { produtoId: 2, quantidade: 1 }], total: 23 }, expectedState: { produtos: [{ id: 1, preco: 10, estoque: 5 }, { id: 2, preco: 3, estoque: 2 }], pedidos: [{ itens: [{ produtoId: 1, quantidade: 2 }, { produtoId: 2, quantidade: 1 }], total: 23 }] } },
      { name: "rejeita lista vazia sem registrar pedido", method: "POST", path: "/pedidos", body: { itens: [] }, data: { produtos: [], pedidos: [] }, expectedStatus: 400, expectedBody: { erro: "Itens inválidos" }, expectedState: { produtos: [], pedidos: [] } },
      { name: "rejeita produto inexistente sem registrar pedido", method: "POST", path: "/pedidos", body: { itens: [{ produtoId: 99, quantidade: 1 }] }, data: { produtos: [{ id: 1, preco: 10, estoque: 5 }], pedidos: [] }, expectedStatus: 400, expectedBody: { erro: "Itens inválidos" }, expectedState: { produtos: [{ id: 1, preco: 10, estoque: 5 }], pedidos: [] } },
      { name: "rejeita quantidade zero sem registrar pedido", method: "POST", path: "/pedidos", body: { itens: [{ produtoId: 1, quantidade: 0 }] }, data: { produtos: [{ id: 1, preco: 10, estoque: 5 }], pedidos: [] }, expectedStatus: 400, expectedBody: { erro: "Itens inválidos" }, expectedState: { produtos: [{ id: 1, preco: 10, estoque: 5 }], pedidos: [] } },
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
      { name: "avança pedido pago para enviado", method: "PATCH", path: "/pedidos/1/status", body: { status: "enviado" }, data: { pedidos: [{ id: 1, status: "pago" }] }, expectedStatus: 200, expectedBody: { id: 1, status: "enviado" }, expectedState: { pedidos: [{ id: 1, status: "enviado" }] } },
      { name: "rejeita transição não permitida sem alterar pedido", method: "PATCH", path: "/pedidos/1/status", body: { status: "enviado" }, data: { pedidos: [{ id: 1, status: "pendente" }] }, expectedStatus: 400, expectedBody: { erro: "Transição inválida" }, expectedState: { pedidos: [{ id: 1, status: "pendente" }] } },
      { name: "rejeita retorno de enviado para pago sem alterar pedido", method: "PATCH", path: "/pedidos/1/status", body: { status: "pago" }, data: { pedidos: [{ id: 1, status: "enviado" }] }, expectedStatus: 400, expectedBody: { erro: "Transição inválida" }, expectedState: { pedidos: [{ id: 1, status: "enviado" }] } },
      { name: "retorna 404 para pedido ausente sem alterar a lista", method: "PATCH", path: "/pedidos/9/status", body: { status: "pago" }, data: { pedidos: [] }, expectedStatus: 404, expectedBody: { erro: "Pedido não encontrado" }, expectedState: { pedidos: [] } },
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
      { name: "adiciona unidades ao estoque", method: "PATCH", path: "/produtos/1/estoque", body: { operacao: "entrada", quantidade: 3 }, data: { produtos: [{ id: 1, estoque: 2 }] }, expectedStatus: 200, expectedBody: { id: 1, estoque: 5 }, expectedState: { produtos: [{ id: 1, estoque: 5 }] } },
      { name: "retira unidades até zerar o estoque", method: "PATCH", path: "/produtos/1/estoque", body: { operacao: "saida", quantidade: 2 }, data: { produtos: [{ id: 1, estoque: 2 }] }, expectedStatus: 200, expectedBody: { id: 1, estoque: 0 }, expectedState: { produtos: [{ id: 1, estoque: 0 }] } },
      { name: "rejeita saída que deixaria estoque negativo sem alterar saldo", method: "PATCH", path: "/produtos/1/estoque", body: { operacao: "saida", quantidade: 3 }, data: { produtos: [{ id: 1, estoque: 2 }] }, expectedStatus: 400, expectedBody: { erro: "Ajuste inválido" }, expectedState: { produtos: [{ id: 1, estoque: 2 }] } },
      { name: "rejeita quantidade decimal sem alterar saldo", method: "PATCH", path: "/produtos/1/estoque", body: { operacao: "entrada", quantidade: 1.5 }, data: { produtos: [{ id: 1, estoque: 2 }] }, expectedStatus: 400, expectedBody: { erro: "Ajuste inválido" }, expectedState: { produtos: [{ id: 1, estoque: 2 }] } },
      { name: "retorna 404 para produto ausente", method: "PATCH", path: "/produtos/9/estoque", body: { operacao: "entrada", quantidade: 1 }, data: { produtos: [] }, expectedStatus: 404, expectedBody: { erro: "Produto não encontrado" }, expectedState: { produtos: [] } },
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
      { name: "rejeita ID negativo", method: "GET", path: "/itens/-2", expectedStatus: 400, expectedBody: { erro: "ID inválido" } },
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
      { name: "rejeita favorito duplicado sem alterar a lista", method: "POST", path: "/usuarios/1/favoritos", body: { produtoId: 3 }, data: { usuarios: [{ id: 1 }], produtos: [{ id: 3 }], favoritos: [{ usuarioId: 1, produtoId: 3 }] }, expectedStatus: 400, expectedBody: { erro: "Favorito já existe" }, expectedState: { favoritos: [{ usuarioId: 1, produtoId: 3 }] } },
      { name: "rejeita produtoId inválido sem alterar a lista", method: "POST", path: "/usuarios/1/favoritos", body: { produtoId: 0 }, data: { usuarios: [{ id: 1 }], produtos: [{ id: 3 }], favoritos: [] }, expectedStatus: 400, expectedState: { favoritos: [] } },
      { name: "retorna 404 para produto inexistente", method: "POST", path: "/usuarios/1/favoritos", body: { produtoId: 9 }, data: { usuarios: [{ id: 1 }], produtos: [], favoritos: [] }, expectedStatus: 404, expectedBody: { erro: "Usuário ou produto não encontrado" }, expectedState: { favoritos: [] } },
      { name: "retorna 404 para usuário inexistente", method: "POST", path: "/usuarios/9/favoritos", body: { produtoId: 3 }, data: { usuarios: [], produtos: [{ id: 3 }], favoritos: [] }, expectedStatus: 404, expectedBody: { erro: "Usuário ou produto não encontrado" }, expectedState: { favoritos: [] } },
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
      { name: "identifica intervalos aninhados e que começam juntos", args: [[{ id: 1, inicio: 9, fim: 14 }, { id: 2, inicio: 9, fim: 10 }, { id: 3, inicio: 11, fim: 12 }]], expected: [[1, 2], [1, 3]] },
      { name: "não considera horários encostados como conflito", args: [[{ id: 1, inicio: 9, fim: 10 }, { id: 2, inicio: 10, fim: 11 }]], expected: [] },
      { name: "rejeita intervalo invertido", args: [[{ id: 1, inicio: 12, fim: 9 }]], expected: null },
    ],
  },
  {
    id: "consolidar-itens-carrinho", category: "logica", difficulty: "dificil",
    title: "Consolidar itens repetidos do carrinho", subtitle: "Agrupamento sem perder ordem",
    description: "Implemente consolidarCarrinho(itens). Una linhas com o mesmo produtoId, some quantidades e mantenha o preco da primeira ocorrência; preserve a ordem da primeira aparição sem modificar a entrada. Quantidades devem ser inteiros positivos e preços números finitos não negativos; dados inválidos ou preços divergentes resultam em null.",
    goalKeys: ["arrays", "objects", "conditions", "reduce"],
    starter: `function consolidarCarrinho(itens) {
  // Retorne um novo array sem modificar itens.
  return ???;
}`,
    extra: "Teste três linhas do mesmo produto e confirme que a lista original não muda.",
    functions: ["consolidarCarrinho"],
    cases: [
      { name: "agrupa produto repetido e mantém ordem sem alterar o carrinho", args: [[{ produtoId: 2, quantidade: 1, preco: 5 }, { produtoId: 1, quantidade: 2, preco: 3 }, { produtoId: 2, quantidade: 3, preco: 5 }]], expected: [{ produtoId: 2, quantidade: 4, preco: 5 }, { produtoId: 1, quantidade: 2, preco: 3 }], expectedArgs: [[{ produtoId: 2, quantidade: 1, preco: 5 }, { produtoId: 1, quantidade: 2, preco: 3 }, { produtoId: 2, quantidade: 3, preco: 5 }]] },
      { name: "aceita carrinho vazio", args: [[]], expected: [] },
      { name: "rejeita preços divergentes para o mesmo produto", args: [[{ produtoId: 1, quantidade: 1, preco: 5 }, { produtoId: 1, quantidade: 1, preco: 6 }]], expected: null },
      { name: "rejeita quantidade não positiva", args: [[{ produtoId: 1, quantidade: 0, preco: 5 }]], expected: null },
    ],
  },
  {
    id: "agrupar-vendas-por-cliente", category: "logica", difficulty: "dificil",
    title: "Agrupar vendas por cliente", subtitle: "Acumulador e regra de meta",
    description: "Implemente resumirVendas(vendas, meta). Devolva um resumo por cliente com quantidade de vendas, total vendido e atingiuMeta (total >= meta), mantendo a ordem da primeira ocorrência. Valores de venda devem ser finitos e não negativos; meta deve ser finita e positiva; dados inválidos resultam em null.",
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
      { name: "rejeita venda negativa", args: [[{ clienteId: 1, valor: -1 }], 10], expected: null },
    ],
  },
  {
    id: "distribuir-estoque-entre-pedidos", category: "logica", difficulty: "dificil",
    title: "Distribuir estoque entre pedidos", subtitle: "Prioridade, empates e alocação integral",
    description: "Implemente distribuirEstoque(pedidos, estoque). Use estoque inteiro não negativo e pedidos com quantidade inteira positiva e prioridade inteira não negativa. Atenda por prioridade crescente, preservando a ordem em empates; atenda cada pedido inteiro ou recuse. Devolva { atendidos, recusados, estoqueRestante } sem alterar a entrada; dados inválidos resultam em null.",
    goalKeys: ["arrays", "objects", "sort", "mutation"],
    starter: `function distribuirEstoque(pedidos, estoque) {
  // Cada pedido tem id, quantidade e prioridade.
  return ???;
}`,
    extra: "Teste prioridades empatadas e pedido maior que o estoque restante.",
    functions: ["distribuirEstoque"],
    cases: [
      { name: "atende por prioridade sem alterar a lista recebida", args: [[{ id: 1, quantidade: 3, prioridade: 2 }, { id: 2, quantidade: 2, prioridade: 1 }, { id: 3, quantidade: 1, prioridade: 1 }], 3], expected: { atendidos: [2, 3], recusados: [1], estoqueRestante: 0 }, expectedArgs: [[{ id: 1, quantidade: 3, prioridade: 2 }, { id: 2, quantidade: 2, prioridade: 1 }, { id: 3, quantidade: 1, prioridade: 1 }], 3] },
      { name: "recusa pedido quando estoque é insuficiente", args: [[{ id: 1, quantidade: 4, prioridade: 1 }], 3], expected: { atendidos: [], recusados: [1], estoqueRestante: 3 } },
      { name: "rejeita estoque negativo", args: [[], -1], expected: null },
      { name: "rejeita quantidade fracionada", args: [[{ id: 1, quantidade: 1.5, prioridade: 1 }], 3], expected: null },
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
      { name: "combina busca, categoria, preço, ordem e página", method: "GET", path: "/produtos", query: { q: "caneta", categoria: "papelaria", precoMax: "5", ordem: "preco", pagina: "2", limite: "1" }, data: { produtos: [{ id: 1, nome: "Caneta preta", categoria: "papelaria", preco: 2 }, { id: 2, nome: "Caneta azul", categoria: "papelaria", preco: 3 }, { id: 3, nome: "Caneta luxo", categoria: "papelaria", preco: 8 }, { id: 4, nome: "Lápis", categoria: "papelaria", preco: 1 }] }, expectedStatus: 200, expectedBody: { resultados: [{ id: 2, nome: "Caneta azul", categoria: "papelaria", preco: 3 }], pagina: 2, limite: 1 } },
      { name: "usa paginação padrão quando não informada", method: "GET", path: "/produtos", data: { produtos: [{ id: 1, nome: "Caderno", categoria: "papelaria", preco: 10 }, { id: 2, nome: "Livro", categoria: "livro", preco: 20 }] }, expectedStatus: 200, expectedBody: { resultados: [{ id: 1, nome: "Caderno", categoria: "papelaria", preco: 10 }, { id: 2, nome: "Livro", categoria: "livro", preco: 20 }], pagina: 1, limite: 10 } },
      { name: "rejeita preço máximo inválido", method: "GET", path: "/produtos", query: { precoMax: "-1" }, data: { produtos: [] }, expectedStatus: 400, expectedBody: { erro: "Filtros inválidos" } },
      { name: "rejeita página não inteira", method: "GET", path: "/produtos", query: { pagina: "1.5" }, data: { produtos: [] }, expectedStatus: 400, expectedBody: { erro: "Filtros inválidos" } },
      { name: "rejeita limite zero", method: "GET", path: "/produtos", query: { limite: "0" }, data: { produtos: [] }, expectedStatus: 400, expectedBody: { erro: "Filtros inválidos" } },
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
      { name: "soma quantidade do item já existente e recalcula total", method: "POST", path: "/pedidos/1/itens", body: { produtoId: 2, quantidade: 1 }, data: { pedidos: [{ id: 1, itens: [{ produtoId: 2, quantidade: 2, preco: 5 }], total: 10 }], produtos: [{ id: 2, preco: 5, estoque: 8 }] }, expectedStatus: 200, expectedBody: { id: 1, itens: [{ produtoId: 2, quantidade: 3, preco: 5 }], total: 15 }, expectedState: { pedidos: [{ id: 1, itens: [{ produtoId: 2, quantidade: 3, preco: 5 }], total: 15 }], produtos: [{ id: 2, preco: 5, estoque: 8 }] } },
      { name: "inclui produto que ainda não estava no pedido", method: "POST", path: "/pedidos/1/itens", body: { produtoId: 1, quantidade: 2 }, data: { pedidos: [{ id: 1, itens: [{ produtoId: 2, quantidade: 2, preco: 5 }], total: 10 }], produtos: [{ id: 1, preco: 3, estoque: 4 }, { id: 2, preco: 5, estoque: 8 }] }, expectedStatus: 200, expectedBody: { id: 1, itens: [{ produtoId: 2, quantidade: 2, preco: 5 }, { produtoId: 1, quantidade: 2, preco: 3 }], total: 16 }, expectedState: { pedidos: [{ id: 1, itens: [{ produtoId: 2, quantidade: 2, preco: 5 }, { produtoId: 1, quantidade: 2, preco: 3 }], total: 16 }], produtos: [{ id: 1, preco: 3, estoque: 4 }, { id: 2, preco: 5, estoque: 8 }] } },
      { name: "rejeita quantidade inválida sem alterar pedido", method: "POST", path: "/pedidos/1/itens", body: { produtoId: 2, quantidade: 0 }, data: { pedidos: [{ id: 1, itens: [], total: 0 }], produtos: [{ id: 2, preco: 5, estoque: 8 }] }, expectedStatus: 400, expectedBody: { erro: "Item inválido" }, expectedState: { pedidos: [{ id: 1, itens: [], total: 0 }], produtos: [{ id: 2, preco: 5, estoque: 8 }] } },
      { name: "retorna 404 para pedido ausente", method: "POST", path: "/pedidos/9/itens", body: { produtoId: 2, quantidade: 1 }, data: { pedidos: [], produtos: [{ id: 2, preco: 5, estoque: 8 }] }, expectedStatus: 404, expectedBody: { erro: "Pedido ou produto não encontrado" }, expectedState: { pedidos: [], produtos: [{ id: 2, preco: 5, estoque: 8 }] } },
      { name: "retorna 404 para produto ausente sem alterar pedido", method: "POST", path: "/pedidos/1/itens", body: { produtoId: 9, quantidade: 1 }, data: { pedidos: [{ id: 1, itens: [], total: 0 }], produtos: [] }, expectedStatus: 404, expectedBody: { erro: "Pedido ou produto não encontrado" }, expectedState: { pedidos: [{ id: 1, itens: [], total: 0 }], produtos: [] } },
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
      { name: "bloqueia produto em pedido pago", method: "DELETE", path: "/produtos/1", data: { produtos: [{ id: 1 }], pedidos: [{ status: "pago", itens: [{ produtoId: 1 }] }] }, expectedStatus: 400, expectedBody: { erro: "Produto em pedido ativo" }, expectedState: { produtos: [{ id: 1 }], pedidos: [{ status: "pago", itens: [{ produtoId: 1 }] }] } },
      { name: "bloqueia produto em pedido pendente", method: "DELETE", path: "/produtos/1", data: { produtos: [{ id: 1 }], pedidos: [{ status: "pendente", itens: [{ produtoId: 1 }] }] }, expectedStatus: 400, expectedBody: { erro: "Produto em pedido ativo" }, expectedState: { produtos: [{ id: 1 }], pedidos: [{ status: "pendente", itens: [{ produtoId: 1 }] }] } },
      { name: "remove produto ligado somente a pedido enviado", method: "DELETE", path: "/produtos/1", data: { produtos: [{ id: 1 }], pedidos: [{ status: "enviado", itens: [{ produtoId: 1 }] }] }, expectedStatus: 204, expectedEmptyBody: true, expectedState: { produtos: [], pedidos: [{ status: "enviado", itens: [{ produtoId: 1 }] }] } },
      { name: "remove produto sem pedido ativo", method: "DELETE", path: "/produtos/1", data: { produtos: [{ id: 1 }], pedidos: [{ status: "cancelado", itens: [{ produtoId: 1 }] }] }, expectedStatus: 204, expectedEmptyBody: true, expectedState: { produtos: [], pedidos: [{ status: "cancelado", itens: [{ produtoId: 1 }] }] } },
      { name: "retorna 404 para produto ausente", method: "DELETE", path: "/produtos/9", data: { produtos: [], pedidos: [] }, expectedStatus: 404, expectedBody: { erro: "Produto não encontrado" }, expectedState: { produtos: [], pedidos: [] } },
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
      { name: "não cancela novamente pedido cancelado nem devolve estoque", method: "PATCH", path: "/pedidos/1/cancelar", data: { pedidos: [{ id: 1, status: "cancelado", itens: [{ produtoId: 2, quantidade: 3 }] }], produtos: [{ id: 2, estoque: 4 }] }, expectedStatus: 400, expectedBody: { erro: "Pedido não pode ser cancelado" }, expectedState: { pedidos: [{ id: 1, status: "cancelado", itens: [{ produtoId: 2, quantidade: 3 }] }], produtos: [{ id: 2, estoque: 4 }] } },
      { name: "não altera pedido nem estoque ao cancelar status não permitido", method: "PATCH", path: "/pedidos/1/cancelar", data: { pedidos: [{ id: 1, status: "enviado", itens: [{ produtoId: 2, quantidade: 3 }] }], produtos: [{ id: 2, estoque: 4 }] }, expectedStatus: 400, expectedBody: { erro: "Pedido não pode ser cancelado" }, expectedState: { pedidos: [{ id: 1, status: "enviado", itens: [{ produtoId: 2, quantidade: 3 }] }], produtos: [{ id: 2, estoque: 4 }] } },
      { name: "retorna 404 para pedido inexistente sem alterar listas", method: "PATCH", path: "/pedidos/9/cancelar", data: { pedidos: [], produtos: [] }, expectedStatus: 404, expectedBody: { erro: "Pedido não encontrado" }, expectedState: { pedidos: [], produtos: [] } },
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
      { name: "rejeita carrinho vazio sem alterar estoque", method: "POST", path: "/compras", body: { itens: [] }, data: { produtos: [] }, expectedStatus: 400, expectedBody: { erro: "Estoque insuficiente ou item inválido" }, expectedState: { produtos: [] } },
      { name: "rejeita produto ausente sem alterar estoque", method: "POST", path: "/compras", body: { itens: [{ produtoId: 9, quantidade: 1 }] }, data: { produtos: [{ id: 1, preco: 4, estoque: 3 }] }, expectedStatus: 400, expectedBody: { erro: "Estoque insuficiente ou item inválido" }, expectedState: { produtos: [{ id: 1, preco: 4, estoque: 3 }] } },
      { name: "rejeita quantidade não inteira sem alterar estoque", method: "POST", path: "/compras", body: { itens: [{ produtoId: 1, quantidade: 1.5 }] }, data: { produtos: [{ id: 1, preco: 4, estoque: 3 }] }, expectedStatus: 400, expectedBody: { erro: "Estoque insuficiente ou item inválido" }, expectedState: { produtos: [{ id: 1, preco: 4, estoque: 3 }] } },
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

Implemente consolidarEstoque(depositos), recebendo uma lista de depósitos, cada qual com itens que contêm codigo e quantidade. O código deve ser um texto com conteúdo e a quantidade, um número finito não negativo. Devolva um array com um registro por código e a quantidade total, na ordem em que cada código apareceu pela primeira vez. Se algum registro for inválido, devolva null.`,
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

Implemente validarReservas(reservas, capacidade) para devolver true apenas quando capacidade for um inteiro não negativo, reservas for uma lista não vazia e todas as quantidades forem inteiros positivos cuja soma não exceda a capacidade. Devolva false quando qualquer condição falhar.`,
  "calcular-pontos-fidelidade": `Uma loja mantém um saldo de pontos para cada cliente. Em uma operação, o cliente pode receber pontos por uma compra e resgatar pontos acumulados, mas o sistema não pode permitir saldo negativo.

Implemente atualizarPontos(saldo, ganhos, resgate) para devolver o saldo final após a operação. Os três valores devem ser inteiros não negativos, e o resgate não pode superar o saldo disponível somado aos novos pontos. Retorne null se qualquer regra for violada.`,
  "saudacao-por-horario": `Um serviço de atendimento quer exibir uma saudação adequada ao horário local enviado pelo cliente. A pessoa consulta a API passando a hora na URL, por exemplo /saudacao?hora=9, e espera receber uma resposta JSON.

Implemente GET /saudacao. Horas de 5 a 11 correspondem a "bom dia", de 12 a 17 a "boa tarde" e de 18 até 4 a "boa noite". Aceite somente um inteiro entre 0 e 23; quando o parâmetro estiver ausente ou inválido, responda 400 com a mensagem de erro definida no desafio.`,
  "buscar-tarefas-por-texto": `Uma lista de tarefas ficou grande e a pessoa usuária quer localizar uma atividade digitando parte do título. A busca deve funcionar mesmo que o texto digitado tenha espaços nas pontas ou letras em maiúsculas diferentes das usadas no título.

Implemente GET /tarefas/busca usando o parâmetro q. O ambiente fornece o array tarefas com registros iniciais; use-o sem redeclará-lo. Retorne com status 200 as tarefas cujos títulos contêm o texto procurado, sem alterar a lista original. Busca ausente ou vazia deve receber status 400; uma busca válida sem correspondências deve retornar uma lista vazia.`,
  "paginar-listagem-tarefas": `Quando há muitas tarefas, devolver todas de uma vez dificulta a navegação. A API deve permitir que a tela peça uma página específica e escolha quantos registros quer receber por página.

Implemente GET /tarefas com os parâmetros pagina e limite. O ambiente fornece o array tarefas com registros iniciais; use-o sem redeclará-lo. Se os parâmetros não forem informados, use página 1 e limite 2. A resposta precisa trazer pagina, limite e resultados; página e limite devem ser inteiros positivos. Parâmetros inválidos devem gerar status 400, e uma página além do fim deve retornar resultados vazios sem erro.`,
  "cadastrar-usuario-email-unico": `Uma plataforma precisa cadastrar uma conta nova e usar o e-mail como identificador de contato. Antes de incluir o registro, a API deve conferir os campos e impedir que a mesma pessoa seja cadastrada novamente com diferenças apenas de letras maiúsculas e minúsculas.

Implemente POST /usuarios com nome e email no corpo da requisição. O ambiente de testes já fornece o array usuarios; ele pode estar vazio ou conter cadastros, então use esse array e não declare outro. Os dois campos devem ser textos com conteúdo. Compare os e-mails sem diferenciar maiúsculas de minúsculas, mas preserve o nome e o e-mail recebidos ao cadastrar. Para dados inválidos ou e-mail duplicado, responda status 400 com exatamente { erro: "E-mail inválido ou já cadastrado" }. Para um cadastro válido, adicione { nome, email } ao array e devolva esse mesmo usuário com status 201.`,
  "criar-pedido-com-itens": `Uma loja recebeu uma solicitação de compra com vários produtos. Antes de registrar o pedido, precisa confirmar que todos os produtos existem e que cada linha tem uma quantidade válida; o valor total deve ser calculado usando os preços cadastrados.

Implemente POST /pedidos com uma lista de itens contendo produtoId e quantidade. O ambiente fornece os arrays produtos e pedidos; use-os sem redeclará-los. Aceite somente listas não vazias, com produtos existentes e quantidades inteiras positivas. Em caso de sucesso, guarde em pedidos o objeto { itens, total } e devolva esse objeto com status 201. Se algum item falhar na validação, responda 400 sem alterar as listas. Este exercício não deve alterar o estoque.`,
  "transicionar-status-pedido": `Um pedido percorre etapas de atendimento e não pode pular estados livremente. Neste fluxo, um pedido pendente pode passar a pago, e um pedido pago pode passar a enviado; qualquer outra mudança não é permitida.

Implemente PATCH /pedidos/:id/status. O ambiente fornece o array pedidos com registros iniciais; atualize nele o pedido encontrado. Valide a transição antes de alterar o estado. Pedido inexistente deve resultar em 404; transição não permitida, em 400 sem alteração; uma mudança válida deve devolver o pedido atualizado com status 200.`,
  "ajustar-estoque-produto": `A equipe de estoque precisa registrar entradas e saídas de unidades de um produto. A operação deve ser explícita, e uma retirada não pode fazer o saldo ficar negativo.

Implemente PATCH /produtos/:id/estoque com operacao e quantidade. O ambiente fornece o array produtos com registros iniciais; atualize nele o produto encontrado. Aceite apenas entrada ou saida e uma quantidade inteira positiva. Responda 404 quando o produto não existir, 400 para operação ou quantidade inválida sem alterar o estoque e 200 com o produto atualizado quando a alteração for permitida.`,
  "listar-pedidos-usuario": `Uma área da conta permite consultar o histórico de compras da pessoa conectada. Os pedidos estão em uma lista compartilhada, então a API deve retornar somente os que pertencem ao usuário solicitado.

Implemente GET /usuarios/:id/pedidos. O ambiente fornece os arrays usuarios e pedidos; consulte-os sem redeclará-los. Primeiro confirme que o usuário existe; se não existir, responda 404. Para um usuário válido, devolva com status 200 a lista dos pedidos associados a ele, que pode ser vazia. Não inclua pedidos de outras pessoas.`,
  "validar-id-middleware": `Várias rotas da aplicação recebem um identificador pela URL e precisam rejeitar valores que não representem IDs positivos inteiros. Para evitar repetir essa verificação em cada rota, a equipe quer usar um middleware reutilizável.

Implemente validarId e conecte-o a GET /itens/:id. ID inválido deve receber status 400 e uma resposta JSON de erro; ID válido deve seguir para a rota por meio do fluxo normal do Express, que retorna o ID numérico com status 200.`,
  "adicionar-favorito-usuario": `Uma pessoa usuária pode salvar produtos em uma lista de favoritos. A API precisa garantir que tanto a pessoa quanto o produto existam e que o mesmo produto não seja adicionado duas vezes à lista daquela pessoa.

Implemente POST /usuarios/:id/favoritos com produtoId inteiro positivo no corpo. O ambiente fornece os arrays usuarios, produtos e favoritos; use-os sem redeclará-los. Se usuário ou produto não existir, responda 404; se produtoId for inválido ou a relação já existir, responda 400 sem alterar favoritos. Caso contrário, registre e devolva { usuarioId, produtoId } com status 201.`,
  "detectar-conflitos-agenda": `Uma agenda recebe reservas descritas por um horário de início e um de término, medidos em minutos. Antes de confirmar os compromissos, o sistema precisa identificar todos os pares de reservas que ocupam algum intervalo de tempo em comum.

Implemente detectarConflitos(reservas) para devolver os pares de IDs em conflito, comparando cada par uma única vez. Reservas que apenas terminam no instante em que outra começa não se sobrepõem. Cada intervalo precisa ter início menor que fim; caso contrário, devolva null.`,
  "consolidar-itens-carrinho": `No carrinho de uma loja, o mesmo produto pode aparecer em várias linhas porque foi adicionado em momentos diferentes. Antes de fechar o pedido, a aplicação precisa apresentar uma linha por produto, com a quantidade combinada.

Implemente consolidarCarrinho(itens), preservando a ordem da primeira aparição de cada produto e mantendo o preço consistente. Quantidades devem ser inteiros positivos e preços números finitos não negativos. O resultado deve ser uma nova lista e não pode modificar o carrinho recebido. Dados inválidos ou preços diferentes para o mesmo produto resultam em null.`,
  "agrupar-vendas-por-cliente": `Uma equipe comercial quer fechar o relatório do mês agrupando as vendas por cliente. Para cada pessoa, o relatório precisa mostrar quantas compras foram registradas, o valor acumulado e se a meta definida foi alcançada.

Implemente resumirVendas(vendas, meta), preservando a ordem da primeira aparição de cada cliente. A meta deve ser um número finito positivo e cada valor de venda, um número finito não negativo. A meta é atingida quando o total vendido for igual ou maior que ela; dados inválidos resultam em null.`,
  "distribuir-estoque-entre-pedidos": `Um depósito tem uma quantidade limitada de unidades e precisa decidir quais pedidos consegue atender. Pedidos com menor número de prioridade vêm primeiro; em caso de empate, a ordem recebida deve decidir. Um pedido precisa ser atendido por inteiro ou recusado.

Implemente distribuirEstoque(pedidos, estoque) para devolver os IDs atendidos e recusados, além do estoque restante. O estoque deve ser um inteiro não negativo; cada pedido deve ter quantidade inteira positiva e prioridade inteira não negativa. Atenda pela prioridade crescente, mantendo a ordem recebida nos empates. Nunca deixe o saldo negativo e não altere os pedidos de entrada. Dados inválidos resultam em null.`,
  "ordenar-rotas-estaticas-dinamicas": `Uma API de produtos terá uma rota especial para consultar produtos ativos e outra rota que recebe um ID, como /produtos/12. Se a rota com parâmetro for registrada primeiro, o texto "ativos" pode ser tratado como se fosse um identificador.

Organize os registros para que GET /produtos/ativos seja atendida corretamente e GET /produtos/:id continue funcionando. A rota dinâmica deve validar um ID inteiro positivo; IDs inválidos recebem 400. A rota estática responde com o indicador de produtos ativos.`,
  "listar-produtos-com-filtros-combinados": `Uma página de catálogo precisa permitir que a pessoa refine os resultados por texto, categoria e preço máximo, depois escolha uma ordem e navegue pelas páginas. Esses critérios podem ser usados ao mesmo tempo, então a resposta precisa refletir a combinação deles.

Implemente GET /produtos usando o array produtos fornecido pelo ambiente. Aceite q, categoria, precoMax, ordem, pagina e limite. A busca deve considerar o nome; ordem=preco organiza do menor para o maior; pagina e limite selecionam um trecho dos resultados já filtrados. Se não forem informados, use pagina 1 e limite 10. precoMax deve ser não negativo e pagina/limite inteiros positivos; parâmetros inválidos recebem 400 com { erro: "Filtros inválidos" }.`,
  "middleware-rota-nao-encontrada": `Quando um cliente chama um caminho que a API não oferece, a aplicação não deve deixar o pedido sem resposta nem devolver uma mensagem genérica do servidor. A equipe quer uma resposta 404 com o mesmo formato para qualquer rota desconhecida.

Mantenha GET /status funcionando e registre um middleware final que trate os pedidos que não corresponderam às rotas anteriores. Um caminho desconhecido deve receber status 404 e o JSON de erro especificado no desafio; o middleware não pode interceptar uma rota válida.`,
  "middleware-tratamento-erros": `Durante o processamento de uma requisição, uma rota pode encontrar uma falha que não consegue resolver localmente. Em vez de montar respostas diferentes em cada rota, a API deve encaminhar a falha para um middleware centralizado.

Implemente GET /falha para encaminhar o erro de teste pelo mecanismo do Express e registre um middleware de erro que devolva status 500 com a mensagem recebida. A rota GET /status deve continuar respondendo normalmente com status 200.`,
  "middleware-chave-acesso": `Um relatório interno não deve ser acessível por qualquer requisição. Para este exercício, o acesso depende de uma chave enviada no cabeçalho HTTP x-chave.

Crie um middleware para proteger GET /relatorio. Com o valor esperado, a requisição deve continuar e receber o relatório com status 200. Se o cabeçalho estiver ausente ou tiver outro valor, encerre o fluxo com status 401 e uma resposta JSON de acesso não autorizado.`,
  "adicionar-item-a-pedido": `Um pedido já foi criado, mas a pessoa ainda precisa acrescentar um produto antes de finalizar. A API deve conferir se o pedido e o produto existem, atualizar a quantidade correta e manter o total do pedido coerente com seus itens.

Implemente POST /pedidos/:id/itens com produtoId e quantidade. O ambiente fornece os arrays pedidos e produtos; atualize o pedido encontrado sem redeclará-los. Se o produto já estiver no pedido, some a quantidade; caso contrário, inclua uma nova linha com o preço cadastrado. Recalcule o total, mas não altere o estoque. IDs ausentes devem resultar em 404 e dados inválidos em 400 sem alterar os dados.`,
  "impedir-remocao-produto-com-pedido-ativo": `Antes de excluir um produto do catálogo, a loja precisa garantir que ele não faça parte de um pedido ainda em andamento. Excluir esse registro enquanto um pedido está pendente ou pago deixaria o pedido sem referência válida.

Implemente DELETE /produtos/:id. O ambiente fornece os arrays produtos e pedidos; use-os sem redeclará-los. Se o produto estiver ligado a pedido pendente ou pago, recuse a exclusão com status 400. Pedidos enviados ou cancelados não bloqueiam a operação; nesse caso, remova o produto e responda 204 sem corpo. Produto inexistente deve resultar em 404.`,
  "cancelar-pedido-restaurando-estoque": `Um pedido ainda pendente pode ser cancelado pelo atendimento. Como as unidades foram reservadas quando o pedido foi criado, o cancelamento precisa devolvê-las ao estoque; repetir a operação não pode devolver as mesmas unidades novamente.

Implemente PATCH /pedidos/:id/cancelar. O ambiente fornece os arrays pedidos e produtos; atualize-os sem redeclará-los. Só aceite pedidos pendentes. Em caso de sucesso, atualize o status para cancelado, restaure a quantidade de cada item no produto correspondente e devolva o pedido atualizado com status 200. Pedido ausente retorna 404; status não cancelável retorna 400 sem alterar pedido ou estoque.`,
  "finalizar-compra-estoque-atomico": `Uma compra pode conter vários produtos, e todos precisam estar disponíveis para que o pedido seja confirmado. Se um dos itens não existir ou não tiver estoque suficiente, a operação inteira deve falhar: não pode haver desconto de estoque apenas para os primeiros itens.

Implemente POST /compras com itens { produtoId, quantidade }. O ambiente fornece o array produtos; use-o sem redeclará-lo. Valide primeiro a lista completa, incluindo produto existente, quantidade inteira positiva e saldo suficiente. Se tudo estiver correto, reduza o estoque de todos os produtos e responda 201 com { itens, total }. Se qualquer validação falhar ou a lista estiver vazia, responda 400 e preserve todos os estoques.`,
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
    "codigo deve ser texto com conteúdo e quantidade deve ser número finito não negativo; senão, devolva null.",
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
    "A capacidade deve ser inteiro não negativo e o lote precisa ter ao menos uma reserva.",
    "Devolva true somente quando a soma não exceder a capacidade; qualquer dado inválido resulta em false.",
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
    "O ambiente fornece o array usuarios em cada teste, possivelmente já preenchido; use-o sem declarar outro array.",
    "Nome e email devem ser textos com conteúdo. Preserve os valores recebidos ao guardar o usuário.",
    "Considere emails duplicados mesmo com diferenças de maiúsculas e minúsculas.",
    "Para dados inválidos ou duplicados, responda 400 com exatamente { erro: \"E-mail inválido ou já cadastrado\" }.",
    "Para um cadastro válido, acrescente { nome, email } a usuarios e responda 201 com esse mesmo objeto.",
  ],
  "criar-pedido-com-itens": [
    "Use os arrays produtos e pedidos fornecidos pelo ambiente.",
    "Cada item deve apontar para um produto existente e ter quantidade inteira positiva.",
    "Responda 400 para lista vazia, produto ausente ou quantidade inválida sem alterar os arrays.",
    "Guarde em pedidos e devolva com status 201 o objeto { itens, total } calculado.",
    "Não altere o estoque dos produtos.",
  ],
  "transicionar-status-pedido": [
    "Permita somente pendente para pago e pago para enviado.",
    "Responda 404 quando o pedido não existir.",
    "Responda 400 para outra transição sem alterar o pedido.",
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
    "Confirme que o usuário e o produto existem e que produtoId é um inteiro positivo.",
    "Não permita a mesma relação usuário-produto duas vezes.",
    "Responda 404 para usuário ou produto inexistente.",
    "Responda 400 para duplicata ou dados inválidos sem alterar favoritos; use 201 para favorito criado.",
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
    "Use quantidade inteira positiva e preço finito não negativo; devolva null para dados inválidos ou preços divergentes.",
  ],
  "agrupar-vendas-por-cliente": [
    "Agrupe os registros pelo clienteId.",
    "Informe quantidade e total vendido de cada cliente.",
    "Marque atingiuMeta quando o total for maior ou igual à meta.",
    "Aceite somente valores de venda finitos não negativos e meta finita positiva; senão, devolva null.",
  ],
  "distribuir-estoque-entre-pedidos": [
    "Atenda pedidos pela prioridade crescente.",
    "Preserve a ordem recebida em prioridades iguais.",
    "Atenda um pedido inteiro somente quando houver estoque suficiente.",
    "Use estoque inteiro não negativo, quantidade inteira positiva e prioridade inteira não negativa.",
    "Devolva atendidos, recusados e estoqueRestante sem alterar os pedidos; dados inválidos retornam null.",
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
    "Responda 400 sem reduzir estoque se houver qualquer falha.",
    "Reduza todos os estoques somente quando todos os itens forem válidos.",
    "Responda 201 com itens e total em uma compra válida.",
  ],
};

const challengeStatements = {
  validacao: "Implemente validarNome e validarIdade. A primeira deve aceitar um nome em texto com conteúdo; a segunda, uma idade inteira positiva. Cada função deve indicar se o valor é válido.",
  produtos: "Implemente listarDisponiveis para devolver uma nova lista com os produtos cujo estoque é maior que zero, sem alterar a lista original nem a ordem dos itens.",
  "criar-tarefa": "Complete POST /tarefas para rejeitar títulos inválidos e cadastrar títulos aceitos como novas tarefas pendentes.",
  "buscar-tarefa": "Complete GET /tarefas/:id para devolver a tarefa encontrada ou informar que ela não existe.",
  "concluir-tarefa": "Complete PATCH /tarefas/:id/concluir para marcar como concluída a tarefa encontrada ou informar quando o ID não existir.",
  "filtrar-tarefas": "Complete GET /tarefas para devolver todas as tarefas ou somente as que correspondem ao estado solicitado.",
  "validar-titulo": "Complete POST /tarefas para aceitar apenas títulos de texto com conteúdo e salvar o título sem espaços extras nas pontas.",
  "editar-titulo": "Complete PATCH /tarefas/:id para alterar somente o título de uma tarefa existente, respeitando as validações pedidas.",
  "remover-tarefa": "Complete DELETE /tarefas/:id para remover somente a tarefa indicada e responder sem corpo quando a remoção funcionar.",
  "resumo-tarefas": "Complete GET /tarefas/resumo para devolver a quantidade total de tarefas, quantas estão concluídas e quantas estão pendentes.",
  "validar-filtro": "Complete GET /tarefas para aceitar apenas os filtros true e false, devolver todas as tarefas sem filtro e rejeitar outros valores.",
  "middleware-logger": "Complete registrarRequisicao para registrar o método e o caminho de cada pedido e permitir que o Express continue o processamento.",
  "totalizar-itens-pedido": "Implemente totalizarPedido para calcular o valor de um pedido a partir do preço e da quantidade de cada item.",
  "classificar-resultado": "Implemente classificarNota para devolver a classificação correspondente a uma nota inteira entre 0 e 100.",
  "converter-duracao": "Implemente converterDuracao para separar uma duração válida em minutos completos e segundos restantes.",
  "contar-ocorrencias": "Implemente contarOcorrencias para contar quantas posições da lista contêm exatamente o valor informado.",
  "menor-valor-lista": "Implemente menorValor para devolver o menor número finito da lista sem mudar a ordem dos valores recebidos.",
  "separar-pares-impares": "Implemente separarNumeros para devolver os números pares e ímpares em grupos separados, mantendo a ordem em cada grupo.",
  "gerar-iniciais": "Implemente gerarIniciais para criar as iniciais das palavras de um nome, ignorando espaços extras.",
  "consolidar-estoque-depositos": "Implemente consolidarEstoque para reunir os registros de vários depósitos em um total por código de produto.",
  "contar-votos-por-opcao": "Implemente contarVotos para contar os votos de cada opção permitida, inclusive das opções sem votos.",
  "ordenar-ranking-participantes": "Implemente ordenarRanking para classificar participantes por vitórias e pontos sem alterar a lista original.",
  "calcular-fatura-com-descontos": "Implemente calcularFatura para somar os itens, aplicar o desconto quando devido e acrescentar o frete.",
  "encontrar-horarios-comuns": "Implemente encontrarHorariosComuns para devolver os horários presentes nas duas listas, sem repetição.",
  "identificar-numeros-ausentes": "Implemente identificarAusentes para listar, em ordem crescente, os inteiros que faltam dentro do intervalo informado.",
  "validar-reserva-em-lote": "Implemente validarReservas para decidir se todas as reservas cabem na capacidade, sem aceitar apenas parte do lote.",
  "calcular-pontos-fidelidade": "Implemente atualizarPontos para calcular o saldo depois dos ganhos e do resgate, sem permitir saldo negativo.",
  "saudacao-por-horario": "Complete GET /saudacao para responder com a saudação da faixa de horário indicada pelo cliente.",
  "buscar-tarefas-por-texto": "Complete GET /tarefas/busca para encontrar tarefas cujo título contenha o texto enviado pelo cliente.",
  "paginar-listagem-tarefas": "Complete GET /tarefas para devolver somente a página solicitada e informar os parâmetros usados.",
  "cadastrar-usuario-email-unico": "Complete POST /usuarios para cadastrar nome e e-mail válidos e impedir e-mails repetidos sem diferenciar maiúsculas e minúsculas.",
  "criar-pedido-com-itens": "Complete POST /pedidos para validar os itens, calcular o total e criar um pedido sem alterar o estoque.",
  "transicionar-status-pedido": "Complete PATCH /pedidos/:id/status para aceitar somente as mudanças de estado permitidas.",
  "ajustar-estoque-produto": "Complete PATCH /produtos/:id/estoque para registrar uma entrada ou saída válida sem deixar o saldo negativo.",
  "listar-pedidos-usuario": "Complete GET /usuarios/:id/pedidos para devolver somente os pedidos do usuário indicado.",
  "validar-id-middleware": "Implemente validarId para rejeitar IDs inválidos e permitir que IDs válidos cheguem à rota.",
  "adicionar-favorito-usuario": "Complete POST /usuarios/:id/favoritos para criar uma relação entre usuário e produto sem duplicá-la.",
  "detectar-conflitos-agenda": "Implemente detectarConflitos para identificar os pares de reservas que ocupam algum horário em comum.",
  "consolidar-itens-carrinho": "Implemente consolidarCarrinho para reunir linhas do mesmo produto sem alterar o carrinho recebido.",
  "agrupar-vendas-por-cliente": "Implemente resumirVendas para apresentar por cliente a quantidade de vendas, o total e o resultado da meta.",
  "distribuir-estoque-entre-pedidos": "Implemente distribuirEstoque para decidir quais pedidos serão atendidos por prioridade, sem dividir pedidos nem alterar a entrada.",
  "ordenar-rotas-estaticas-dinamicas": "Organize as rotas para que /produtos/ativos seja atendida antes da rota que recebe um ID.",
  "listar-produtos-com-filtros-combinados": "Complete GET /produtos para combinar os filtros solicitados, ordenar quando pedido e devolver a página correta.",
  "middleware-rota-nao-encontrada": "Complete o middleware final para responder a caminhos sem rota, mantendo as rotas existentes funcionando.",
  "middleware-tratamento-erros": "Complete o tratamento de erros para que /falha receba uma resposta centralizada e /status continue normal.",
  "middleware-chave-acesso": "Complete o middleware de GET /relatorio para permitir a chave correta e bloquear as demais requisições.",
  "adicionar-item-a-pedido": "Complete POST /pedidos/:id/itens para incluir ou atualizar um item e recalcular o pedido sem alterar o estoque.",
  "impedir-remocao-produto-com-pedido-ativo": "Complete DELETE /produtos/:id para impedir a remoção de produtos ligados a pedidos pendentes ou pagos.",
  "cancelar-pedido-restaurando-estoque": "Complete PATCH /pedidos/:id/cancelar para cancelar somente pedidos pendentes e devolver seus itens ao estoque.",
  "finalizar-compra-estoque-atomico": "Complete POST /compras para validar todos os itens antes de baixar qualquer quantidade do estoque.",
};

const challengeHelpSteps = {
  validacao: [
    "Separe o problema em duas funções e identifique o que cada uma recebe e deve devolver.",
    "Para o nome, pense no tipo do valor e em como distinguir um texto com conteúdo de um texto só com espaços.",
    "Para a idade, confira se é um número inteiro e se é maior que zero.",
    "Compare cada função com os exemplos válidos e inválidos do editor.",
  ],
  produtos: [
    "Observe o formato de cada produto e identifique qual propriedade informa a quantidade disponível.",
    "Defina a condição que separa produtos disponíveis dos que devem ficar de fora.",
    "Percorra a lista criando o resultado sem reorganizar nem editar os objetos recebidos.",
    "Confira o caso de estoque zero e se a ordem original foi mantida.",
  ],
  "criar-tarefa": [
    "Veja de onde a rota recebe o título e qual lista guarda as tarefas.",
    "Decida primeiro o que fazer quando o título estiver ausente ou inválido.",
    "Para um título aceito, identifique quais informações a nova tarefa precisa ter e como ela entra na lista.",
    "Confira se cada caminho responde com o status e os dados pedidos.",
  ],
  "buscar-tarefa": [
    "Localize no caminho da rota a parte que representa o ID e observe que ela chega como texto.",
    "Compare esse ID com os identificadores numéricos guardados nas tarefas.",
    "Planeje respostas diferentes para tarefa encontrada e ID inexistente.",
    "Confira os dois caminhos nos testes do desafio.",
  ],
  "concluir-tarefa": [
    "Identifique o ID recebido e localize a tarefa correspondente na lista.",
    "Decida o que a API deve responder se não houver uma tarefa com esse ID.",
    "Quando encontrar a tarefa, altere somente o estado de conclusão solicitado.",
    "Confirme que a resposta mostra a tarefa atualizada.",
  ],
  "filtrar-tarefas": [
    "Observe que o filtro vem pela URL e pode não ter sido enviado.",
    "Separe o caso sem filtro dos casos com true e false.",
    "Pense em como comparar o texto recebido com o estado booleano de cada tarefa.",
    "Confira que a resposta continua sendo uma lista em todos os casos.",
  ],
  "validar-titulo": [
    "Leia o título enviado no corpo e verifique primeiro se ele é um texto.",
    "Pense em como detectar texto vazio ou composto apenas por espaços.",
    "Defina o que deve ser armazenado quando o título for válido.",
    "Teste título ausente, número, espaços e texto válido com espaços nas pontas.",
  ],
  "editar-titulo": [
    "Leia o ID da URL e o novo título do corpo da requisição.",
    "Siga a ordem exigida: primeiro descubra se a tarefa existe, depois valide o título.",
    "Quando os dados forem válidos, altere apenas o título e mantenha os outros campos.",
    "Confira os status esperados para tarefa ausente, título inválido e atualização concluída.",
  ],
  "remover-tarefa": [
    "Descubra como localizar a posição da tarefa pelo ID, em vez de apenas obter o objeto.",
    "Antes de remover, verifique o resultado da busca para não excluir outro item por engano.",
    "Remova somente uma tarefa e deixe as demais na lista.",
    "Confira a resposta sem corpo para sucesso e a resposta para ID inexistente.",
  ],
  "resumo-tarefas": [
    "Liste quais três números precisam aparecer no objeto final.",
    "Percorra cada tarefa e decida em qual contagem ela entra.",
    "Pense em como iniciar as contagens para que também funcionem com uma lista vazia.",
    "Confira se concluídas mais pendentes resultam no total.",
  ],
  "validar-filtro": [
    "Trate primeiro o caso em que o cliente não enviou o parâmetro concluida.",
    "Defina quais dois textos são aceitos e como reconhecer qualquer outro valor.",
    "Só depois de validar, relacione o texto recebido ao estado das tarefas.",
    "Confira que o erro retorna 400 e que os filtros válidos continuam devolvendo listas.",
  ],
  "middleware-logger": [
    "Identifique quais dados da requisição representam o método e o caminho.",
    "Planeje como mostrar os dois dados no mesmo registro.",
    "Confira onde o middleware deve ser registrado para rodar antes das rotas.",
    "Depois do registro, permita que o processamento siga para a próxima etapa.",
  ],
  "totalizar-itens-pedido": [
    "Observe que cada linha tem preço e quantidade; calcule a contribuição de cada item.",
    "Pense em como somar todas as contribuições sem perder valores anteriores.",
    "Antes de aceitar o resultado, confira se os preços e quantidades são números finitos não negativos.",
    "Teste lista vazia e um item inválido, além de um pedido com vários itens.",
  ],
  "classificar-resultado": [
    "Antes de classificar, confirme que a nota é inteira e está dentro da escala permitida.",
    "Escreva as três faixas em ordem, prestando atenção em onde começam e terminam.",
    "Garanta que os limites 50 e 70 pertençam à classificação correta.",
    "Confira também uma nota decimal e valores abaixo de zero ou acima de 100.",
  ],
  "converter-duracao": [
    "Comece separando a validação da entrada do cálculo da duração.",
    "Pense em quantos segundos formam um minuto completo e o que sobra depois dessa divisão.",
    "Monte o retorno como um objeto com as duas propriedades pedidas.",
    "Confira valores abaixo de um minuto, exatamente um minuto, zero e uma entrada inválida.",
  ],
  "contar-ocorrencias": [
    "Confirme primeiro que lista é realmente um array.",
    "Percorra as posições e compare cada valor com o valor procurado, incluindo o tipo.",
    "Mantenha uma contagem que só aumenta quando houver correspondência exata.",
    "Confira lista vazia, valor ausente e número comparado com texto.",
  ],
  "menor-valor-lista": [
    "Decida como tratar a entrada vazia antes de tentar encontrar um menor valor.",
    "Percorra os números guardando o menor encontrado até cada momento.",
    "Valide todos os elementos como números finitos; números negativos são permitidos.",
    "Confirme que a lista original mantém a mesma ordem depois da chamada.",
  ],
  "separar-pares-impares": [
    "Valide se a entrada é um array de números inteiros antes de montar os grupos.",
    "Analise um número por vez e decida em qual dos dois grupos ele deve ficar.",
    "Mantenha a ordem em que os valores aparecem e devolva os dois grupos no formato pedido.",
    "Teste zero, um número negativo, lista vazia e um valor decimal.",
  ],
  "gerar-iniciais": [
    "Confira se a entrada é texto antes de usar operações de string.",
    "Pense em como remover espaços extras e separar o nome em palavras.",
    "Para cada palavra, use somente a letra inicial e prepare o formato final separado por pontos.",
    "Confira texto em branco, uma palavra e várias palavras com espaços repetidos.",
  ],
  "consolidar-estoque-depositos": [
    "Observe que há uma lista de depósitos e, dentro de cada um, uma lista de produtos.",
    "Pense em como percorrer todos os produtos e localizar no resultado um código já visto.",
    "Para código novo, crie um registro; para código repetido, some a quantidade correspondente.",
    "Mantenha a ordem da primeira aparição e rejeite código ou quantidade inválidos.",
  ],
  "contar-votos-por-opcao": [
    "Comece preparando uma contagem para cada opção permitida, mesmo que ainda esteja em zero.",
    "Percorra os votos e confira se cada um pertence às opções cadastradas.",
    "Atualize a contagem da opção correspondente; não ignore votos desconhecidos.",
    "Teste opção sem votos, lista vazia e um voto não permitido.",
  ],
  "ordenar-ranking-participantes": [
    "Confira os dados de cada participante antes de ordenar.",
    "Defina o primeiro critério de classificação e depois o critério usado em caso de empate.",
    "Se houver empate nos dois critérios, mantenha a ordem de entrada.",
    "Faça a ordenação em uma cópia e confirme que a lista original não mudou.",
  ],
  "calcular-fatura-com-descontos": [
    "Valide preços, quantidades e frete antes de calcular a fatura.",
    "Some primeiro o preço multiplicado pela quantidade de cada item.",
    "Compare o subtotal com o limite do desconto e só então some o frete.",
    "Confira o limite exato, um subtotal abaixo dele e a precisão de duas casas decimais.",
  ],
  "encontrar-horarios-comuns": [
    "Verifique se as duas entradas são arrays de textos.",
    "Percorra a primeira lista e descubra quais horários também estão na segunda.",
    "Antes de adicionar um horário, confira se ele já apareceu no resultado.",
    "Teste repetição na primeira lista e ausência de horários em comum.",
  ],
  "identificar-numeros-ausentes": [
    "Valide se início e fim são inteiros e se o intervalo está na ordem correta.",
    "Considere todos os inteiros começando no início e incluindo o fim.",
    "Para cada número, confira se ele aparece na lista recebida.",
    "Adicione somente os ausentes e confira a ordem crescente do resultado.",
  ],
  "validar-reserva-em-lote": [
    "Confira se a capacidade permite receber as reservas.",
    "Analise cada reserva e confirme que sua quantidade é um inteiro positivo.",
    "Some as quantidades e compare o total com a capacidade disponível.",
    "A decisão é para o lote inteiro: teste capacidade exata, excesso e reserva inválida.",
  ],
  "calcular-pontos-fidelidade": [
    "Valide saldo, ganhos e resgate como inteiros não negativos.",
    "Calcule quanto estará disponível depois de adicionar os ganhos.",
    "Compare o resgate com esse saldo antes de calcular o resultado final.",
    "Confira resgate exato do saldo disponível e resgate acima do limite.",
  ],
  "saudacao-por-horario": [
    "Leia a hora enviada pela URL e lembre-se de que ela chega como texto.",
    "Confira se o parâmetro existe e representa um inteiro entre 0 e 23.",
    "Separe as horas em manhã, tarde e noite, observando que a noite inclui a virada do dia.",
    "Teste os limites de cada faixa e uma hora ausente ou inválida.",
  ],
  "buscar-tarefas-por-texto": [
    "Leia q e trate a busca ausente ou composta apenas por espaços antes de pesquisar.",
    "Prepare a busca e os títulos para comparar sem diferença de maiúsculas ou espaços nas pontas.",
    "Procure o texto em qualquer parte do título e mantenha somente as tarefas correspondentes.",
    "Confira busca sem resultado e confirme que a lista original não foi alterada.",
  ],
  "paginar-listagem-tarefas": [
    "Leia pagina e limite e aplique os padrões somente quando os parâmetros não forem enviados.",
    "Converta os valores recebidos e verifique se ambos são inteiros positivos.",
    "Calcule a posição inicial da página e selecione apenas essa parte da lista.",
    "Confira os padrões, uma página parcial, uma página além do fim e valores inválidos.",
  ],
  "cadastrar-usuario-email-unico": [
    "Use o array usuarios fornecido pelo ambiente; ele pode começar vazio ou conter usuários. Não declare outro array.",
    "Leia nome e email do corpo da requisição e valide que ambos sejam textos com conteúdo.",
    "Compare o e-mail recebido com os cadastrados sem diferenciar letras maiúsculas de minúsculas.",
    "Se os dados forem inválidos ou duplicados, use o status e o JSON de erro especificados nas regras.",
    "Se forem válidos, guarde e devolva o mesmo objeto { nome, email }, preservando os valores recebidos.",
  ],
  "criar-pedido-com-itens": [
    "Use os arrays produtos e pedidos já disponíveis; confira se o corpo contém uma lista não vazia de itens.",
    "Para cada item, procure o produto e valide se a quantidade é um inteiro positivo.",
    "Calcule o valor usando o preço do produto, sem mexer na propriedade de estoque.",
    "Se um item falhar, rejeite o pedido inteiro; se todos forem válidos, guarde { itens, total } em pedidos.",
    "Confira o estoque antes e depois para ter certeza de que ele não mudou.",
  ],
  "transicionar-status-pedido": [
    "Localize o pedido pelo ID e trate o caso em que ele não existe.",
    "Compare o estado atual com o novo estado solicitado.",
    "Aceite somente as duas transições descritas e não altere o pedido nas demais.",
    "Teste uma transição válida, uma tentativa de pular etapa e um ID ausente.",
  ],
  "ajustar-estoque-produto": [
    "Localize o produto pelo ID e confira se ele existe.",
    "Valide se a operação é entrada ou saída e se a quantidade é um inteiro positivo.",
    "Calcule o novo saldo sem permitir que uma saída deixe o estoque negativo.",
    "Confira uma entrada, uma saída permitida, uma saída excessiva e produto inexistente.",
  ],
  "listar-pedidos-usuario": [
    "Procure primeiro o usuário indicado pelo ID da rota.",
    "Se ele existir, filtre os pedidos comparando o identificador do proprietário.",
    "Diferencie usuário inexistente de usuário existente sem pedidos.",
    "Confirme que a resposta não inclui pedidos de outras pessoas.",
  ],
  "validar-id-middleware": [
    "Leia o ID da rota e considere que o valor recebido é texto.",
    "Defina as verificações necessárias para aceitar somente inteiros positivos.",
    "Para ID inválido, encerre com a resposta de erro; para válido, permita que o fluxo prossiga.",
    "Teste ID válido, zero, decimal e texto.",
  ],
  "adicionar-favorito-usuario": [
    "Leia o ID do usuário na rota e o ID do produto no corpo.",
    "Valide produtoId e confirme que os dois registros existem antes de criar a relação.",
    "Verifique se essa mesma combinação de usuário e produto já está na lista.",
    "Teste criação, duplicidade e ausência de usuário ou produto.",
  ],
  "detectar-conflitos-agenda": [
    "Valide se cada reserva tem início anterior ao fim.",
    "Compare cada reserva com as seguintes para não repetir o mesmo par.",
    "Decida se os períodos realmente compartilham tempo; horários que só se encostam não contam.",
    "Para cada conflito, reúna os dois IDs e teste intervalos encostados e sobrepostos.",
  ],
  "consolidar-itens-carrinho": [
    "Percorra as linhas do carrinho mantendo uma lista de produtos já consolidados.",
    "Para cada linha, procure se o produto já apareceu e confira se o preço é consistente.",
    "Some quantidades repetidas ou inclua uma nova linha sem mudar a ordem da primeira aparição.",
    "Monte novos dados sem modificar o carrinho original e teste preços divergentes.",
  ],
  "agrupar-vendas-por-cliente": [
    "Valide a meta e os valores das vendas antes de formar os resumos.",
    "Percorra as vendas e mantenha um único resumo por cliente, na ordem da primeira ocorrência.",
    "Atualize a quantidade e o total do cliente a cada venda.",
    "Depois compare cada total com a meta, incluindo o caso de igualdade.",
  ],
  "distribuir-estoque-entre-pedidos": [
    "Valide o estoque e os dados dos pedidos antes de iniciar a distribuição.",
    "Organize os pedidos pela prioridade numérica; em empate, preserve a ordem recebida.",
    "Para cada pedido, decida se há saldo para atendê-lo por inteiro ou se deve ser recusado.",
    "Registre os IDs e o saldo final sem alterar a lista original.",
  ],
  "ordenar-rotas-estaticas-dinamicas": [
    "Identifique qual caminho é fixo e qual trecho da outra rota representa um ID.",
    "Pense em qual rota deve ser registrada primeiro para o caminho fixo não ser interpretado como ID.",
    "Na rota dinâmica, valide o ID antes de montar a resposta.",
    "Teste o caminho estático, um ID válido e um ID inválido.",
  ],
  "listar-produtos-com-filtros-combinados": [
    "Leia os parâmetros e valide preço máximo, página e limite antes de buscar produtos.",
    "Aplique juntos os filtros informados, como texto, categoria e preço.",
    "Se houver ordenação por preço, organize os resultados filtrados antes de selecionar a página.",
    "Monte a resposta com resultados, página e limite e teste combinações de filtros.",
  ],
  "middleware-rota-nao-encontrada": [
    "Observe a ordem em que as rotas e middlewares são registrados.",
    "Registre o tratamento de caminho desconhecido depois das rotas que podem responder.",
    "No fallback, envie a resposta 404 no formato pedido.",
    "Confirme que /status continua passando pela rota existente.",
  ],
  "middleware-tratamento-erros": [
    "Na rota /falha, encaminhe o erro pelo fluxo próprio do Express.",
    "Registre o middleware de erro depois das rotas e confira sua assinatura com o erro como primeiro parâmetro.",
    "Monte a resposta 500 usando a mensagem recebida.",
    "Teste também /status para garantir que o fluxo normal não foi afetado.",
  ],
  "middleware-chave-acesso": [
    "Leia o cabeçalho x-chave da requisição.",
    "Compare o valor recebido com a chave definida no desafio.",
    "Se não corresponder, encerre com status 401; se corresponder, permita que o handler da rota continue.",
    "Teste chave ausente, incorreta e correta.",
  ],
  "adicionar-item-a-pedido": [
    "Localize o pedido pelo ID da rota e o produto informado no corpo.",
    "Valide os dados antes de alterar o pedido.",
    "Confira se o produto já tem uma linha para decidir entre somar quantidade ou incluir uma nova.",
    "Recalcule o total e confirme que o estoque não foi alterado.",
  ],
  "impedir-remocao-produto-com-pedido-ativo": [
    "Localize o produto e trate o caso em que ele não existe.",
    "Procure nos pedidos pendentes e pagos se algum item usa esse produto.",
    "Bloqueie a remoção quando houver vínculo ativo; pedidos enviados ou cancelados não bloqueiam.",
    "Quando puder remover, confira a lista restante e a resposta sem corpo.",
  ],
  "cancelar-pedido-restaurando-estoque": [
    "Localize o pedido e confirme que o estado atual permite cancelamento.",
    "Se o estado não permitir, responda sem alterar pedido ou estoque.",
    "Para pedido pendente, devolva ao estoque a quantidade de cada item e atualize o estado do pedido.",
    "Confira que uma nova tentativa não devolve as mesmas unidades novamente.",
  ],
  "finalizar-compra-estoque-atomico": [
    "Confira se a lista de itens não está vazia e valide cada produto, quantidade e saldo disponível.",
    "Faça toda a validação antes de alterar qualquer produto.",
    "Se todos os itens forem aceitos, atualize os estoques e calcule o total da compra.",
    "Teste uma compra válida e outra em que um item falha; no segundo caso, nenhum estoque deve mudar.",
  ],
};

for (const challenge of challenges) {
  challenge.statement = challengeStatements[challenge.id];
  challenge.helpSteps = challengeHelpSteps[challenge.id];
}

const addedChallenges = addedChallengeSpecs.map((spec) => {
  const [, requirements] = expandedChallengeStatements[spec.id].split("\n\n");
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
    statement: challengeStatements[spec.id],
    helpSteps: challengeHelpSteps[spec.id],
    requirements,
    rules: pedagogicalRules[spec.id],
    goals: spec.goalKeys.map((key) => addedGoalNames[key]),
    concepts: challengeConcepts[spec.id],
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
