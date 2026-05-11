let appData = {};

fetch("data/data.json")
    .then(res => res.json())
    .then(data => {
        appData = data;
        renderTasks();
    });

function renderTasks() {

    document.getElementById("pending-col").innerHTML = "";
    document.getElementById("progress-col").innerHTML = "";
    document.getElementById("review-col").innerHTML = "";
    document.getElementById("completed-col").innerHTML = "";

    appData.tasks.forEach(task => {

        const card = createTaskCard(task);

        if (task.status === "pending") {
            document.getElementById("pending-col").appendChild(card);
        }

        if (task.status === "in-progress") {
            document.getElementById("progress-col").appendChild(card);
        }

        if (task.status === "review") {
            document.getElementById("review-col").appendChild(card);
        }

        if (task.status === "completed") {
            document.getElementById("completed-col").appendChild(card);
        }
    });
}

function openTaskModal(task) {

    document.getElementById("modalTitle").innerText = task.title;
    document.getElementById("modalDesc").innerText = task.description;

    document.getElementById("modalClient").innerText = task.client || "N/A";
    document.getElementById("modalDue").innerText = task.due || "N/A";

    const link = document.getElementById("modalLink");
    link.href = task.link || "#";

    document.getElementById("taskModal").classList.add("active");
}

function closeTaskModal() {
    document.getElementById("taskModal").classList.remove("active");
}

function createTaskCard(task) {
    const div = document.createElement("div");
    div.className = "task-card";

    div.onclick = () => openTaskModal(task);

    const tag = getUrgencyTag(task);

    div.innerHTML = `
        <div class="task-top">
            <div class="task-title">${task.title}</div>

            ${tag ? `<span class="urgency-tag ${tag.class}">${tag.text}</span>` : ""}
        </div>

        <div class="task-desc">${task.description}</div>

        <div class="task-actions">
            <button onclick="event.stopPropagation(); moveTask(${task.id}, 'back')">←</button>
            <button onclick="event.stopPropagation(); moveTask(${task.id}, 'forward')">→</button>
        </div>
    `;

    return div;
}

function getUrgencyTag(task) {

    if (task.status === "completed") return null;

    const today = new Date();
    const dueDate = new Date(task.due);

    // reset time (important)
    today.setHours(0,0,0,0);
    dueDate.setHours(0,0,0,0);

    const diffTime = dueDate - today;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    if (diffDays < 0) {
        return { text: "Overdue", class: "overdue" };
    }

    if (diffDays === 0) {
        return { text: "Due Today", class: "today" };
    }

    if (diffDays === 1) {
        return { text: "Due Tomorrow", class: "tomorrow" };
    }
        if (diffDays <= 3) {
        return { text: `${diffDays} Days Left`, class: "soon" };
    }

    return null;
}

function moveTask(taskId, direction) {

    const statuses = ["pending", "in-progress", "review", "completed"];

    let task = appData.tasks.find(t => t.id === taskId);
    let index = statuses.indexOf(task.status);

    if (direction === "forward" && index < statuses.length - 1)
        task.status = statuses[index + 1];

    if (direction === "back" && index > 0)
        task.status = statuses[index - 1];

    renderTasks();
}

function deleteTask(taskId) {
    appData.tasks = appData.tasks.filter(t => t.id !== taskId);
    renderTasks();
}

function addTask(title, description) {
    appData.tasks.push({
        id: Date.now(),
        title,
        description,
        status: "pending",
        assignedTo: 1
    });

    renderTasks();
}

fetch("data/data.json")
    .then(res => res.json())   // 🔥 THIS LINE WAS MISSING
    .then(data => {
        console.log("DATA:", data);  // debug

        appData = data;
        renderTasks();
    })
    .catch(err => {
        console.error("ERROR:", err);
    });