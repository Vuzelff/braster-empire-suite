// Eenvoudige sandbox: we evalueren code in een Function met beperkt venster.
// In productie: draai in een <iframe sandbox> met postMessage voor extra veiligheid.

let state = {
  levelIndex: 0,
  progress: JSON.parse(localStorage.getItem("cq_progress") || "{}"),
};

const $ = (sel) => document.querySelector(sel);
const levelTitle = $("#levelTitle");
const desc = $("#description");
const example = $("#example");
const codeEl = $("#code");
const testsEl = $("#tests");
const starsEl = $("#stars");
const hintEl = $("#hint");
const runBtn = $("#runBtn");
const resetBtn = $("#resetBtn");
const nextBtn = $("#nextBtn");

function loadLevel(idx) {
  const L = window.CODEQUEST_LEVELS[idx];
  levelTitle.textContent = L.title;
  desc.textContent = L.description;
  example.textContent = L.example;
  codeEl.value = (state.progress[L.id]?.code) || L.starterCode;
  testsEl.innerHTML = "";
  starsEl.textContent = "";
  hintEl.textContent = "";
  nextBtn.disabled = true;
}
loadLevel(state.levelIndex);

// --- mini runner ---
function safeFunction(userCode) {
  // Ontneem toegang tot 'window', 'document', etc. via parameter-masking.
  return new Function(
    "console","window","document","fetch",
    `"use strict";
     ${userCode}
    `
  );
}

function runUserCode(userCode) {
  // Voer code uit en lees laatst geëvalueerde waarde door expliciet laatste expresie te laten staan.
  try {
    // We willen ook de context (variabelen) inspecteren: we wrappen code.
    const wrapped = `
      "use strict";
      ${userCode}
      ;(function() {
        const ctx = {};
        try {
          // Lees bekende namen uit userCode grofweg uit (simple heuristic):
          // In een echte engine kun je een parser gebruiken (Acorn/Esprima).
          const names = ["a","b","som","n","label"];
          for (const k of names) { if (typeof eval("typeof "+k) !== "undefined") ctx[k] = eval(k); }
        } catch(e){}
        return { ctx, last: (typeof som!=="undefined"? som : (typeof label!=="undefined"? label : undefined)) };
      })();
    `;
    const fn = new Function(wrapped);
    const result = fn();

    return { value: result.last, ctx: result.ctx, error: null, __userRaw: userCode };
  } catch (e) {
    return { value: undefined, ctx: {}, error: String(e), __userRaw: userCode };
  }
}

// Maak global helper zodat tests in levels.js alternatieve input kunnen runnen.
window.runUserCode = (userCode) => runUserCode(userCode);

runBtn.addEventListener("click", () => {
  const L = window.CODEQUEST_LEVELS[state.levelIndex];
  const userCode = codeEl.value;
  const run = runUserCode(userCode);

  testsEl.innerHTML = "";
  hintEl.textContent = "";
  let passCount = 0;

  if (run.error) {
    const li = document.createElement("li");
    li.className = "fail";
    li.textContent = `Runtime error: ${run.error}`;
    testsEl.appendChild(li);
  } else {
    // Basiscontext voor tests
    const baseCtx = { ...run.ctx, __userRaw: userCode };

    for (const t of L.tests) {
      const ok = !!t.check(baseCtx);
      const li = document.createElement("li");
      li.className = ok ? "pass" : "fail";
      li.textContent = `${ok ? "✅" : "❌"} ${t.name}`;
      testsEl.appendChild(li);
      if (ok) passCount++;
    }
  }

  // Sterren
  const total = L.tests.length;
  const ratio = passCount / total;
  const stars = ratio === 1 ? "⭐⭐⭐"
              : ratio >= 0.66 ? "⭐⭐"
              : ratio >= 0.33 ? "⭐"
              : "—";
  starsEl.textContent = `Sterren: ${stars}  (${passCount}/${total} tests)`;

  // Hint tonen bij falen
  if (passCount < total) {
    hintEl.textContent = L.hints?.[Math.min(L.hints.length - 1, (total - passCount) - 1)] || "";
  }

  // Progress opslaan
  const LID = L.id;
  state.progress[LID] = { stars, code: userCode };
  localStorage.setItem("cq_progress", JSON.stringify(state.progress));

  // Door naar volgende als voldoende sterren
  nextBtn.disabled = !(ratio >= 0.66);
});

resetBtn.addEventListener("click", () => {
  const L = window.CODEQUEST_LEVELS[state.levelIndex];
  codeEl.value = L.starterCode;
  testsEl.innerHTML = "";
  starsEl.textContent = "";
  hintEl.textContent = "";
});

nextBtn.addEventListener("click", () => {
  if (state.levelIndex < window.CODEQUEST_LEVELS.length - 1) {
    state.levelIndex++;
    loadLevel(state.levelIndex);
  } else {
    alert("🎉 Je hebt alle beschikbare levels afgerond! (Voeg er meer toe in levels.js)");
  }
});