(() => {
  "use strict";

  const factors = ["budgetFit", "timeFit", "discovery"];

  function safeWeight(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return 0;
    return Math.min(5, Math.max(0, number));
  }

  function scoreOptions(options, weights) {
    const normalizedWeights = Object.fromEntries(factors.map((factor) => [factor, safeWeight(weights[factor])]));
    const totalWeight = factors.reduce((sum, factor) => sum + normalizedWeights[factor], 0);
    if (totalWeight === 0) {
      return {
        state: "neutral",
        results: options.map((option) => ({ id: option.id, score: null, rank: null }))
      };
    }

    const sorted = options.map((option, index) => {
      const weightedTotal = factors.reduce((sum, factor) => {
        const value = Math.min(5, Math.max(1, Number(option[factor]) || 1));
        return sum + value * normalizedWeights[factor];
      }, 0);
      return { id: option.id, score: weightedTotal / totalWeight, rank: null, index };
    }).sort((first, second) => (second.score - first.score) || (first.index - second.index));

    let previousScore = null;
    let previousRank = 0;
    sorted.forEach((result, index) => {
      const tied = previousScore !== null && Math.abs(result.score - previousScore) < 1e-9;
      result.rank = tied ? previousRank : index + 1;
      previousScore = result.score;
      previousRank = result.rank;
    });

    return {
      state: "ranked",
      results: sorted.map(({ id, score, rank }) => ({ id, score, rank }))
    };
  }

  const api = { scoreOptions };
  window.TripLens = api;

  const root = document.querySelector("[data-trip-lens]");
  if (!root) return;

  const dictionary = () => window.SITE_COPY?.[document.documentElement.lang] || window.SITE_COPY?.en || {};
  const controls = Array.from(root.querySelectorAll("[data-trip-weight]"));
  const cards = Array.from(root.querySelectorAll("[data-trip-option]"));
  const status = root.querySelector("[data-trip-status]");
  const announcement = root.querySelector("[data-trip-announcement]");
  let statusTimer = null;
  let lastAnnouncement = "";

  const options = cards.map((card) => ({
    id: card.dataset.tripOption,
    budgetFit: Number(card.dataset.budgetFit),
    timeFit: Number(card.dataset.timeFit),
    discovery: Number(card.dataset.discovery)
  }));

  function copy(key, fallback) {
    return dictionary()[key] || fallback;
  }

  function interpolate(template, values) {
    return Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, value), template);
  }

  function setStatus(message, announce = false) {
    if (status && status.textContent !== message) status.textContent = message;
    if (!announcement) return;
    window.clearTimeout(statusTimer);
    if (announce) {
      statusTimer = window.setTimeout(() => {
        if (status?.textContent === message) {
          announcement.textContent = message;
          lastAnnouncement = message;
        }
      }, 220);
    } else {
      announcement.textContent = message;
      lastAnnouncement = message;
    }
  }

  function render(announce = false) {
    const weights = Object.fromEntries(controls.map((control) => [control.dataset.tripWeight, safeWeight(control.value)]));
    controls.forEach((control) => {
      const output = root.querySelector(`[data-trip-value="${control.dataset.tripWeight}"]`);
      if (output) output.textContent = String(safeWeight(control.value));
    });

    const result = scoreOptions(options, weights);
    const rankedById = new Map(result.results.map((row) => [row.id, row]));
    const list = root.querySelector(".trip-options");
    const displayOrder = result.state === "neutral" ? options.map((option) => option.id) : result.results.map((row) => row.id);
    if (list) {
      displayOrder.forEach((id) => {
        const card = cards.find((candidate) => candidate.dataset.tripOption === id);
        if (card) list.append(card);
      });
    }
    cards.forEach((card) => {
      const row = rankedById.get(card.dataset.tripOption);
      const rankNode = card.querySelector("[data-trip-rank]");
      const scoreNode = card.querySelector("[data-trip-score]");
      card.style.order = "";
      card.classList.toggle("is-top-match", result.state === "ranked" && row.rank === 1);
      if (rankNode) {
        rankNode.textContent = result.state === "neutral" ? copy("tripUnranked", "Not ranked") : interpolate(
          copy("tripRankLabel", "Match {rank}"), { rank: String(row.rank) }
        );
      }
      if (scoreNode) scoreNode.textContent = result.state === "neutral" ? "—" : `${row.score.toFixed(1)} / 5`;
    });

    let message = copy("tripNeutralStatus", "Choose at least one priority to compare these fictional trip styles.");
    if (result.state === "ranked") {
      const leaders = result.results.filter((row) => row.rank === 1);
      if (leaders.length > 1) {
        const names = leaders.map((row) => cards.find((card) => card.dataset.tripOption === row.id)?.querySelector("[data-trip-name]")?.textContent || row.id).join(", ");
        message = interpolate(copy("tripTieStatus", "A tie: {names} match this lens equally."), { names });
      } else {
        const leader = cards.find((card) => card.dataset.tripOption === leaders[0].id);
        const name = leader?.querySelector("[data-trip-name]")?.textContent || leaders[0].id;
        message = interpolate(copy("tripLeaderStatus", "Closest fit for these priorities: {name}."), { name });
      }
    }
    const shouldAnnounce = announce && message !== lastAnnouncement;
    setStatus(message, shouldAnnounce);
  }

  controls.forEach((control) => control.addEventListener("input", () => render(true)));
  api.refresh = () => render(false);
  render(false);
})();
