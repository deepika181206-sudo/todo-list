const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function render() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  list.innerHTML = "";
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.className = "card" + (task.done ? " done" : "");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.onchange = () => { task.done = box.checked; render(); };

    const text = document.createElement("span");
    text.textContent = task.text;

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => { tasks.splice(i, 1); render(); };

    li.append(box, text, del);
    list.append(li);
  });
  const left = tasks.filter(t => !t.done).length;
  document.getElementById("count").textContent = `${left} task(s) pending`;
}

form.onsubmit = e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = "";
  render();
};
render();
