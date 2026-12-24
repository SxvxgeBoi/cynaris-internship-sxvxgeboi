
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");
const emptyMessage = document.querySelector("#emptyMessage");

let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];

function saveTasks() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function updateTaskCount() {
    const remaining = tasks.filter(task => !task.completed).length;
    taskCount.textContent = `${remaining} remaining`;
    emptyMessage.style.display = tasks.length === 0 ? "block" : "none";
}

function createTaskElement(task) {
    const listItem = document.createElement("li");
    listItem.classList.add("task-item");

    if (task.completed) {
        listItem.classList.add("completed");
    }

    const taskText = document.createElement("span");
    taskText.classList.add("task-text");
    taskText.textContent = task.text;

    const actions = document.createElement("div");
    actions.classList.add("task-actions");

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.classList.add("complete-btn");
    completeButton.textContent = task.completed ? "Undo" : "Complete";
    completeButton.dataset.action = "complete";
    completeButton.dataset.id = task.id;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("delete-btn");
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = task.id;

    actions.appendChild(completeButton);
    actions.appendChild(deleteButton);

    listItem.appendChild(taskText);
    listItem.appendChild(actions);

    return listItem;
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const taskElement = createTaskElement(task);
        taskList.appendChild(taskElement);
    });

    updateTaskCount();
}

function addTask(text) {
    const newTask = {
        id: Date.now().toString(),
        text: text,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
}

function completeTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    const taskElement = [...taskList.children].find(item => {
        const button = item.querySelector("[data-id]");
        return button && button.dataset.id === id;
    });

    if (taskElement) {
        taskList.removeChild(taskElement);
    }

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

taskForm.addEventListener("submit", event => {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (!text) {
        taskInput.focus();
        return;
    }

    addTask(text);
    taskInput.value = "";
    taskInput.focus();
});

// Event delegation: one listener handles all dynamically created buttons.
taskList.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button || !taskList.contains(button)) {
        return;
    }

    const id = button.dataset.id;
    const action = button.dataset.action;

    if (action === "complete") {
        completeTask(id);
    }

    if (action === "delete") {
        deleteTask(id);
    }
});

// Restore saved tasks when the page loads.
renderTasks();
