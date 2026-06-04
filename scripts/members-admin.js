document.addEventListener("DOMContentLoaded", () => {

    let alerts = [];

    fetch("data/alerts.json")
        .then(res => res.json())
        .then(data => {

            alerts = data.alerts || [];

            renderAlerts();

        })
        .catch(err => {

            console.error(
                "Error loading alerts:",
                err
            );

        });

    function renderAlerts(){

        const container =
            document.getElementById("alertsList");

        if(!container) return;

        container.innerHTML = "";

        alerts
            .slice()
            .reverse()
            .forEach(alert => {

                container.innerHTML += `

                    <div class="alert-card-admin">

                        <div class="alert-card-title-admin">
                            ${alert.title}
                        </div>

                        <div class="alert-card-message-admin">
                            ${alert.message}
                        </div>

                        <div class="alert-card-meta-admin">

                            <span>
                                ${alert.author}
                            </span>

                            <span>
                                ${formatDate(alert.date)}
                            </span>

                        </div>

                    </div>

                `;
            });
    }

    document
        .getElementById("sendAlertBtn")
        .addEventListener("click", () => {

            const title =
                document
                    .getElementById("alertTitle")
                    .value
                    .trim();

            const message =
                document
                    .getElementById("alertMessage")
                    .value
                    .trim();

            if(!title || !message){

                alert(
                    "Please complete all fields."
                );

                return;
            }

            const newAlert = {

                id: Date.now(),

                title,

                message,

                author: "Denver",

                date:
                    new Date()
                    .toISOString()
                    .split("T")[0]

            };

            alerts.push(newAlert);

            renderAlerts();

            document
                .getElementById("alertTitle")
                .value = "";

            document
                .getElementById("alertMessage")
                .value = "";

            console.log(
                "Ready for Firebase:",
                newAlert
            );

        });

    function formatDate(dateString){

        const date =
            new Date(dateString);

        return date.toLocaleDateString(
            "en-GB"
        );
    }

});