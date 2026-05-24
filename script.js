/* ===== ESTADO DO QUIZ ===== */
const STATE_KEY = "quiz_orgulho_state";

let state = {
  currentIndex: 0,
  answers: [] // cada item: score escolhido (0–3)
};

/* ===== RESULTADOS ===== */
// Score máximo possível: 10 perguntas × 3 = 30
// pride% = (soma dos scores / 30) * 100
const RESULTS = [
  {
    range: [75, 100],
    category: "Muito orgulhoso",
    description:
      "Parece que o orgulho ocupa um espaço significativo na sua forma de se relacionar com os outros e consigo mesmo. Isso não significa que você seja uma pessoa má — significa que há uma área que pede atenção genuína. O primeiro passo é exatamente este: a disposição de olhar com honestidade.",
    reflection:
      "\"Antes da queda eleva-se o coração do homem.\" — Provérbios 18:12"
  },
  {
    range: [50, 74],
    category: "Tem tendências orgulhosas",
    description:
      "Em algumas situações, o orgulho se manifesta de forma mais evidente na sua vida. Não é algo que domina tudo, mas é um padrão recorrente que pode custar relacionamentos e oportunidades de crescimento. A boa notícia é que você já está no caminho certo ao refletir sobre isso.",
    reflection:
      "\"Nada façais por partidarismo ou vanglória, mas por humildade.\" — Filipenses 2:3"
  },
  {
    range: [25, 49],
    category: "Equilibrado",
    description:
      "Você demonstra um bom equilíbrio entre reconhecer seus limites e valorizar suas capacidades. Isso não quer dizer que não haja espaço para crescer — há sempre. Mas indica que você cultiva, em boa medida, a disposição de ouvir, servir e aprender.",
    reflection:
      "\"Quem entre vós quiser tornar-se grande, será esse o que vos sirva.\" — Mateus 20:26"
  },
  {
    range: [0, 24],
    category: "Pessoa humilde",
    description:
      "Suas respostas indicam uma postura genuinamente humilde. Vale lembrar, porém, que a humildade verdadeira raramente se sabe humilde — ela simplesmente serve. Continue cultivando essa postura, mas sem deixar que ela se torne uma autoimagem da qual você se orgulhe.",
    reflection:
      "\"Humilhai-vos diante do Senhor, e ele vos exaltará.\" — Tiago 4:10"
  }
];

/* ===== REFERÊNCIAS AO DOM ===== */
const screens = {
  intro: document.getElementById("screen-intro"),
  question: document.getElementById("screen-question"),
  result: document.getElementById("screen-result")
};

const TIMER_SECONDS = 30;

const els = {
  btnStart: document.getElementById("btn-start"),
  progressBar: document.getElementById("progress-bar"),
  progressLabel: document.getElementById("progress-label"),
  timerLabel: document.getElementById("timer-label"),
  timerBar: document.getElementById("timer-bar"),
  questionText: document.getElementById("question-text"),
  optionsFieldset: document.getElementById("options-fieldset"),
  btnConfirm: document.getElementById("btn-confirm"),
  btnBack: document.getElementById("btn-back"),
  resultCategory: document.getElementById("result-category"),
  resultDescription: document.getElementById("result-description"),
  resultReflection: document.getElementById("result-reflection"),
  btnRestart: document.getElementById("btn-restart"),
  btnShare: document.getElementById("btn-share")
};

/* ===== TIMER ===== */
let timerInterval = null;
let timerRemaining = TIMER_SECONDS;

