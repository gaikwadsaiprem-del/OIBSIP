const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

let pendingTasks = JSON.parse(localStorage.getItem("pendingTasks")) || [];
let completedTasks = JSON.parse(localStorage.getItem("completedTasks")) || [];

// Save data
function saveTasks() {
    localStorage.setItem("pendingTasks", JSON.stringify(pendingTasks));
    localStorage.setItem("completedTasks", JSON.stringify(completedTasks));
}

// Show tasks
function displayTasks() {

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    pendingCount.innerText = pendingTasks.length;
    completedCount.innerText = completedTasks.length;

    // Pending Tasks
    pendingTasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <div class="task">${task.name}</div>
            <div class="time">${task.time}</div>

            <div class="buttons">
                <button class="complete" onclick="completeTask(${index})">✓</button>

                <button class="edit" onclick="editTask(${index})">Edit</button>

                <button class="delete" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        pendingList.appendChild(li);

    });

    // Completed Tasks
    completedTasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <div class="task">
                <s>${task.name}</s>
            </div>

            <div class="time">${task.time}</div>

            <div class="buttons">

                <button class="delete" onclick="deleteCompleted(${index})">
                    Delete
                </button>

            </div>
        `;

        completedList.appendChild(li);

    });

    saveTasks();
}

// Add Task
addBtn.addEventListener("click", function () {

    const text = taskInput.value.trim();

    if (text == "") {
        alert("Please enter a task.");
        return;
    }

    const task = {
        name: text,
        time: new Date().toLocaleString()
    };

    pendingTasks.push(task);

    taskInput.value = "";

    displayTasks();

});

// Complete Task
function completeTask(index) {

    completedTasks.push(pendingTasks[index]);

    pendingTasks.splice(index, 1);

    displayTasks();

}

// Edit Task
function editTask(index) {

    let newTask = prompt("Edit Task", pendingTasks[index].name);

    if (newTask != null && newTask.trim() != "") {

        pendingTasks[index].name = newTask;

        displayTasks();

    }

}

// Delete Pending Task
function deleteTask(index) {

    pendingTasks.splice(index, 1);

    displayTasks();

}

// Delete Completed Task
function deleteCompleted(index) {

    completedTasks.splice(index, 1);

    displayTasks();

}

// Load Tasks
displayTasks();s