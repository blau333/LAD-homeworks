const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-btn");
const errorCheckbox = document.getElementById("error-checkbox");
const statusEl = document.getElementById("status");
const taskList = document.getElementById("task-list");

let isSaving = false;

// 1. Функция сохранения с имитацией ответа сервера
function saveTask(text) {
  const shouldFail = errorCheckbox.checked;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Не удалось сохранить задачу"));
      } else {
        resolve(text);
      }
    }, 1000);
  });
}

// 2 и 3. Обработка отправки формы и обоих исходов
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (isSaving) {
    return;
  }

  const text = taskInput.value.trim();

  if (!text) {
    statusEl.textContent = "Введите задачу";
    return;
  }

  isSaving = true;
  addButton.disabled = true;
  statusEl.textContent = "Сохраняем…";

  try {
    const savedText = await saveTask(text);

    const item = document.createElement("li");
    item.textContent = savedText;
    taskList.append(item);

    taskInput.value = "";
    statusEl.textContent = "Задача сохранена";
  } catch (error) {
    statusEl.textContent = error.message;
  } finally {
    isSaving = false;
    addButton.disabled = false;
  }
});