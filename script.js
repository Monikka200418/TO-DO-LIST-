console.log("JavaScript Connected");

const taskInput = document.getElementById("input-Task");
const addTaskButton = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Load tasks when page opens
renderTasks();

addTaskButton.addEventListener("click", addTask);

function addTask() {

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please Enter Task");
        return;
    }

    tasks.push({
        text: task,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        // Tick Button
        const tickBtn = document.createElement("span");
        tickBtn.classList.add("tick-btn");
        tickBtn.innerHTML = task.completed ? "✅" : "⬜";

        // Task Text
        const taskText = document.createElement("span");
        taskText.classList.add("task-text");
        taskText.textContent = task.text;

        if (task.completed) {
            li.classList.add("completed");
        }

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        // Push buttons right side
        taskText.style.flex = "1";

        li.appendChild(tickBtn);
        li.appendChild(taskText);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

        // Complete Task
        tickBtn.addEventListener("click", () => {

            tasks[index].completed =
                !tasks[index].completed;

            saveTasks();
            renderTasks();
        });

        // Edit Task
        editBtn.addEventListener("click", () => {

            const newTask = prompt(
                "Edit Task:",
                tasks[index].text
            );

            if (
                newTask &&
                newTask.trim() !== ""
            ) {
                tasks[index].text =
                    newTask.trim();

                saveTasks();
                renderTasks();
            }
        });

        // Delete Task
        deleteBtn.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();
            renderTasks();
        });

    });
}

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}
