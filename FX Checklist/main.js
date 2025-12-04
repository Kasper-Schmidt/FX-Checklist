let sumScore = document.querySelector(".sumScore");

let trend = document.querySelector(".trend");
let pattern = document.querySelector(".pattern");
let structure = document.querySelector(".structure");
let fibonacci = document.querySelector(".fibonacci");
let trendline = document.querySelector(".trendline");
let trendline3 = document.querySelector(".trendline3");
let ema = document.querySelector(".ema");
let candleRejection = document.querySelector(".candleRejection");

let fibonacci1h = document.querySelector(".fibonacci1h");
let trendline1h = document.querySelector(".trendline1h");
let trendline31h = document.querySelector(".trendline31h");
let ema1h = document.querySelector(".ema1h");
let candleRejection1h = document.querySelector(".candleRejection1h");
let roundNumber = document.querySelector(".roundNumber");
let correlation = document.querySelector(".correlation");




// vælg alle checkbox inputs som er inde i dine toggle-kontainere
const toggles = document.querySelectorAll(".toggleAndText input[type='checkbox']");



// parse tal fra tekst som fx "10%" eller "10"
function parsePercent(text) {
    
  // fjerner alt der ikke er cifre eller punktum/komma og konverterer til float
  const num = parseFloat(text.replace(",", ".").replace(/[^0-9.\-]/g, ""));
  return isNaN(num) ? 0 : num;
}



// genberegn totalen ved at gå alle toggles igennem
function recalcTotal() {
  let total = 0;
  toggles.forEach(toggle => {
    if (toggle.checked) {
      // find p-elementet i samme .toggleAndText container
      const container = toggle.closest(".toggleAndText");
      if (!container) return;
      const p = container.querySelector("p");
      if (!p) return;
      total += parsePercent(p.textContent);
    }
  });
  // skriv totalen tilbage (helt tal hvis ønsket)
  sumScore.textContent = total + "%";
}



// opsæt eventlisteners
toggles.forEach(toggle => {
  toggle.addEventListener("change", recalcTotal);
});



// initial calc (fyld korrekt hvis nogle toggles er checked ved load)
recalcTotal();
