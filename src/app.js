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

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatRequirement(value) {
  const emphasizedTerms =
    /\b(?:GET|POST|PATCH|DELETE)\b(?:\s+\/[A-Za-z0-9_:/-]+)?|\b[A-Za-z_$][A-Za-z0-9_$]*\([^)]*\)|\breq\.(?:body|params|query|headers)\b|\bres\.(?:status|json|end)\b|\bstatus\s+(?:200|201|204|400|401|404|500)\b|\b(?:implemente|complete|crie|organize|calcule|retorne|devolva|responda|valide|rejeite|aceite|mantenha|preserve|inclua|remova|atualize|some|filtre|encontre|verifique|registre|permita)\b|\b(?:nome|e-mail|email|id|titulo|título|concluida|concluída|usuario|usuário|produto|pedido|tarefa|reserva|cliente|venda|item|estoque|quantidade|produtoId|usuarioId|pedidoId|total|subtotal|frete|saldo|ganhos|resgate|capacidade|prioridade|pagina|página|limite|hora|q|codigo|código|preco|preço)\b/gi;
  const actionTerms =
    /^(?:implemente|complete|crie|organize|calcule|retorne|devolva|responda|valide|rejeite|aceite|mantenha|preserve|inclua|remova|atualize|some|filtre|encontre|verifique|registre|permita)$/i;
  const statusTerms = /^status\s+(?:200|201|204|400|401|404|500)$/i;

  return escapeHtml(value).replace(emphasizedTerms, (term) => {
    const emphasized = actionTerms.test(term) || statusTerms.test(term)
      ? term.toUpperCase()
      : term;
    return `<strong class="requirement-emphasis">${emphasized}</strong>`;
  });
}

function apiPathMatches(routePattern, requestPath) {
  const patternParts = routePattern.split("/").filter(Boolean);
  const pathParts = requestPath.split("/").filter(Boolean);

  return (
    patternParts.length === pathParts.length &&
    patternParts.every(
      (part, index) => part.startsWith(":") || part === pathParts[index],
    )
  );
}

function formatFunctionInput(functionName, args) {
  const formattedArgs = args.map((argument) =>
    JSON.stringify(argument, null, 2),
  );
  if (formattedArgs.length === 0) return `${functionName}()`;
  if (formattedArgs.every((argument) => !argument.includes("\n"))) {
    return `${functionName}(${formattedArgs.join(", ")})`;
  }

  const indentedArgs = formattedArgs
    .map((argument) =>
      argument
        .split("\n")
        .map((line) => `  ${line}`)
        .join("\n"),
    )
    .join(",\n");
  return `${functionName}(\n${indentedArgs}\n)`;
}

function formatInputExample(challenge) {
  const suite = verificationSuites[challenge.id];
  if (!suite) {
    throw new Error(`Não foi encontrado um verificador para "${challenge.id}".`);
  }

  if (suite.kind === "functions") {
    return suite.functions
      .map((functionName) => {
        const cases = suite.cases.filter(
          (testCase) =>
            testCase.functionName === functionName &&
            Array.isArray(testCase.args),
        );
        const example =
          cases.find(
            (testCase) =>
              testCase.expected !== false && testCase.expected !== null,
          ) || cases[0];
        if (!example) {
          throw new Error(
            `Não há entrada de exemplo para "${functionName}" no desafio "${challenge.id}".`,
          );
        }
        return formatFunctionInput(functionName, example.args);
      })
      .join("\n\n");
  }

  const requestedRoute = challenge.requirements.match(
    /\b(GET|POST|PATCH|DELETE)\s+(\/[^\s,;]+)/i,
  );
  const requestedMethod = requestedRoute
    ? requestedRoute[1].toUpperCase()
    : "";
  const requestedPath = requestedRoute
    ? requestedRoute[2].replace(/[.!?]+$/, "")
    : "";
  const example = suite.cases.reduce((best, testCase) => {
    const matchesRequestedRoute =
      requestedMethod &&
      testCase.method &&
      testCase.method.toUpperCase() === requestedMethod &&
      testCase.path &&
      apiPathMatches(requestedPath, testCase.path);
    const isSuccessful =
      testCase.expectedStatus >= 200 && testCase.expectedStatus < 300;
    const inputFields = ["params", "query", "body", "headers"].filter(
      (field) => testCase[field] !== undefined,
    ).length;
    const score =
      (matchesRequestedRoute ? 1000 : 0) +
      (isSuccessful ? 100 : 0) +
      inputFields;
    return !best || score > best.score ? { testCase, score } : best;
  }, null);

  if (!example || !example.testCase.method || !example.testCase.path) {
    throw new Error(
      `Não há uma requisição de exemplo para o desafio "${challenge.id}".`,
    );
  }

  const { testCase } = example;
  const lines = [`${testCase.method} ${testCase.path}`];
  const availableData = {
    ...(suite.initialData || {}),
    ...(testCase.data || {}),
  };
  if (Object.keys(availableData).length > 0) {
    lines.push(
      `Dados já disponíveis no ambiente:\n${JSON.stringify(availableData, null, 2)}`,
    );
  }
  const inputSections = [
    ["Parâmetros da rota", testCase.params],
    ["Query string", testCase.query],
    ["Corpo (JSON)", testCase.body],
    ["Cabeçalhos", testCase.headers],
  ];
  for (const [label, value] of inputSections) {
    if (value !== undefined) {
      lines.push(`${label}:\n${JSON.stringify(value, null, 2)}`);
    }
  }
  if (lines.length === 1) {
    lines.push("(sem parâmetros, query string, corpo ou cabeçalhos adicionais)");
  }
  return lines.join("\n\n");
}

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
  const helpSteps = challenge.helpSteps
    .map((step) => `<li>${escapeHtml(step)}</li>`)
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
          <p>${formatRequirement(challenge.requirements || "Implemente o comportamento descrito neste desafio.")}</p>
        </section>
        <section class="challenge-section">
          <h3>Exemplo de entrada</h3>
          <p class="challenge-input-caption">Veja como os dados chegam à função ou à rota.</p>
          <pre class="challenge-input-example"><code>${escapeHtml(formatInputExample(challenge))}</code></pre>
        </section>
        <section class="challenge-section">
          <h3>Regras</h3>
          <ul class="challenge-rules">${(challenge.rules || []).map((rule) => `<li>${escapeHtml(rule)}</li>`).join("")}</ul>
        </section>
        <details class="challenge-help">
          <summary>Ajuda para começar <span>Dicas sem a solução</span></summary>
          <ol>${helpSteps}</ol>
        </details>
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
    if (
      !Array.isArray(challenge.helpSteps) ||
      challenge.helpSteps.length < 3 ||
      challenge.helpSteps.some((step) => typeof step !== "string" || step.trim().length < 20)
    ) {
      throw new Error(`O desafio "${challenge.id}" precisa de orientações para começar.`);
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
