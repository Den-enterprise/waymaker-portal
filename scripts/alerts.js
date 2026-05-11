let alertsData = {};

fetch("data/alerts.json")
    .then(res => res.json())
    .then(data => {
        alertsData = data;
        renderAlerts();
    });

// =========================
// RENDER ALERTS
// =========================
function renderAlerts() {

    const container = document.getElementById("alertsContainer");
    container.innerHTML = "";

    let alerts = alertsData.alerts;

    // 🔥 newest first
    alerts.sort((a, b) => new Date(b.date) - new Date(a.date));

    alerts.forEach(alert => {

        const block = document.createElement("div");
        block.className = "alert-block";

        const formattedDate = new Date(alert.date).toDateString();

        block.innerHTML = `
            <div class="alert-header">
                <div class="alert-date">On ${formattedDate}</div>
            </div>

            <div class="alert-body">
                <h3>${alert.title}</h3>
                <p>${alert.message}</p>
                <div class="alert-author">– ${alert.author}</div>
            </div>
        `;

        container.appendChild(block);
    });
}