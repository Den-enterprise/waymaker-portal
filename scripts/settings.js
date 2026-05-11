
// elements
const avatarInput = document.getElementById("avatarInput");
const preview = document.getElementById("profilePreview");

const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const roleInput = document.getElementById("roleInput");

// =========================
// LOAD SAVED DATA
// =========================
function loadProfile() {

    const saved = JSON.parse(localStorage.getItem("userProfile"));

    if (saved) {
        nameInput.value = saved.name || "";
        emailInput.value = saved.email || "";
        roleInput.value = saved.role || "";

        if (saved.avatar) {
            preview.src = saved.avatar;
        }
    }
}

loadProfile();

// =========================
// SAVE PROFILE
// =========================
function saveProfile() {

    const data = {
        name: nameInput.value,
        email: emailInput.value,
        role: roleInput.value,
        avatar: preview.src
    };

    localStorage.setItem("userProfile", JSON.stringify(data));

    alert("Profile updated!");
}

// =========================
// IMAGE UPLOAD
// =========================
avatarInput.addEventListener("change", function () {

    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {
        preview.src = e.target.result;
    };

    reader.readAsDataURL(file);
});