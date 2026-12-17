const xValues = ["15/12/2026", "16/12/2026","17/12/2026","18/12/2026","21/12/2026","22/12/2026","23/12/2026","24/12/2026"];

const alctx = document.getElementById("almyChart");
const cuctx = document.getElementById("cumyChart");
const znctx = document.getElementById("znmyChart");
const nictx = document.getElementById("nimyChart");
const pbctx = document.getElementById("pbmyChart");
const snctx = document.getElementById("snmyChart");
const coctx = document.getElementById("comyChart");
const auctx = document.getElementById("aumyChart");
const agctx = document.getElementById("agmyChart");
const ptctx = document.getElementById("ptmyChart");
const pdctx = document.getElementById("pdmyChart");

new Chart(alctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [2159.84, 2291.96],
        borderColor: "#A9ACB6",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
new Chart(cuctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [8975.05, 9118.48],
        borderColor: "#B87333",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
new Chart(znctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [2651.85, 2688.45],
        borderColor: "#BAC4C8",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
new Chart(nictx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [11563.35, 11620.44],
        borderColor: "#727472",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
new Chart(pbctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [1430.8, 1459.41],
        borderColor: "#969183",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
new Chart(snctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [31384.02, 31817.11],
        borderColor: "#969183",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
new Chart(coctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [38323.59, 38512.77],
        borderColor: "#0047ab",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
new Chart(auctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [2883.02, 2845.79],
        borderColor: "#FFD700",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
new Chart(agctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [33.26, 33.02],
        borderColor: "#C0C0C0",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
new Chart(ptctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [1015.90, 1012.13],
        borderColor: "#E5E4E2",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
new Chart(pdctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [
      {
        data: [698.80, 690.63],
        borderColor: "#B1B1B1",
        pointRadius: 2,
        tension: 0.4,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
    },
  },
});
