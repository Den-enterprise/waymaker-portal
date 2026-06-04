import { loginGoogle } from "./auth.js";

document
  .getElementById("login-btn")
  .addEventListener("click", async () => {

    try {
      await loginGoogle();
    }
    catch(err) {
      console.error(err);
    }
});