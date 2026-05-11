let appData = {};

fetch("data/data.json")
    .then(res => res.json())
    .then(data => {
        appData = data;
        renderPastWorks();
    });

// =========================
// RENDER PAST WORKS
// =========================
function renderPastWorks() {

    const container = document.getElementById("pastWorks");
    container.innerHTML = "";

    // 🔥 get completed tasks only
    let completedTasks = appData.tasks.filter(
        t => t.status === "completed" && t.completedOn
    );

    // 🔥 sort newest → oldest
    completedTasks.sort((a, b) =>
        new Date(b.completedOn) - new Date(a.completedOn)
    );

    // 🔥 group by date
    let grouped = {};

    completedTasks.forEach(task => {
        if (!grouped[task.completedOn]) {
            grouped[task.completedOn] = [];
        }
        grouped[task.completedOn].push(task);
    });

    // 🔥 render
    Object.keys(grouped).forEach(date => {

        const block = document.createElement("div");
        block.className = "work-block";

        const formattedDate = new Date(date).toDateString();

        const dateEl = document.createElement("div");
        dateEl.className = "work-date";
        dateEl.innerText = formattedDate;

        const list = document.createElement("ul");
        list.className = "work-list";

        grouped[date].forEach(task => {
            const li = document.createElement("li");
            li.innerText = task.title;

            // 🔥 click → open modal
            li.onclick = () => openTaskModal(task);

            list.appendChild(li);
        });

        block.appendChild(dateEl);
        block.appendChild(list);

        container.appendChild(block);
    });
}

// =========================
// MODAL FUNCTIONS
// =========================
function openTaskModal(task) {
    document.getElementById("modalTitle").innerText = task.title;
    document.getElementById("modalDesc").innerText = task.description || "";
    document.getElementById("modalClient").innerText = task.client || "N/A";
    document.getElementById("modalDue").innerText = task.due || "N/A";

    const link = document.getElementById("modalLink");
    link.href = task.link || "#";

    document.getElementById("taskModal").classList.add("active");
}

function closeTaskModal() {
    document.getElementById("taskModal").classList.remove("active");
}


