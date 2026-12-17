/*
 CONFIGURA ESTOS DOS VALORES ANTES DE PUBLICAR:
 EMAIL_DESTINO: correo que recibirá las solicitudes.
 WHATSAPP_DESTINO: número con prefijo internacional, solo dígitos.
 Ejemplo ficticio de España: 34600111222
*/
const EMAIL_DESTINO = "antillaquooo33@gmail.com";
const WHATSAPP_DESTINO = "34622901018";

const form = document.querySelector("#session-form");
const feedback = document.querySelector("#form-feedback");
const submitButton = form.querySelector('button[type="submit"]');
const whatsappNext = document.querySelector("#whatsapp-next");
const whatsappLink = document.querySelector("#whatsapp-link");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  feedback.textContent = "";
  feedback.className = "form-feedback";
  whatsappNext.hidden = true;

  if (EMAIL_DESTINO === "TU_CORREO" || !EMAIL_DESTINO.includes("@")) {
    feedback.textContent = "Configura tu correo en js/contacto.js antes de probar el formulario.";
    feedback.classList.add("is-error");
    return;
  }
  if (WHATSAPP_DESTINO === "TU_NUMERO_WHATSAPP" || !/^\d{8,15}$/.test(WHATSAPP_DESTINO)) {
    feedback.textContent = "Configura tu número de WhatsApp en js/contacto.js antes de probar el formulario.";
    feedback.classList.add("is-error");
    return;
  }

  const fields = Object.fromEntries(new FormData(form).entries());
  const payload = {
    nombre: fields.nombre,
    email: fields.email,
    telefono: fields.telefono || "No indicado",
    tipo_sesion: fields.tipo_sesion,
    fecha: fields.fecha || "Sin fecha definida",
    localizacion: fields.localizacion || "No indicada",
    mensaje: fields.mensaje,
    _subject: "Nueva solicitud de sesión — aantii.jpg",
    _template: "table"
  };

  submitButton.disabled = true;
  submitButton.textContent = "Enviando...";

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(EMAIL_DESTINO)}`, {
      method: "POST",
      headers: {"Content-Type": "application/json", "Accept": "application/json"},
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok || result.success !== "true") {
      throw new Error(result.message || "No se ha podido enviar la solicitud.");
    }

    const message = [
      "Hola, acabo de enviar una solicitud desde aantii.jpg.",
      "",
      `Nombre: ${fields.nombre}`,
      `Tipo de sesión: ${fields.tipo_sesion}`,
      `Fecha aproximada: ${fields.fecha || "Sin definir"}`,
      `Localización: ${fields.localizacion || "No indicada"}`,
      "",
      `Mi idea: ${fields.mensaje}`
    ].join("\n");

    whatsappLink.href = `https://wa.me/${WHATSAPP_DESTINO}?text=${encodeURIComponent(message)}`;
    whatsappNext.hidden = false;
    feedback.textContent = "¡Solicitud enviada correctamente! Si quieres, continúa la conversación por WhatsApp.";
    feedback.classList.add("is-success");
    form.reset();
  } catch (error) {
    feedback.textContent = "No se ha podido enviar. Inténtalo de nuevo o contacta conmigo por Instagram.";
    feedback.classList.add("is-error");
    console.error(error);
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Enviar solicitud <span aria-hidden="true">↗</span>';
  }
});
