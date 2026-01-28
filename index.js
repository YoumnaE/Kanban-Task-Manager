const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");
const modal = document.getElementById("addModal");
const taskTitle = document.getElementById("taskTitle");
const priorityInput = document.getElementById("priority");
const dueDate = document.getElementById("date");
const desc = document.getElementById("desc");
addBtn.addEventListener("click", () => {
    addTask();
});
let tasks = {
    todo: [],
    "in-progress": [],
    completed: []
};
load();
function addTask() {
    const task = {
        id: Date.now(),
        index: tasks.todo.length,
        title: taskTitle.value,
        description: desc.value,
        priority: priorityInput.value,
        date: dueDate.value
    };
    tasks.todo.push(task);
    save();
    render();
    clearForm();
}
function render() {
    ["todo", "in-progress", "completed"].forEach(col => {
        const container = document.getElementById(`${col}-view`);
        container.innerHTML = "";
        const counter = document.querySelector(`[data-status="${col}"] p`);
        if (counter)
            counter.textContent = `${tasks[col].length} Tasks`;
        tasks[col].forEach(task => {
            container.innerHTML += `<div class="mt-3 shadow-sm view-box p-3">
                    <div class="d-flex justify-content-between">
                    <span class="text-secondary fs-8">#0${task.index + 1}</span>
                    <div class="d-flex">
                        <button data-bs-toggle="modal" data-bs-target="#addModal" onclick="editTask('${col}', ${task.id})" class="form-control text-secondary"><i class="fa-solid fa-pen fs-8 m-0"></i></button>
                        <button onclick="deleteTask('${col}',${task.id})" class="form-control text-secondary"><i class="fa-solid fa-trash fs-8"></i></button>
                    </div>
                    </div>
                    <p class="fw-bold">${task.title}</p>
                    <p class="text-secondary m-0">${task.description}</p>
                    <span class="bg-warning-subtle text-warning rounded-2 p-1 fs-8 fw-bold">${task.priority}</span>
                    <div>
                        <span class="text-secondary fs-8"><i class="fa-regular fa-calendar"></i> Feb 5</span>
                        <span class="text-secondary fs-8"><i class="fa-regular fa-clock"></i> Just now</span>
                    </div>
                    <div class="d-flex gap-2">
                    ${col !== "todo" ? `<button onclick="moveTask('${col}','todo',${task.id})" class="form-control text-secondary bg-secondary-subtle rounded-2 p-2 fs-8 mt-2"><i class="fa-solid fa-rotate-right"></i> To Do</button>` : ""}
                    ${col !== "in-progress" ? `<button onclick="moveTask('${col}','in-progress',${task.id})" class="form-control text-warning bg-warning-subtle rounded-2 p-2 fs-8 mt-2"><i class="fa-solid fa-play"></i> Start</button>` : ""}
                    ${col !== "completed" ? `<button onclick="moveTask('${col}','completed',${task.id})" class="form-control text-success bg-success-subtle rounded-2 p-2 fs-8 mt-2"><i class="fa-solid fa-check"></i> Complete</button>` : ""}
                    </div>
                </div>`;
        });
    });
}
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function load() {
    const data = localStorage.getItem("tasks");
    if (data) {
        tasks = JSON.parse(data);
    }
    render();
}
function moveTask(from, to, id) {
    const task = tasks[from].find(t => t.id === id);
    if (!task)
        return;
    tasks[from] = tasks[from].filter(t => t.id !== id);
    tasks[to].push(task);
    save();
    render();
}
function deleteTask(column, id) {
    const taskIndex = tasks[column].findIndex(i => i.id === id);
    if (taskIndex === -1)
        return;
    tasks[column].splice(taskIndex, 1);
    save();
    render();
}
function editTask(col, id) {
    const task = tasks[col].find(t => t.id === id);
    if (!task)
        return;
    taskTitle.value = task.title;
    desc.value = task.description;
    priorityInput.value = task.priority;
    dueDate.value = task.date;
    addBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
    updateBtn.setAttribute("data-col", col);
    updateBtn.setAttribute("data-id", id.toString());
}
updateBtn.addEventListener("click", function () {
    const col = updateBtn.getAttribute("data-col");
    const id = Number(updateBtn.getAttribute("data-id"));
    const task = tasks[col].find(t => t.id === id);
    if (!task)
        return;
    task.title = taskTitle.value;
    task.description = desc.value;
    task.priority = priorityInput.value;
    task.date = dueDate.value;
    save();
    render();
    updateBtn.classList.add("d-none");
    addBtn.classList.remove("d-none");
    clearForm();
});
function clearForm() {
    taskTitle.value = "";
    desc.value = "";
    priorityInput.value = "";
    dueDate.value = "";
}