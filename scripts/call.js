// =========================
// ELEMENTS
// =========================
const callModal = document.getElementById("callModal");
const callSound = document.getElementById("callSound");

const joinBtn = document.getElementById("joinCallBtn");
const laterBtn = document.getElementById("laterCallBtn");

// =========================
// STATE
// =========================
let isCallActive = false;
showCallModal();
let autoDismissTimer = null;
let audioUnlocked = false;

let originalTitle = document.title;
let titleInterval;

// =========================
// 🔓 UNLOCK AUDIO + NOTIFICATIONS (ON FIRST CLICK)
// =========================
document.addEventListener("click", async () => {

    // unlock audio
    if (!audioUnlocked && callSound) {
        try {
            await callSound.play();
            callSound.pause();
            callSound.currentTime = 0;
            audioUnlocked = true;
            console.log("Audio unlocked");
        } catch {}
    }

    // request notification permission
    if ("Notification" in window) {
        const permission = await Notification.requestPermission();
        console.log("Notification permission:", permission);
    }

}, { once: true });

// =========================
// SHOW MODAL
// =========================
function showCallModal() {

    if (!isCallActive) return;

    callModal.classList.add("active");

    showNotification();
    startTitleFlash();

    if (callSound && audioUnlocked) {
        callSound.currentTime = 0;
        callSound.play().catch(() => {});
    }

    if (autoDismissTimer) {
        clearTimeout(autoDismissTimer);
    }

    autoDismissTimer = setTimeout(() => {
        hideCallModal();
    }, 10000);
}

// =========================
// HIDE MODAL
// =========================
function hideCallModal() {
    callModal.classList.remove("active");
    stopTitleFlash();

    if (callSound) {
        callSound.pause();
        callSound.currentTime = 0;
    }

    if (autoDismissTimer) {
        clearTimeout(autoDismissTimer);
        autoDismissTimer = null;
    }
}

// =========================
// NOTIFICATION
// =========================
function showNotification() {
    if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Incoming Call", {
            body: "You are called for a meeting",
            icon: "assets/wm-small.webp"
        });
    }
}

// =========================
// TITLE FLASH
// =========================
function startTitleFlash() {
    titleInterval = setInterval(() => {
        document.title =
            document.title === "📞 Incoming Call"
                ? originalTitle
                : "📞 Incoming Call";
    }, 1000);
}

function stopTitleFlash() {
    clearInterval(titleInterval);
    document.title = originalTitle;
}

// =========================
// BUTTON EVENTS
// =========================
if (joinBtn) {
    joinBtn.addEventListener("click", () => {
        console.log("Joining call...");
        hideCallModal();
    });
}

if (laterBtn) {
    laterBtn.addEventListener("click", () => {
        console.log("Call postponed");
        hideCallModal();
    });
}

