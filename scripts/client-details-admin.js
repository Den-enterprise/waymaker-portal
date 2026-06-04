document.addEventListener("DOMContentLoaded", () => {

    let clients = [];
    let tasks = [];
    let team = [];

    fetch("data/data.json")
        .then(res => res.json())
        .then(data => {

            clients = data.clients || [];
            tasks = data.tasks || [];
            team = data.team || [];

            renderClients(clients);

        });

    function renderClients(clientData){

        const container =
            document.getElementById("clientList");

        container.innerHTML = "";

        clientData.forEach(client => {

            container.innerHTML += `

                <div
                    class="client-item-admin"
                    data-id="${client.id}">

                    <div class="client-name-admin">
                        ${client.name}
                    </div>

                </div>

            `;
        });

        document
            .querySelectorAll(".client-item-admin")
            .forEach(item => {

                item.addEventListener("click", () => {

                    const id =
                        Number(
                            item.dataset.id
                        );

                    const client =
                        clients.find(
                            c => c.id === id
                        );

                    renderClientDetails(client);
                });

            });
    }

    function renderClientDetails(client){

        const container =
            document.getElementById(
                "clientDetails"
            );

        const clientTasks =
            tasks.filter(
                task =>
                task.client === client.name
            );

        const members =
            [...new Set(
                clientTasks.map(
                    t => t.assignedTo
                )
            )];

        container.innerHTML = `

            <div class="client-detail-header-admin">

                <img
                    src="${client.logo}"
                    class="client-logo-admin">

                <div>

                    <h2 class="client-main-title-admin">
                        ${client.name}
                    </h2>

                    <div>
                        ${client.contactPerson}
                    </div>

                </div>

            </div>

            <div class="client-grid-admin">

                <div class="client-info-box-admin">

                    <h4>Email</h4>

                    ${client.email}

                </div>

                <div class="client-info-box-admin">

                    <h4>Phone</h4>

                    ${client.phone}

                </div>

                <div class="client-info-box-admin">

                    <h4>Drive Folder</h4>

                    <a
                        href="${client.driveFolder}"
                        target="_blank">

                        Open Folder

                    </a>

                </div>

                <div class="client-info-box-admin">

                    <h4>Team Members</h4>

                    ${
                        members
                        .map(id => {

                            const person =
                                team.find(
                                    t => t.id === id
                                );

                            return person
                                ? person.name
                                : "";
                        })
                        .join("<br>")
                    }

                </div>

            </div>

            <div
                class="client-info-box-admin client-notes-admin mt-4">

                <h4>Notes</h4>

                ${client.notes}

            </div>

            <div
                class="client-info-box-admin mt-4">

                <h4>Tasks</h4>

                ${
                    clientTasks.length
                    ? clientTasks
                        .map(task => `
                            <div class="client-task-admin">
                                ${task.title}
                            </div>
                        `)
                        .join("")
                    : "No Tasks"
                }

            </div>

        `;
    }

    document
        .getElementById("clientSearch")
        .addEventListener("input", e => {

            const search =
                e.target.value
                .toLowerCase();

            const filtered =
                clients.filter(client =>
                    client.name
                    .toLowerCase()
                    .includes(search)
                );

            renderClients(filtered);

        });

});