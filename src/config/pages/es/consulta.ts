/**
 * Consulta page content (route "/consulta").
 * ------------------------------------------------------------
 * The form validates in the browser and posts to /api/contacto
 * (functions/api/contacto.ts), which emails the request through Resend.
 * Partner applications (Referral Partner Program) arrive through the same form.
 */
export const consultation = {
  seo: {
    title: "Agenda una consulta",
    description: "Agenda una consulta con Salguero Law y revisemos tu situación jurídica, fiscal, corporativa y patrimonial. También puedes aplicar aquí al Referral Partner Program.",
  },
  title: "Revisemos tu próximo paso\n",
  titleMuted: "internacional",
  description: "Una llamada con nuestro equipo sobre tu empresa, dónde operas hoy y hacia dónde quieres crecer. Si buscas ser partner, indícalo en el mensaje.",
  benefits: ["Analizamos tu situación jurídica, fiscal, corporativa y patrimonial", "Comparamos jurisdicciones: México, Estados Unidos y España", "Definimos el siguiente paso, sin compromiso"],
  logos: {
    title: "Trabajamos con",
    /** Sample audience names shown as text badges – replace with your customers. */
    items: ["Empresarios", "Inversionistas", "Profesionales", "Family offices", "Startups", "Holdings", "Directivos", "Asesores"],
  },
  form: {
    title: "Agenda tu consulta",
    description: "Te responderemos dentro de un día hábil.",
    fields: {
      name: { label: "Nombre completo", placeholder: "Tu nombre", error: "Por favor ingresa tu nombre." },
      email: { label: "Correo de trabajo", placeholder: "nombre@empresa.com", error: "Por favor ingresa un correo válido." },
      company: { label: "Empresa o actividad", placeholder: "Nombre de tu empresa o actividad", error: "Por favor ingresa tu empresa o actividad." },
      phone: { label: "Teléfono", placeholder: "+52 (555) 000-0000", error: "Por favor ingresa un teléfono válido." },
      locations: {
        label: "¿Dónde operas o quieres operar?",
        placeholder: "Selecciona",
        options: ["México", "Estados Unidos", "España", "México y Estados Unidos", "Varios países"],
        error: "Por favor selecciona dónde operas.",
      },
      message: { label: "Mensaje (opcional)", placeholder: "Cuéntanos tu caso o, si aplica, tu intención de referir clientes como partner…" },
    },
    submit: "Enviar solicitud",
    sending: "Enviando…",
    errorSummary: "Por favor revisa los campos marcados.",
    submitError: "No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos a contacto@salguerolaw.com.",
    success: {
      title: "Gracias — tu solicitud llegó",
      description: "Te escribiremos dentro de un día hábil para agendar la llamada que mejor te convenga.",
      again: "Enviar otra solicitud",
    },
  },
};
