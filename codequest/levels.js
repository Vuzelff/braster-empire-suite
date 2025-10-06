// Eenvoudige level-definitie. Later kun je er tientallen toevoegen.
window.CODEQUEST_LEVELS = [
  {
    id: 1,
    title: "Level 1 — Variabelen",
    description:
      "Maak een variabele 'a' met waarde 5 en een variabele 'b' met waarde 7. " +
      "Maak daarna een variabele 'som' die gelijk is aan a + b. Return 'som'.",
    example:
`// voorbeeld
let x = 2;
let y = 3;
let totaal = x + y;
totaal; // 5`,
    starterCode:
`// Jouw oplossing hier:
let a = 5;
let b = 7;
// maak hieronder 'som' aan als a + b

// return de uitkomst als laatste expresie (laatste regel):
som`,
    tests: [
      { name: "a bestaat en is 5", check: (ctx) => ctx.a === 5 },
      { name: "b bestaat en is 7", check: (ctx) => ctx.b === 7 },
      { name: "som bestaat", check: (ctx) => typeof ctx.som !== "undefined" },
      { name: "som is a + b", check: (ctx) => ctx.som === (ctx.a + ctx.b) },
    ],
    hints: [
      "Gebruik 'let' om variabelen te declareren.",
      "Zorg dat de laatste regel alleen 'som' bevat zodat die waarde geretourneerd wordt."
    ]
  },

  {
    id: 2,
    title: "Level 2 — If/Else",
    description:
      "Schrijf een variabele 'n' met een getal. Als n groter is dan 10, " +
      "maak variabele 'label' met waarde 'groot', anders 'klein'. Return 'label'.",
    example:
`let n = 12;
let label;
if (n > 10) { label = "groot"; } else { label = "klein"; }
label;`,
    starterCode:
`let n = 12;
// Jouw code:
let label;
// ...

label`,
    tests: [
      { name: "label bestaat", check: (ctx) => typeof ctx.label !== "undefined" },
      { name: "n > 10 → 'groot'", check: (ctx) => {
          const r = runUserCode(`let n=12; ${ctx.__userRaw}`); 
          return r.value === "groot";
        }
      },
      { name: "n <= 10 → 'klein'", check: (ctx) => {
          const r = runUserCode(`let n=5; ${ctx.__userRaw}`);
          return r.value === "klein";
        }
      },
    ],
    hints: [
      "Gebruik een if/else-structuur: if (conditie) { ... } else { ... }",
      "Vergeet niet te eindigen met 'label' op de laatste regel."
    ]
  }
];