document.addEventListener("DOMContentLoaded", () => {

    let clients = [];
    let team = [];

    fetch("data/data.json")
        .then(res => res.json())
        .then(data => {

            clients = data.clients || [];
            team = data.team || [];

            populateClients();
            populateMembers();
        });

    function populateClients(){

        const select =
            document.getElementById("clientSelect");

        clients.forEach(client => {

            select.innerHTML += `
                <option value="${client.id}">
                    ${client.name}
                </option>
            `;
        });

    }

    function populateMembers(){

        const select =
            document.getElementById("memberSelect");

        team.forEach(member => {

            select.innerHTML += `
                <option value="${member.id}">
                    ${member.name}
                </option>
            `;
        });

    }

    document
        .getElementById("clientSelect")
        .addEventListener("change", function(){

            const selected =
                clients.find(
                    c => c.id == this.value
                );

            if(!selected) return;

            document
                .getElementById("selectedClientPreview")
                .classList.remove("d-none");

            document
                .getElementById("selectedClientLogo")
                .src = selected.logo;

            document
                .getElementById("selectedClientName")
                .textContent = selected.name;

        });

    document
        .getElementById("assignTaskBtn")
        .addEventListener("click", () => {

            const task = {

                title:
                    document.getElementById("taskTitle").value,

                description:
                    document.getElementById("taskDescription").value,

                assignedTo:
                    Number(
                        document.getElementById("memberSelect").value
                    ),

                client:
                    clients.find(
                        c =>
                        c.id ==
                        document.getElementById("clientSelect").value
                    )?.name,

                due:
                    document.getElementById("taskDueDate").value,

                link:
                    document.getElementById("taskResource").value,

                status:"pending"
            };

            console.log("NEW TASK");

            console.log(task);

            alert(
                "Task Ready For Firebase Save"
            );

        });

});