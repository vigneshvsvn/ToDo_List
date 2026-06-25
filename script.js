// Array-based data store
let todos = [];

// Current filter status
let currentFilter = "all";

// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");
const taskCount = document.getElementById("taskCount");

// Add task button event
addBtn.addEventListener("click", addTask);

// Add task when Enter key is pressed
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

// Search task event
searchInput.addEventListener("input", displayTasks);

// Add a new task
function addTask() {
  const taskName = taskInput.value.trim();

  // Validation
  if (taskName === "") {
    showMessage("Please enter a task.");
    return;
  }

  // Todo object
  const todo = {
    id: Date.now(),
    name: taskName,
    completed: false,
  };

  // Add object to array
  todos.push(todo);

  taskInput.value = "";
  showMessage("");
  displayTasks();
}

// Display all tasks dynamically
function displayTasks() {
  const searchText = searchInput.value.toLowerCase();

  // Filter based on status and search text
  const filteredTodos = todos.filter(function (todo) {
    const matchesSearch = todo.name.toLowerCase().includes(searchText);

    if (currentFilter === "completed") {
      return todo.completed === true && matchesSearch;
    } else if (currentFilter === "pending") {
      return todo.completed === false && matchesSearch;
    } else {
      return matchesSearch;
    }
  });

  taskList.innerHTML = "";

  // Empty task message
  if (filteredTodos.length === 0) {
    taskList.innerHTML = `<li class="empty-message">No tasks found.</li>`;
    updateTaskCount();
    return;
  }

  // Create task elements
  filteredTodos.forEach(function (todo) {
    const li = document.createElement("li");
    li.classList.add("task-item");

    if (todo.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
            <span class="task-name" onclick="toggleTask(${todo.id})">
                ${todo.name}
            </span>

            <div class="task-actions">
                <button class="edit-btn" onclick="editTask(${todo.id})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${todo.id})">Delete</button>
            </div>
        `;

    taskList.appendChild(li);
  });

  updateTaskCount();
}

// Mark task as completed or pending
function toggleTask(id) {
  const todo = todos.find(function (todo) {
    return todo.id === id;
  });

  if (todo) {
    todo.completed = !todo.completed;
    displayTasks();
  }
}

// Edit existing task
function editTask(id) {
  const todo = todos.find(function (todo) {
    return todo.id === id;
  });

  if (!todo) {
    showMessage("Task not found.");
    return;
  }

  const updatedTask = prompt("Edit your task:", todo.name);

  if (updatedTask === null) {
    return;
  }

  if (updatedTask.trim() === "") {
    showMessage("Task cannot be empty.");
    return;
  }

  todo.name = updatedTask.trim();
  showMessage("");
  displayTasks();
}

// Delete task
function deleteTask(id) {
  const confirmDelete = confirm("Are you sure you want to delete this task?");

  if (!confirmDelete) {
    return;
  }

  todos = todos.filter(function (todo) {
    return todo.id !== id;
  });

  displayTasks();
}

// Filter tasks
function filterTasks(status, clickedButton) {
  currentFilter = status;

  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach(function (button) {
    button.classList.remove("active");
  });

  clickedButton.classList.add("active");

  displayTasks();
}

// Show validation/error message
function showMessage(text) {
  message.innerText = text;
}

// Show task count
function updateTaskCount() {
  const completedTasks = todos.filter(function (todo) {
    return todo.completed === true;
  });

  taskCount.innerText = `Total: ${todos.length} | Completed: ${completedTasks.length} | Pending: ${todos.length - completedTasks.length}`;
}

// Initial display
displayTasks();
