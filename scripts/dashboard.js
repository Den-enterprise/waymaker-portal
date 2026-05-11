document.addEventListener("DOMContentLoaded", () => {
    // global data
    let appData = {};

    // LOAD DATA
    fetch("data/data.json")
        .then(res => res.json())
        .then(data => {
            appData = data;

            renderTaskStats();
            renderTeam();
        });

    // =========================
    // TASK COUNTS
    // =========================
    function renderTaskStats() {

        let counts = {
            pending: 0,
            "in-progress": 0,
            review: 0,
            completed: 0
        };

        appData.tasks.forEach(task => {
            if (counts[task.status] !== undefined) {
                counts[task.status]++;
            }
        });

        const activeTasks = appData.tasks.filter(
            task => task.status !== "completed"
        ).length;

        
        const today = new Date();
        today.setHours(0,0,0,0);

        let completedToday = 0;

        appData.tasks.forEach(task => {

            if (task.status === "completed" && task.completedOn) {

                const completedDate = new Date(task.completedOn);
                completedDate.setHours(0,0,0,0);

                if (completedDate.getTime() === today.getTime()) {
                    completedToday++;
                }
            }
        });

        document.querySelector(".circle").innerText = activeTasks;

        document.getElementById("pendingCount").innerText = counts.pending;
        document.getElementById("progressCount").innerText = counts["in-progress"];
        document.getElementById("reviewCount").innerText = counts.review;
        document.getElementById("completedCount").innerText = completedToday;
    }

    // =========================
    // TEAM LIST
    // =========================
    function renderTeam() {

    const container = document.getElementById("team-list");

    if (!container) {
        console.warn("team-list not found on this page");
        return;
    }

    container.innerHTML = "";

    appData.team.forEach(member => {

        const div = document.createElement("div");
        div.className = "team-item";

        div.innerHTML = `
            <div class="avatar"></div>
            <div>
                <div class="name">${member.name}</div>
                <div class="role">${member.role}</div>
            </div>
        `;

        container.appendChild(div);
    });
}
});