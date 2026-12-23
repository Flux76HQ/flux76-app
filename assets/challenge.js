/*
 * A shared Colors of the Day result: /colors-of-the-day/c/?d=<day>&s=<a>-<b>-<c>-<d>-<e>
 *
 * The link carries everything: the day number and the five round scores. Nothing is
 * sent or stored. The rules match the app's own reading of the link (Challenge.swift):
 * five scores from 0 to 100, plain digits only.
 */
(() => {
  const DAY_ZERO = Date.UTC(2026, 10, 30); // day 0 is 30 November 2026
  const FIRST_DAY = -19; // the day number of puzzle #1
  const params = new URLSearchParams(window.location.search);
  const dayText = params.get("d") || "";
  const scoreText = (params.get("s") || "").split("-");

  const day = /^-?\d{1,7}$/.test(dayText) ? Number(dayText) : null;
  const scores = scoreText.length === 5 && scoreText.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 100)
    ? scoreText.map(Number)
    : null;

  const now = new Date();
  const today = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - DAY_ZERO) / 86400000);
  // One day ahead is real: the sender can live where it is already tomorrow.
  const valid = day !== null && scores !== null && day >= FIRST_DAY && day <= today + 1;
  const past = valid && day < today;

  document.querySelector(`[data-challenge="${valid ? "score" : "invalid"}"]`).hidden = false;
  document.querySelectorAll('[data-challenge-when="open"]').forEach((element) => {
    element.hidden = !valid || past;
  });
  document.querySelectorAll('[data-challenge-when="past"]').forEach((element) => {
    element.hidden = !past;
  });

  if (!valid) {
    return;
  }

  const number = day - FIRST_DAY + 1;
  const total = scores.reduce((sum, score) => sum + score, 0);
  document.querySelector("[data-challenge-number]").textContent = `#${number}`;
  document.querySelector("[data-challenge-total]").textContent = String(total);
  document.querySelector("[data-challenge-card]").setAttribute("aria-label", `#${number}: ${total} / 500 (${scores.join(", ")})`);

  const rounds = document.querySelector("[data-challenge-rounds]");
  for (const score of scores) {
    const round = document.createElement("div");
    round.className = "cotd-card-round";
    const ring = document.createElement("div");
    ring.className = "cotd-challenge-ring";
    ring.style.setProperty("--score", String(score));
    const label = document.createElement("span");
    label.textContent = String(score);
    round.append(ring, label);
    rounds.append(round);
  }

  // The app's own scheme: a web link to this same site would not leave the browser.
  document.querySelector("[data-challenge-open]").href = `colorday://c?d=${day}&s=${scores.join("-")}`;
})();
