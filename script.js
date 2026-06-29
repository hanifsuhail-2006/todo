// ==============================
// Selecting DOM Elements
// ==============================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const date = document.getElementById("date");

// ==============================
// Display Current Date
// ==============================

const today = new Date();

date.innerHTML = today.toDateString();

// ==============================
// Add Task Function
// ==============================

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task!");

        return;
    }

    // Create List Item
    const li = document.createElement("li");

    li.className = "task";

    // Create Task Text
    const span = document.createElement("span");

    span.innerText = taskText;

    // Mark Complete
    span.addEventListener("click", function () {

        span.classList.toggle("completed");

        updateCount();

    });

    // Delete Button
    const deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.className = "deleteBtn";

    deleteBtn.addEventListener("click", function () {

        li.remove();

        updateCount();

    });

    // Append Elements
    li.appendChild(span);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Clear Input
    taskInput.value = "";

    taskInput.focus();

    updateCount();

}

// ==============================
// Update Remaining Task Count
// ==============================

function updateCount() {

    const allTasks = document.querySelectorAll(".task");

    let remaining = 0;

    allTasks.forEach(function(task){

        const span = task.querySelector("span");

        if(!span.classList.contains("completed")){

            remaining++;

        }

    });

    taskCount.innerText = remaining;

}

// ==============================
// Button Click
// ==============================

addBtn.addEventListener("click", addTask);

// ==============================
// Enter Key Support
// ==============================

taskInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        addTask();

    }

});

// ==============================
// Initial Count
// ==============================

updateCount();