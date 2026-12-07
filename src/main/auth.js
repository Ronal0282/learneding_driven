document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.passwordToggle);
    if (!input) return;

    const visible = input.type === "text";
    input.type = visible ? "password" : "text";
    button.setAttribute("aria-pressed", String(!visible));
    button.setAttribute("aria-label", visible ? "Mostrar contraseña" : "Ocultar contraseña");
  });
});

const signupForm = document.getElementById("signup-form");
if (signupForm) {
  const password = document.getElementById("signup-password");
  const confirmation = document.getElementById("signup-password-confirm");

  const validatePasswords = () => {
    confirmation.setCustomValidity(
      confirmation.value && password.value !== confirmation.value
        ? "Las contraseñas no coinciden."
        : ""
    );
  };

  password.addEventListener("input", validatePasswords);
  confirmation.addEventListener("input", validatePasswords);
}
