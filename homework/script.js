// EXERCICE 1 - TO DO LIST

const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskMessage = document.getElementById("taskMessage");

const API_URL = "https://jsonplaceholder.typicode.com/todos";

fetch(API_URL + "?_limit=5")
  .then(res => res.json())
  .then(data => {
    data.forEach(addTaskToDOM);
  });

function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.textContent = task.title;

  if (task.completed) li.classList.add("completed");

  const btn = document.createElement("button");
  btn.textContent = "Terminé";
  btn.onclick = () => completeTask(task.id, li);

  li.appendChild(btn);
  taskList.appendChild(li);
}

function completeTask(id, li) {
  fetch(API_URL + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: true })
  })
  .then(res => res.json())
  .then(() => {
    li.classList.add("completed");
    taskMessage.textContent = "Tâche marquée comme terminée";
  });
}

taskForm.addEventListener("submit", e => {
  e.preventDefault();

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: taskInput.value,
      completed: false
    })
  })
  .then(res => res.json())
  .then(data => {
    addTaskToDOM(data);
    taskInput.value = "";
  });
});


// EXERCICE 2 - DOG IMAGES

const breedSelect = document.getElementById("breedSelect");
const dogImages = document.getElementById("dogImages");
const searchBreed = document.getElementById("searchBreed");

fetch("https://dog.ceo/api/breeds/list/all")
  .then(res => res.json())
  .then(data => {
    const breeds = Object.keys(data.message);

    breeds.forEach(breed => {
      const option = document.createElement("option");
      option.value = breed;
      option.textContent = breed;
      breedSelect.appendChild(option);
    });

    searchBreed.addEventListener("input", () => {
      const filter = searchBreed.value.toLowerCase();
      breedSelect.innerHTML = "<option value=''>-- Choisir une race --</option>";

      breeds
        .filter(b => b.includes(filter))
        .forEach(b => {
          const option = document.createElement("option");
          option.value = b;
          option.textContent = b;
          breedSelect.appendChild(option);
        });
    });
  });

breedSelect.addEventListener("change", () => {
  dogImages.innerHTML = "";

  fetch(`https://dog.ceo/api/breed/${breedSelect.value}/images`)
    .then(res => res.json())
    .then(data => {
      data.message.slice(0, 6).forEach(imgUrl => {
        const img = document.createElement("img");
        img.src = imgUrl;
        dogImages.appendChild(img);
      });
    });
});


// EXERCICE 3 - CURRENCY

const currencyForm = document.getElementById("currencyForm");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");

fetch("https://open.er-api.com/v6/latest/USD")
  .then(res => res.json())
  .then(data => {
    const currencies = Object.keys(data.rates);

    currencies.forEach(currency => {
      const option1 = document.createElement("option");
      option1.value = currency;
      option1.textContent = currency;

      const option2 = option1.cloneNode(true);

      fromCurrency.appendChild(option1);
      toCurrency.appendChild(option2);
    });
  });

currencyForm.addEventListener("submit", e => {
  e.preventDefault();

  const amount = document.getElementById("amount").value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  fetch(`https://open.er-api.com/v6/latest/${from}`)
    .then(res => res.json())
    .then(data => {
      const rate = data.rates[to];
      const converted = amount * rate;
      result.textContent = `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
    });
});
