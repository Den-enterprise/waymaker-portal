
let appData = {};
let currentDate = new Date();

fetch("data/data.json")
    .then(res => res.json())
    .then(data => {
        appData = data;
        renderCalendar();
    });

// =========================
// RENDER CALENDAR
// =========================
function renderCalendar() {

    const grid = document.getElementById("calendarGrid");
    grid.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    document.getElementById("monthLabel").innerText =
        currentDate.toLocaleString("default", { month: "long", year: "numeric" });

    // empty slots before month starts
    for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div></div>`;
        console.log(i);
    }

    console.log("Rendering days...");

    // actual days
    for (let day = 1; day <= totalDays; day++) {
        console.log(day);
        const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;

        let tasks = appData.tasks.filter(t => t.due === dateStr);

        const dayDiv = document.createElement("div");
        dayDiv.className = "day";

        const number = document.createElement("div");
        number.className = "day-number";
        number.innerText = day;

        dayDiv.appendChild(number);

        // 🔥 create clickable tasks
        tasks.forEach(t => {

            const pill = document.createElement("div");
            pill.className = `task-pill ${t.status}`;
            pill.innerText = t.title;

            // ✅ THIS is what you need
            pill.onclick = () => openTaskModal(t);

            dayDiv.appendChild(pill);
        });

        grid.appendChild(dayDiv);
        
    }
}


pill.onclick = () => {
    console.log("CLICKED:", t);
    openTaskModal(t);
};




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




// =========================
// MONTH NAVIGATION
// =========================
function changeMonth(step) {
    currentDate.setMonth(currentDate.getMonth() + step);
    renderCalendar();
}

renderCalendar();