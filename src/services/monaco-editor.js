const monacoEditors = new Map();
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
