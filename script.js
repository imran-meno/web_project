let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let darkMode = false;

// Notification permission
if ("Notification" in window) {
    Notification.requestPermission();
}

function addTask() {
    let text = taskInput.value.trim();
    let date = dueDate.value;
    let priority = document.getElementById("priority").value;

    if (text === "") {
        alert("Task cannot be empty");
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        date,
        priority,
        completed: false
    });

    saveTasks();
    renderTasks();
    taskInput.value = "";
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function editTask(id) {
    let task = tasks.find(t => t.id === id);
    let newText = prompt("Edit task", task.text);

    if (newText && newText.trim() !== "") {
        task.text = newText;
        saveTasks();
        renderTasks();
    }
}

function toggleComplete(id) {
    let task = tasks.find(t => t.id === id);
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
}

function renderTasks() {
    let list = document.getElementById("taskList");
    let search = document.getElementById("search").value.toLowerCase();
    let filter = document.getElementById("filterPriority").value;

    list.innerHTML = "";

    let filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(search) &&
        (filter === "All" || task.priority === filter)
    );

    filteredTasks.forEach(task => {
        let li = document.createElement("li");

        li.innerHTML = `
            <div class="task-info">
                <div>
                    <strong class="${task.completed ? 'completed' : ''}">
                        ${task.text}
                    </strong><br>
                    <small>${task.date || "No due date"}</small><br>
                    <span class="${task.priority.toLowerCase()}">${task.priority}</span>
                </div>
                <div class="actions">
                    <button onclick="toggleComplete(${task.id})">✔</button>
                    <button onclick="editTask(${task.id})">✏️</button>
                    <button onclick="deleteTask(${task.id})">🗑</button>
                </div>
            </div>
        `;

        list.appendChild(li);
    });

    updateStats();
}

function updateStats() {
    total.innerText = "Total: " + tasks.length;
    completed.innerText = "Completed: " + tasks.filter(t => t.completed).length;
    pending.innerText = "Pending: " + tasks.filter(t => !t.completed).length;
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Reminder check
setInterval(() => {
    let today = new Date().toISOString().split("T")[0];

    tasks.forEach(task => {
        if (task.date === today && !task.completed) {
            new Notification("Task Reminder", {
                body: task.text
            });
        }
    });
}, 60000);

// Dark mode
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    darkMode = !darkMode;
    themeToggle.textContent = darkMode ? "☀️" : "🌙";
});

renderTasks();
