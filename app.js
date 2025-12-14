const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task on Button Click
addBtn.addEventListener("click", addTask);

// Add Task on Enter Key
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create <li>
    const li = document.createElement("li");

    // Task text
    const taskPara = document.createElement("p");
    taskPara.className = "task-text";
    taskPara.textContent = taskText;

    // Date
    const dateSpan = document.createElement("span");
    dateSpan.className = "task-date";
    const now = new Date();
    dateSpan.textContent = now.toLocaleDateString() + " " + now.toLocaleTimeString();

    // Buttons container
    const btnDiv = document.createElement("div");
    btnDiv.className = "buttons";

    // Complete button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.className = "complete-btn";
    completeBtn.onclick = () => {
        li.classList.toggle("completed");
    };

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    editBtn.onclick = () => {
        const newTask = prompt("Edit your task:", taskPara.textContent);
        if (newTask && newTask.trim() !== "") {
            taskPara.textContent = newTask.trim();
        }
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => {
        if (confirm("Are you sure you want to delete this task?")) {
            li.remove();
        }
    };

    // Append buttons
    btnDiv.appendChild(completeBtn);
    btnDiv.appendChild(editBtn);
    btnDiv.appendChild(deleteBtn);

    // Add everything to <li>
    li.appendChild(taskPara);
    li.appendChild(dateSpan);
    li.appendChild(btnDiv);

    // Add <li> to <ul>
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
}