function startTimer() {
  stopTimer();
  timerRemaining = TIMER_SECONDS;
  updateTimerDisplay();

  // Anima a barra de forma contínua via CSS transition
  // Resetamos sem transição, depois aplicamos a transição completa
  els.timerBar.style.transition = "none";
  els.timerBar.style.width = "100%";
  els.timerBar.classList.remove("urgent");
  els.timerLabel.classList.remove("urgent");

  // Força reflow para o reset sem animação ser aplicado antes da transição
  els.timerBar.getBoundingClientRect();
  els.timerBar.style.transition = `width ${TIMER_SECONDS}s linear`;
  els.timerBar.style.width = "0%";

  timerInterval = setInterval(() => {
    timerRemaining--;
    updateTimerDisplay();

    if (timerRemaining <= 5) {
      els.timerBar.classList.add("urgent");
      els.timerLabel.classList.add("urgent");
    }

    if (timerRemaining <= 0) {
      stopTimer();
      // Tempo esgotado: usa a seleção pendente ou score 0 se nada foi selecionado
      answer(state.pendingScore !== undefined ? state.pendingScore : 0);
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateTimerDisplay() {
  els.timerLabel.textContent = `${timerRemaining}s`;
}

/* ===== NAVEGAÇÃO ENTRE TELAS ===== */
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Embaralha array sem modificar o original */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ===== RENDERIZAR PERGUNTA ===== */
function renderQuestion() {
  const q = QUESTIONS[state.currentIndex];
  const total = QUESTIONS.length;
  const current = state.currentIndex + 1;

  els.questionText.textContent = q.text;
  els.progressLabel.textContent = `${current} de ${total}`;
  els.progressBar.style.width = `${((current - 1) / total) * 100}%`;

  els.optionsFieldset.innerHTML = "";
  els.btnConfirm.disabled = true;

  // Embaralha as opções a cada exibição
  const shuffled = shuffle(q.options);

  shuffled.forEach((opt, i) => {
    const label = document.createElement("label");
    label.className = "option-label";
    label.htmlFor = `opt-${i}`;

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quiz-option";
    radio.id = `opt-${i}`;
    radio.value = opt.score;
    radio.className = "option-radio";

    // Marca a opção já respondida ao voltar
    if (state.answers[state.currentIndex] !== undefined &&
        state.answers[state.currentIndex] === opt.score) {
      radio.checked = true;
      label.classList.add("selected");
      els.btnConfirm.disabled = false;
    }

    radio.addEventListener("change", () => {
      document.querySelectorAll(".option-label").forEach(l => l.classList.remove("selected"));
      label.classList.add("selected");
      // Armazena a seleção pendente sem avançar
      state.pendingScore = opt.score;
      els.btnConfirm.disabled = false;
    });

    label.appendChild(radio);
    label.appendChild(document.createTextNode(opt.text));
    els.optionsFieldset.appendChild(label);
  });

  els.btnBack.disabled = state.currentIndex === 0;
  saveSession();
  startTimer();
}

/* ===== PROCESSAR RESPOSTA ===== */
function answer(score) {
  stopTimer();
  state.answers[state.currentIndex] = score;
  state.pendingScore = undefined;
  els.btnConfirm.disabled = true;

  if (state.currentIndex < QUESTIONS.length - 1) {
    state.currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
}

/* ===== VOLTAR ===== */
function goBack() {
  if (state.currentIndex === 0) return;
  stopTimer();
  state.pendingScore = undefined;
  state.currentIndex--;
  renderQuestion();
}

/* ===== CALCULAR E EXIBIR RESULTADO ===== */
function showResult() {
  const maxScore = QUESTIONS.length * 3; // 10 × 3 = 30
  const totalScore = state.answers.reduce((sum, s) => sum + s, 0);
  const pridePct = (totalScore / maxScore) * 100;

  const result = RESULTS.find(r => pridePct >= r.range[0] && pridePct <= r.range[1]);

  els.resultCategory.textContent = result.category;
  els.resultDescription.textContent = result.description;
  els.resultReflection.textContent = result.reflection;

  clearSession();
  showScreen("result");

  els.resultCategory.setAttribute("tabindex", "-1");
  els.resultCategory.focus();
}

/* ===== REINICIAR ===== */
function restart() {
  stopTimer();
  state = { currentIndex: 0, answers: [], pendingScore: undefined };
  clearSession();
  renderQuestion();
  showScreen("question");
}

/* ===== COMPARTILHAR ===== */
async function share() {
  const url = window.location.href.split("?")[0];
  const text = "Você é mais orgulhoso ou humilde? Fiz esse quiz de autoconhecimento e foi bem interessante!";

  if (navigator.share) {
    try {
      await navigator.share({ title: "Orgulho ou Humildade?", text, url });
      return;
    } catch (_) {}
  }

  try {
    await navigator.clipboard.writeText(url);
    showToast("Link copiado!");
  } catch (_) {
    showToast("Copie o link da barra de endereços.");
  }
}

/* ===== TOAST DE FEEDBACK ===== */
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

/* ===== PERSISTÊNCIA DE SESSÃO ===== */
function saveSession() {
  try {
    sessionStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function clearSession() {
  try {
    sessionStorage.removeItem(STATE_KEY);
  } catch (_) {}
}

function loadSession() {
  try {
    const saved = sessionStorage.getItem(STATE_KEY);
    if (!saved) return false;
    const parsed = JSON.parse(saved);
    if (
      typeof parsed.currentIndex === "number" &&
      parsed.currentIndex > 0 &&
      parsed.currentIndex < QUESTIONS.length &&
      Array.isArray(parsed.answers)
    ) {
      state = parsed;
      return true;
    }
  } catch (_) {}
  return false;
}

/* ===== INICIALIZAÇÃO ===== */
els.btnStart.addEventListener("click", () => {
  if (loadSession()) {
    const confirmContinue = window.confirm(
      `Você está na pergunta ${state.currentIndex + 1} de ${QUESTIONS.length}. Deseja continuar de onde parou?`
    );
    if (!confirmContinue) {
      state = { currentIndex: 0, answers: [] };
      clearSession();
    }
  }
  renderQuestion();
  showScreen("question");
});

els.btnConfirm.addEventListener("click", () => {
  if (state.pendingScore !== undefined) answer(state.pendingScore);
});
els.btnBack.addEventListener("click", goBack);
els.btnRestart.addEventListener("click", restart);
els.btnShare.addEventListener("click", share);

document.addEventListener("keydown", e => {
  if (!screens.question.classList.contains("active")) return;
  if (e.key === "ArrowLeft" || e.key === "Backspace") goBack();
});
