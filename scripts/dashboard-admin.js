document.addEventListener("DOMContentLoaded", () => {

    fetch("data/data.json")
        .then(res => res.json())
        .then(data => {

            const tasks = data.tasks;
            const team = data.team;

            renderTaskStats(tasks);
            renderTeam(team);
            renderOverdueTasks(tasks, team);
            renderCompletedTasks(tasks, team);

        })
        .catch(err => {
            console.error("Error loading data:", err);
        });

});


/* ==========================================
   TASK STATS
========================================== */

function renderTaskStats(tasks) {

    const pending =
        tasks.filter(t => t.status === "pending").length;

    const progress =
        tasks.filter(t => t.status === "in-progress").length;

    const review =
        tasks.filter(t => t.status === "review").length;

    const completed =
        tasks.filter(t => t.status === "completed").length;

    const activeTasks =
        pending + progress + review;

    document.getElementById("activeTaskCount").textContent =
        activeTasks;

    document.getElementById("pendingCount").textContent =
        pending;

    document.getElementById("progressCount").textContent =
        progress;

    document.getElementById("reviewCount").textContent =
        review;

    document.getElementById("completedCount").textContent =
        completed;
}


/* ==========================================
   TEAM
========================================== */

function renderTeam(team) {

    const container =
        document.getElementById("teamList");

    if (!container) return;

    container.innerHTML = "";

    team.forEach(member => {

        container.innerHTML += `
            <div class="dashboard-task-admin">

                <div class="task-icon-admin"></div>

                <div>

                    <div class="dashboard-task-title-admin">
                        ${member.name}
                    </div>

                    <div class="dashboard-task-sub-admin">
                        ${member.role}
                    </div>

                </div>

            </div>
        `;
    });

}


/* ==========================================
   OVERDUE TASKS
========================================== */

function renderOverdueTasks(tasks, team) {

    const container =
        document.getElementById("overdueList");

    if (!container) return;

    container.innerHTML = "";

    const today = new Date();

    const overdueTasks = tasks.filter(task => {

        return (
            task.status !== "completed" &&
            new Date(task.due) < today
        );

    });

    overdueTasks.forEach(task => {

        const member =
            team.find(m => m.id === task.assignedTo);

        container.innerHTML += `
            <div class="dashboard-task-admin">

                <div class="task-icon-admin"></div>

                <div>

                    <div class="dashboard-task-title-admin">
                        ${task.title}
                    </div>

                    <div class="dashboard-task-sub-admin">
                        Assigned To ${member ? member.name : "Unknown"}
                    </div>

                </div>

            </div>
        `;
    });

}


/* ==========================================
   COMPLETED TASKS
========================================== */

function renderCompletedTasks(tasks, team) {

    const container =
        document.getElementById("completedList");

    if (!container) return;

    container.innerHTML = "";

    const completedTasks =
        tasks.filter(task =>
            task.status === "completed"
        );

    completedTasks.forEach(task => {

        const member =
            team.find(m => m.id === task.assignedTo);

        container.innerHTML += `
            <div class="dashboard-task-admin">

                <div class="task-icon-admin"></div>

                <div>

                    <div class="dashboard-task-title-admin">
                        ${task.title}
                    </div>

                    <div class="dashboard-task-sub-admin">
                        Assigned To ${member ? member.name : "Unknown"}
                    </div>

                </div>

            </div>
        `;
    });

}