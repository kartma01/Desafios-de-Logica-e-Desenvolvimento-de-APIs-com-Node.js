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
