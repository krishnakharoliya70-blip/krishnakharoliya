const message = document.getElementById("message");
const button = document.getElementById("changeMessageBtn");

button.addEventListener("click", () => {
  message.textContent = "Nice! JavaScript just updated this text.";
  button.textContent = "Updated";
  button.disabled = true;
});
