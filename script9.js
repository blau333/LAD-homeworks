// 1. Создание интерфейса через JavaScript
const header = document.createElement("header");
const title = document.createElement("h1");
title.textContent = "Список дел";
header.append(title);

const main = document.createElement("main");

const controls = document.createElement("div");
controls.classList.add("controls");

const input = document.createElement("input");
input.type = "text";
input.placeholder = "Введите задачу...";

const addButton = document.createElement("button");
addButton.type = "button";
addButton.textContent = "Добавить";

const list = document.createElement("ul");
list.classList.add("todo-list");

controls.append(input, addButton);
main.append(controls, list);
document.body.append(header, main);

// 2. Добавление новых задач
addButton.addEventListener("click", () => {
  const text = input.value.trim();

  // Игнорируем пустую строку и строку из одних пробелов
  if (!text) return;

  const item = document.createElement("li");
  item.classList.add("todo-item");
  // textContent гарантирует, что теги вроде <b>Пример</b> выведутся как текст
  item.textContent = text;

  list.append(item);
  input.value = "";
  input.focus();
});

// 3. Делегирование событий: переключение состояния «выполнено»
list.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const item = event.target.closest("li");

  // Если клик был по пустому месту списка (вне li), ничего не делаем
  if (!item || item.parentElement !== list) return;

  item.classList.toggle("done");
  // Если вместо зачёркивания нужно удаление, замените строку выше на:
  // item.remove();
});