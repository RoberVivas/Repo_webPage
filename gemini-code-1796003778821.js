document.addEventListener("DOMContentLoaded", () => {
  // Actualizar el año en el footer si existe el elemento
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");
  const submitBtn = document.getElementById("submitBtn");

  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxBm6GpgMt4mYccSxIKGWMHbWIlXgL7-zoFTIbKZbVvV6-vTc_pX2hgLScm-TOMVNqu7A/exec";

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Deshabilitar botón para evitar envíos duplicados
      submitBtn.disabled = true;
      submitBtn.textContent = "Enviando...";
      formMessage.textContent = "";

      const formData = new FormData(contactForm);

      try {
        const response = await fetch(SCRIPT_URL, {
          method: "POST",
          body: formData
        });

        if (response.ok) {
          formMessage.textContent = "¡Solicitud enviada con éxito! Nos pondremos en contacto contigo pronto.";
          formMessage.style.color = "#16a34a";
          contactForm.reset();
        } else {
          throw new Error("Error en la respuesta del servidor.");
        }
      } catch (error) {
        console.error("Error:", error);
        formMessage.textContent = "Hubo un problema al enviar tu solicitud. Por favor, intenta de nuevo.";
        formMessage.style.color = "#dc2626";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Enviar solicitud →";
      }
    });
  }
});