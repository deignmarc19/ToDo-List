// Get elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");

// Count remaining tasks
function updateCounter() {
    const remaining = taskList.querySelectorAll("li:not(.completed)").length;
    counter.innerText = remaining + " tasks remaining";
}

// Add task function
function addTask() {
    const taskText = taskInput.value.trim();

    // Can't add empty task
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create new task item
    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", function() {
        if (checkbox.checked) {
            li.classList.add("completed");
        } else {
            li.classList.remove("completed");
        }
        updateCounter();
    });

    // Task text
    const span = document.createElement("span");
    span.innerText = taskText;

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "✕";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCounter();
    });

    // Put it all together
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
    updateCounter();
}

// Click Add button
addBtn.addEventListener("click", addTask);

// Press Enter key
taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});