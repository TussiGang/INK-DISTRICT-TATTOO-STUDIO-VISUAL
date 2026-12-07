// =========================================
// FUNCIONES GENERALES DE INK DISTRICT
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // Inicialización de componentes de Materialize (si se utilizan en cada página).
  if (window.M) {
    M.AutoInit();
  }

  // Registro de demostración: guarda datos en el navegador, no en un servidor.
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const password = document.getElementById("regPassword").value;
      const confirmation = document.getElementById("regConfirmar").value;
      const message = document.getElementById("registerMessage");

      if (password !== confirmation) {
        message.textContent = "Las contraseñas no coinciden.";
        message.style.color = "#e58b80";
        return;
      }

      const user = {
        nombre: document.getElementById("regNombre").value.trim(),
        documento: document.getElementById("regDocumento").value.trim(),
        correo: document.getElementById("regCorreo").value.trim(),
        usuario: document.getElementById("regUsuario").value.trim(),
        password
      };
      localStorage.setItem("inkDistrictUser", JSON.stringify(user));
      message.textContent = "Registro de demostración guardado en este navegador.";
      message.style.color = "#c5a45b";
      registerForm.reset();
    });
  }

  // Inicio de sesión de demostración: compara con el registro local del navegador.
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = document.getElementById("loginMessage");
      const saved = localStorage.getItem("inkDistrictUser");
      const user = saved ? JSON.parse(saved) : null;
      const login = document.getElementById("loginUser").value.trim();
      const password = document.getElementById("loginPassword").value;

      if (user && (login === user.usuario || login === user.correo) && password === user.password) {
        message.textContent = "Inicio de sesión correcto. (Demostración académica)";
        message.style.color = "#c5a45b";
        sessionStorage.setItem("inkDistrictSession", "active");
        setTimeout(() => { window.location.href = "listado.html"; }, 900);
      } else {
        message.textContent = "No se encontró una cuenta coincidente. Regístrate primero en este navegador.";
        message.style.color = "#e58b80";
      }
    });
  }

  // Formulario de contacto de demostración: muestra confirmación sin enviar datos.
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = document.getElementById("contactMessage");
      message.textContent = "¡Gracias! Tu mensaje quedó validado en esta demostración.";
      message.style.color = "#c5a45b";
      contactForm.reset();
    });
  }
});
