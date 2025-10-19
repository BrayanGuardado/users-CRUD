// ui.js
import { deleteUser, activeEditUser } from "./app.js";

export const elements = {
  userList: document.getElementById("userList"),
  stats: document.getElementById("stats"),
  btnClearAll: document.getElementById("btnClearAll"),
};

export function renderUI(users) {
  const { userList } = elements;
  userList.innerHTML = "";

  if (users.length === 0) {
    handleStats("No hay usuarios registrados", "gray");
    elements.btnClearAll.disabled = true;
    return;
  }

  elements.btnClearAll.disabled = false;

  users.forEach(({ id, name, age, rol }) => {
    const li = document.createElement("li");
    li.textContent = `${id} - ${name} - ${age} - ${rol}`;

    const btnDelete = document.createElement("button");
    btnDelete.textContent = "Eliminar";
    btnDelete.addEventListener("click", () => deleteUser(id));

    const btnEdit = document.createElement("button");
    btnEdit.textContent = "Editar";
    btnEdit.addEventListener("click", () => activeEditUser(id));

    li.appendChild(btnDelete);
    li.appendChild(btnEdit);
    userList.appendChild(li);
  });

  updateStats(users);
}

export function handleStats(text, color = "black") {
  elements.stats.textContent = text;
  elements.stats.style.color = color;
}

export function updateStats(users) {
  const mayores = users.filter((u) => u.age >= 18).length;
  const roles = [...new Set(users.map((u) => u.rol))];
  handleStats(
    `Total: ${users.length} | Mayores: ${mayores} | Roles: ${roles.join(", ")}`
  );
}
