//Modulo donde se maneja todo lo que tiene que ver con el localStorage

export const loadUsers = () => {
  return JSON.parse(localStorage.getItem("users") || []);
};

export const saveUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

export const loadID = () => {
  return parseInt(localStorage.getItem("id")) || 0;
};

export const saveID = (id) => {
  localStorage.setItem("id", id);
};

export const clearStorage = () => {
  localStorage.clear();
};
