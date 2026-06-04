document.addEventListener("DOMContentLoaded", () => {

    let allTasks = [];
    let allMembers = [];

    let filters = {
        client: "all",
        member: "all",
        date: "newest"
    };

    fetch("data/data.json")
        .then(res => res.json())
        .then(data => {

            allMembers = data.team;

            allTasks = data.tasks.filter(
                task => task.status === "review"
            );

            populateFilters();
            applyFilters();

            document
                .getElementById("clientFilter")
                .addEventListener("change", e => {

                    filters.client = e.target.value;
                    applyFilters();
                });

            document
                .getElementById("memberFilter")
                .addEventListener("change", e => {

                    filters.member = e.target.value;
                    applyFilters();
                });

            document
                .getElementById("dateFilter")
                .addEventListener("change", e => {

                    filters.date = e.target.value;
                    applyFilters();
                });

        });

    function populateFilters() {

        const clientFilter =
            document.getElementById("clientFilter");

        const memberFilter =
            document.getElementById("memberFilter");

        const clients = [
            ...new Set(
                allTasks.map(task => task.client)
            )
        ];

        clients.forEach(client => {

            clientFilter.innerHTML += `
                <option value="${client}">
                    ${client}
                </option>
            `;
        });

        allMembers.forEach(member => {

            memberFilter.innerHTML += `
                <option value="${member.id}">
                    ${member.name}
                </option>
            `;
        });
    }

    function applyFilters() {

        let filtered = [...allTasks];

        if(filters.client !== "all") {

            filtered = filtered.filter(
                task => task.client === filters.client
            );
        }

        if(filters.member !== "all") {

            filtered = filtered.filter(
                task =>
                    task.assignedTo ==
                    filters.member
            );
        }

        filtered = sortTasks(filtered);

        renderTasks(filtered);
    }

    function sortTasks(tasks) {

        const sorted = [...tasks];

        switch(filters.date){

            case "oldest":

                return sorted.sort(
                    (a,b) =>
                        new Date(a.due) -
                        new Date(b.due)
                );

            case "due-soon":

                return sorted.sort(
                    (a,b) =>
                        new Date(a.due) -
                        new Date(b.due)
                );

            case "overdue":

                return sorted
                    .filter(task =>
                        new Date(task.due) <
                        new Date()
                    )
                    .sort(
                        (a,b) =>
                            new Date(a.due) -
                            new Date(b.due)
                    );

            default:

                return sorted.sort(
                    (a,b) =>
                        new Date(b.due) -
                        new Date(a.due)
                );
        }
    }

    function renderTasks(tasks){

        const container =
            document.getElementById(
                "reviewTaskList"
            );

        container.innerHTML = "";

        tasks.forEach(task => {

            const member =
                allMembers.find(
                    m =>
                        m.id ===
                        task.assignedTo
                );

            container.innerHTML += `

                <div class="review-row-admin">

                    <div class="review-task-admin">

                        <div class="review-avatar-admin"></div>

                        <div>

                            <div class="review-title-admin">
                                ${task.title}
                            </div>

                            <div class="review-sub-admin">
                                Assigned To ${member ? member.name : "Unknown"}
                            </div>

                        </div>

                    </div>

                    <div class="review-date-admin">
                        ${formatDate(task.due)}
                    </div>

                    <div class="review-member-admin">

                        <div class="review-avatar-admin"></div>

                        <div class="review-title-admin">
                            ${member ? member.name : "Unknown"}
                        </div>

                    </div>

                </div>

            `;
        });

    }

    function formatDate(dateString){

        const date =
            new Date(dateString);

        return date.toLocaleDateString(
            "en-GB"
        );
    }

});