// =====================
// 🔹 Estado Global
// =====================

let users = localStorage.getItem("users")
  ? JSON.parse(localStorage.getItem("users"))
  : [];
let countID = localStorage.getItem("id")
  ? parseInt(localStorage.getItem("id"))
  : 1;

const userList = document.getElementById("userList");
const form = document.getElementById("userForm");
const search = document.getElementById("search");
const btnForm = document.getElementById("btnForm");

const renderStats = document.getElementById("stats");

const filterByAge = document.getElementById("sortOrder");

let userIDToEdit = null;

// =====================
// 🔹 Eventos principales
// =====================

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const formData = new FormData(this);
  const data = Object.fromEntries(formData);

  const camposVacios = Object.entries(data).filter(
    ([key, value]) => !value.trim()
  );

  if (camposVacios.length > 0) {
    alert("No pueden haber campos vacios");
    return;
  }

  if (userIDToEdit !== null) {
    editUser(userIDToEdit);
  } else {
    addUser(data);
  }
  this.reset();
  syncStorage();
});

search.addEventListener("input", function (e) {
  const { value } = e.target;
  const filtered = !value
    ? users
    : users.filter(({ name }) =>
        name.toLowerCase().includes(value.toLowerCase())
      );
  renderUI(filtered);
});

filterByAge.addEventListener("change", function (e) {
  const { value } = e.target;
  let filterByAge = [...users];

  if (!value) {
    renderUI(users);
  } else {
    filterByAge =
      value === "asc"
        ? filterByAge.sort((a, b) => a.age - b.age)
        : filterByAge.sort((a, b) => b.age - a.age);

    renderUI(filterByAge);
  }
});

// =====================
// 🔹 Funciones de Lógica (CRUD, validaciones, etc.)
// =====================

function addUser(data) {
  const newUser = {
    ...data,
    id: countID,
  };
  countID++;
  users.push(newUser);
  renderUI(users);
  syncStorage();
}

function deleteUser(userID) {
  users = users.filter(({ id }) => id !== userID);
  renderUI(users);
  syncStorage();
}

function activeEditUser(userID) {
  const user = users.find(({ id }) => id === userID);
  if (!user) {
    alert("Usuario no encontrado");
    return;
  }

  Object.entries(user).forEach(([key, value]) => {
    const input = form.elements[key];
    if (input) input.value = value;
  });

  userIDToEdit = userID;
  btnForm.textContent = "Guardar cambios";
}

function editUser(userID) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  users = users.map((u) => (u.id === userID ? { ...u, ...data } : u));
  renderUI(users);
}

// =====================
// 🔹 Funciones de UI (render, mensajes, estadísticas)
// =====================

function renderUI(usersData) {
  userList.innerHTML = "";

  if (users.length === 0) {
    handleStats("No hay usuarios registrado", "gray");
    return;
  } else handleStats("");

  usersData.forEach(({ id, name, age, rol }) => {
    const li = document.createElement("li");
    const btnDelete = document.createElement("button");
    const btnEdit = document.createElement("button");

    btnDelete.textContent = "Eliminar";
    btnDelete.addEventListener("click", () => deleteUser(id));

    btnEdit.textContent = "Editar";
    btnEdit.addEventListener("click", () => activeEditUser(id));

    li.textContent = `${id} - ${name} - ${age} - ${rol}`;
    li.appendChild(btnDelete);
    li.appendChild(btnEdit);

    userList.appendChild(li);
  });

  updateStats();
}

function updateStats() {
  if (users.length === 0) return handleStats("No hay usuarios registrados");
  const mayores = users.filter((u) => u.age >= 18).length;
  const roles = [...new Set(users.map((u) => u.rol))];
  handleStats(
    `Total: ${users.length} | Mayores: ${mayores} | Roles: ${roles.join(", ")}`
  );
}

function handleStats(text, color = "black") {
  renderStats.textContent = text;
  renderStats.style.color = color;
}

function syncStorage() {
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("id", countID);
  userIDToEdit = null;
  btnForm.textContent = "Agregar";
}

renderUI(users);
