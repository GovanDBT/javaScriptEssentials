// array objects of tasks
let tasks = [];

const taskInput = document.getElementById("taskInput"); // access task input
const addTaskBtn = document.getElementById("addTaskBtn"); // access add task button
const clearCompletedBtn = document.getElementById("clearCompletedBtn"); // access clear completed task button
const clearTasks = document.getElementById("clearTasks"); // access clear all tasks button

// Event listeners
addTaskBtn.addEventListener('click', addTask);
clearCompletedBtn.addEventListener("click", clearCompletedTasks);
clearTasks.addEventListener("click", clearAllTasks);

// add task to list function
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
        tasks.push({ text: taskText});
        taskInput.value = "";
        displayTasks();
    }
}

// display task on webpage function
function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = `<input type="checkbox" id="task-${index}" ${task.completed ? "checked" : ""}>
            <label for="task-${index}">${task.text}</label>`;
        if (task.completed) li.style.textDecoration = "line-through";
        li.querySelector("input").addEventListener("change", () => toggleTask(index));
        taskList.appendChild(li);
    });
}


function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}


function clearCompletedTasks() {
    tasks = tasks.filter(task => !task.completed);
    displayTasks();
}

function clearAllTasks() {
    tasks.splice(0);
    displayTasks();
}
