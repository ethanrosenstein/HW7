const form = document.getElementById("sampleForm");
const cancelBtn = document.getElementById("cancelBtn");
const table = document.getElementById("formDataTable");

function clearTableRows() {
  [...table.querySelectorAll("tr:not(:first-child)")].forEach(tr => tr.remove());
}

function addRow(key, value) {
  const tr = document.createElement("tr");
  tr.innerHTML = `<td>${key}</td><td>${value}</td>`;
  table.appendChild(tr);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  clearTableRows();

  const fd = new FormData(form);

  const name = fd.get("name") || "";
  const email = fd.get("email") || "";
  const payment = fd.get("payment") || "";
  const promotion = fd.has("promotion") ? "yes" : "no";
  const location = fd.get("location") || "";

  addRow("name", name);
  addRow("email", email);
  addRow("payment", payment);
  addRow("promotion", promotion);
  addRow("location", location);
});

cancelBtn.addEventListener("click", () => {
  form.reset();
  clearTableRows();
});
