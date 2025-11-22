const form = document.getElementById("cipher-form");
const messageInput = document.getElementById("message-input");
const shiftSlider = document.getElementById("shift-slider");
const shiftInput = document.getElementById("shift-input");
const resultPlaceholder = document.getElementById("result-placeholder");
const resultOutput = document.getElementById("result-output");
const historyList = document.getElementById("history-list");
const clearHistoryBtn = document.getElementById("clear-history");
const themeToggle = document.getElementById("theme-toggle");

const HISTORY_KEY = "caesar-history";
const HISTORY_LIMIT = 10;

function normalizeShift(raw) {
  if (Number.isNaN(raw)) return 0;
  return ((raw % 26) + 26) % 26;
}

function caesarShift(text, shift) {
  const normalized = normalizeShift(shift);

  return Array.from(text)
    .map((char) => {
      if (!/[a-z]/i.test(char)) return char;
      const code = char.charCodeAt(0);
      const base = code >= 97 ? 97 : 65;
      const offset = ((code - base + normalized) % 26) + base;
      return String.fromCharCode(offset);
    })
    .join("");
}

function runCipher(operation, message, shift) {
  const effectiveShift = operation === "encrypt" ? shift : -shift;
  return caesarShift(message, effectiveShift);
}

function setResult(text) {
  if (!text) {
    resultOutput.classList.add("hidden");
    resultPlaceholder.textContent = "Your output will appear here.";
    resultPlaceholder.classList.remove("hidden");
    return;
  }

  resultPlaceholder.classList.add("hidden");
  resultOutput.textContent = text;
  resultOutput.classList.remove("hidden");
}

function formatHistoryEntry(entry) {
  const time = new Date(entry.timestamp).toLocaleTimeString();
  const opLabel = entry.operation === "encrypt" ? "Encrypt" : "Decrypt";
  const message = entry.message || "(empty)";
  return `${opLabel} | shift ${entry.shift} | ${time}\nInput: ${message}\nOutput: ${entry.result}`;
}

function renderHistory(items) {
  historyList.innerHTML = "";
  if (!items.length) {
    const empty = document.createElement("li");
    empty.textContent = "No history yet. Submit the form to log runs.";
    historyList.appendChild(empty);
    return;
  }

  items
    .slice()
    .reverse()
    .forEach((entry) => {
      const li = document.createElement("li");
      li.textContent = formatHistoryEntry(entry);
      historyList.appendChild(li);
    });
}

function loadHistory() {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.warn("Unable to read history", error);
    return [];
  }
}

function saveHistory(items) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
}

function addToHistory(entry) {
  const history = loadHistory();
  history.push(entry);
  const trimmed = history.slice(-HISTORY_LIMIT);
  saveHistory(trimmed);
  renderHistory(trimmed);
}

function syncShiftInputs(value) {
  shiftSlider.value = String(value);
  shiftInput.value = String(value);
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const operation = form.operation.value;
    const message = messageInput.value.trimEnd();
    const shift = Number(shiftInput.value);

    if (!message) {
      alert("Please enter a message to transform.");
      messageInput.focus();
      return;
    }

    if (Number.isNaN(shift) || shift < -25 || shift > 25) {
      alert("Shift must be a number between -25 and 25.");
      shiftInput.focus();
      return;
    }

    const result = runCipher(operation, message, shift);
    setResult(result);
    addToHistory({ operation, shift, message, result, timestamp: Date.now() });
  });
}

if (shiftSlider) {
  shiftSlider.addEventListener("input", (event) => {
    const value = Number(event.target.value);
    syncShiftInputs(value);
  });
}

if (shiftInput) {
  shiftInput.addEventListener("input", (event) => {
    const value = Number(event.target.value);
    syncShiftInputs(value);
  });
}

if (clearHistoryBtn) {
  clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem(HISTORY_KEY);
    renderHistory([]);
  });
}

const prefersDark = typeof window.matchMedia === "function"
  ? window.matchMedia("(prefers-color-scheme: dark)")
  : null;
const storedTheme = localStorage.getItem("caesar-theme");

function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  localStorage.setItem("caesar-theme", mode);
  if (themeToggle) {
    themeToggle.textContent = mode === "dark" ? "Light mode" : "Dark mode";
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || "light";
    setTheme(current === "light" ? "dark" : "light");
  });
}

const defaultTheme = storedTheme || (prefersDark && prefersDark.matches ? "dark" : "light");
setTheme(defaultTheme);
renderHistory(loadHistory());
setResult("");
