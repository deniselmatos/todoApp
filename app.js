const input = document.querySelector("#new-task");
const botaoAdicionar = document.querySelector("#addTask");
const listaAFazer = document.querySelector(".todo-list ul");
const listaFeitas = document.querySelector(".complete-list ul");

listaAFazer.innerHTML = "";
listaFeitas.innerHTML = "";

function adicionarTarefa() {
  const texto = input.value.trim();
  if (!texto) return;

  const li = document.createElement("li");
  li.innerHTML = `<input type="checkbox"> <label>${texto}</label>`;

  li.querySelector("input").addEventListener("change", () => moverParaFeitas(texto, li));

  listaAFazer.appendChild(li);
  input.value = "";
}

function moverParaFeitas(texto, item) {
  item.remove();

  const li = document.createElement("li");
  li.innerHTML = `${texto} <button class="delete">Apagar</button>`;
  li.querySelector("button").addEventListener("click", () => li.remove());

  listaFeitas.appendChild(li);
}

botaoAdicionar.addEventListener("click", adicionarTarefa);
input.addEventListener("keypress", e => {
  if (e.key === "Enter") adicionarTarefa();
});
