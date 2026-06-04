document.addEventListener("DOMContentLoaded", () => {

    let appData = {};

    fetch("data/data.json")
        .then(res => res.json())
        .then(data => {

            appData = data;

            renderTaskStats();
            renderTeam();
            renderOverdueTasks();
            renderCompletedTasks();
        });

    function getMemberName(id){

        const member = appData.team.find(
            member => member.id === id
        );

        return member ? member.name : "Unknown";
    }

    function renderTaskStats(){

        let counts = {
            pending:0,
            "in-progress":0,
            review:0,
            completed:0
        };

        appData.tasks.forEach(task => {

            if(counts[task.status] !== undefined){
                counts[task.status]++;
            }
        });

        const activeTasks = appData.tasks.filter(
            task => task.status !== "completed"
        ).length;

        document.getElementById("activeTaskCount").innerText =
            activeTasks;

        document.getElementById("pendingCount").innerText =
            counts.pending;

        document.getElementById("progressCount").innerText =
            counts["in-progress"];

        document.getElementById("reviewCount").innerText =
            counts.review;

        document.getElementById("completedCount").innerText =
            counts.completed;
    }

    function renderTeam(){

        const container =
            document.getElementById("teamList");

        container.innerHTML = "";

        appData.team.forEach(member => {

            container.innerHTML += `
                <div class="team-member-admin">

                    <div class="team-avatar-admin"></div>

                    <div>

                        <div class="team-name-admin">
                            ${member.name}
                        </div>

                        <div class="team-role-admin">
                            ${member.role}
                        </div>

                    </div>

                </div>
            `;
        });
    }

    function renderOverdueTasks(){

        const container =
            document.getElementById("overdueList");

        const today = new Date();

        const overdueTasks =
            appData.tasks.filter(task => {

                return task.status !== "completed" &&
                    new Date(task.due) < today;
            });

        container.innerHTML = "";

        overdueTasks.forEach(task => {

            container.innerHTML += `
                <div class="dashboard-task-admin">

                    <div class="task-icon-admin"></div>

                    <div>

                        <div class="dashboard-task-title-admin">
                            ${task.title}
                        </div>

                        <div class="dashboard-task-sub-admin">
                            Assigned To ${getMemberName(task.assignedTo)}
                        </div>

                    </div>

                </div>
            `;
        });
    }

    function renderCompletedTasks(){

        const container =
            document.getElementById("completedList");

        const completed =
            appData.tasks.filter(
                task => task.status === "completed"
            );

        container.innerHTML = "";

        completed.forEach(task => {

            container.innerHTML += `
                <div class="dashboard-task-admin">

                    <div class="task-icon-admin"></div>

                    <div>

                        <div class="dashboard-task-title-admin">
                            ${task.title}
                        </div>

                        <div class="dashboard-task-sub-admin">
                            Assigned To ${getMemberName(task.assignedTo)}
                        </div>

                    </div>

                </div>
            `;
        });
    }

});