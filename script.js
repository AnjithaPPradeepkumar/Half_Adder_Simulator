// The truth-table combinations are stored in an array (data structure).

const state = { a: 0, b: 0 };
const combinations = [[0, 0], [0, 1], [1, 0], [1, 1]];

const sumOutput = document.getElementById("sumOutput");
const carryOutput = document.getElementById("carryOutput");
const calculation = document.getElementById("calculation");
const truthTable = document.getElementById("truthTable");

function halfAdder(a, b) {
  return {
    sum: a ^ b,
    carry: a & b
  };
}

function setInput(inputName, value) {
  state[inputName] = Number(value);

  document.querySelectorAll(`[data-input="${inputName}"]`).forEach(button => {
    const selected = Number(button.dataset.value) === state[inputName];
    button.setAttribute("aria-pressed", selected);
    button.classList.toggle("selected", selected);
  });

  updateSimulator();
}

function updateSimulator() {
  const result = halfAdder(state.a, state.b);

  sumOutput.textContent = result.sum;
  carryOutput.textContent = result.carry;
  calculation.textContent = `(Sum) ${state.a} + ${state.b} = ${result.sum} , Carry = ${result.carry}`;

  renderTruthTable();
}

function renderTruthTable() {
  truthTable.innerHTML = combinations.map(([a, b]) => {
    const result = halfAdder(a, b);
    const selected = a === state.a && b === state.b;

    return `<tr class="${selected ? "current-row" : ""}">
      <td>${a}</td><td>${b}</td><td>${result.sum}</td><td>${result.carry}</td>
    </tr>`;
  }).join("");
}

document.querySelectorAll(".bit-button").forEach(button => {
  button.addEventListener("click", () => {
    setInput(button.dataset.input, button.dataset.value);
  });
});

document.getElementById("resetBtn").addEventListener("click", () => {
  state.a = 0;
  state.b = 0;
  document.querySelectorAll(".bit-button").forEach(button => {
    const selected = button.dataset.value === "0";
    button.setAttribute("aria-pressed", selected);
    button.classList.toggle("selected", selected);
  });
  updateSimulator();
});

updateSimulator();
