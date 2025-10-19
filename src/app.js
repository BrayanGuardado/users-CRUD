// app.js
import {
  loadUsers,
  saveUsers,
  loadID,
  saveID,
  clearStorage,
} from "./storage.js";
import { renderUI } from "./ui.js";
import { validateFields } from "./utils.js";

// Estado global
let users = loadUsers();
let countID = loadID();
let userIDToEdit = null;

// Referencias DOM
const form = document.getElementById("userForm");
const btnClearAll = document.getElementById("btnClearAll");

// Eventos
form.addEventListener("submit", handleSubmit);
btnClearAll.addEventListener("click", clearAllUsers);

// CRUD
function handleSubmit(e) {
  e.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  const invalids = validateFields(data);
  if (invalids.length > 0) {
    alert("No pueden haber campos vacíos");
    return;
  }

  if (userIDToEdit !== null) {
    editUser(userIDToEdit, data);
  } else {
    addUser(data);
  }

  form.reset();
  userIDToEdit = null;
}

export function addUser(data) {
  const newUser = { ...data, id: countID++ };
  users.push(newUser);
  saveUsers(users);
  saveID(countID);
  renderUI(users);
}

export function deleteUser(id) {
  users = users.filter((u) => u.id !== id);
  saveUsers(users);
  renderUI(users);
}

export function activeEditUser(id) {
  const user = users.find((u) => u.id === id);
  if (!user) return alert("Usuario no encontrado");
  Object.entries(user).forEach(([k, v]) => {
    const input = form.elements[k];
    if (input) input.value = v;
  });
  userIDToEdit = id;
}

function editUser(id, data) {
  users = users.map((u) => (u.id === id ? { ...u, ...data } : u));
  saveUsers(users);
  renderUI(users);
}

function clearAllUsers() {
  if (!confirm("¿Seguro que quieres eliminar todos los usuarios?")) return;
  users = [];
  countID = 1;
  clearStorage();
  renderUI(users);
}

// Inicialización
renderUI(users);
